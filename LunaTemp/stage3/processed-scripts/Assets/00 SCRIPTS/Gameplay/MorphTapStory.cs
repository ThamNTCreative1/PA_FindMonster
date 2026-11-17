using System.Collections;
using UnityEngine;
using UnityEngine.UI;

// Playable storyline (factory): three morphs hidden around the start in front of the hangar.
// 1. After the controls tutorial: intro text, the guide arrow points at the next morph in order (1, 2, 3).
// 2. Near a morph the tap prompt (button + hand, built in the scene) shows; tapping it unlocks the morph:
//    firework + flash, the morph shrinks away from its spot, the HUD counter goes up by one, the morph card opens
//    (as in V05); once it closes the arrow leads on.
// 3. After the last one: "3/40 Morphs Unlocked!" (HUD count), then the end UI + end card (CTA).
public class MorphTapStory : MonoBehaviour
{
    public static MorphTapStory Instance { get; private set; }

    [Header("Scene")]
    [SerializeField] private FMCharacter player;
    [SerializeField] private FM3rdInput look;
    [Tooltip("The hidden morphs; LunaController.TypeMorph1/2/3 choose the model of each spot.")]
    [SerializeField] private HiddenMonster[] morphs = new HiddenMonster[3];
    [Tooltip("Morphs that TypeMorph1/2/3 pick from (index = type value).")]
    [SerializeField] private MonsterSO[] morphOptions = new MonsterSO[0];
    [SerializeField] private MonsterProgressBar progress;

    [Header("Start view")]
    [SerializeField] private Transform startLookAt;
    [Tooltip("Camera pitch at the start; negative looks up.")]
    [SerializeField] private float startPitch = 8f;

    [Header("UI (built in the scene)")]
    [SerializeField] private StoryTextView storyText;
    [Tooltip("Tap prompt shown near a morph (the button + hand).")]
    [SerializeField] private GameObject tapPrompt;
    [SerializeField] private Button tapButton;
    [SerializeField] private ShineBurst shine;
    [Tooltip("Played on unlock when the morph card is off (the card plays its own sound).")]
    [SerializeField] private FMAudio unlockSound;
    [Tooltip("On: the morph card (FindMonsterManager's found popup) opens on every unlock, as in V05; the story goes on once it closes.")]
    [SerializeField] private bool showMorphCard = true;
    [Tooltip("Shown at the end: the morphs unlocked on cards, under the final text (built in the scene). Empty = the final text only.")]
    [SerializeField] private MorphUnlockedPanel finalPanel;
    [Tooltip("Title of the final panel; gets the final text.")]
    [SerializeField] private TMPro.TMP_Text finalTitle;
    [Tooltip("Paper confetti fired from both sides of the screen when all the morphs are unlocked (UI, above the final panel).")]
    [SerializeField] private ConfettiBurst confetti;
    [Tooltip("Played once with the confetti.")]
    [SerializeField] private FMAudio finalSound;

    [Header("Texts")]
    [SerializeField] private string introText = "Find the First Morph!";
    [Tooltip("After the first unlock while 2+ are hidden; {0} = morphs still hidden (optional).")]
    [SerializeField] private string moreText = "Find the Second Morph!";
    [Tooltip("When one morph is left.")]
    [SerializeField] private string oneMoreText = "Find the Third Morph!";
    [Tooltip("{0} = HUD count, {1} = HUD total.")]
    [SerializeField] private string finalText = "{0}/{1} Morphs Unlocked!";

    [Header("Tuning")]
    [SerializeField] private float introDelay = 0.2f;
    [Tooltip("The tap prompt shows within this horizontal distance of a morph's box...")]
    [SerializeField] private float tapDistance = 4f;
    [Tooltip("...with the player's feet at most this far above/below the box.")]
    [SerializeField] private float tapHeight = 3f;
    [SerializeField] private float shrinkDuration = 0.35f;
    [SerializeField] private float finalDuration = 2.5f;

    private enum Step { Intro, Hunt, Unlocking, Final }
    private Step step = Step.Intro;
    private float clock;
    private HiddenMonster near;

    private void Awake()
    {
        Instance = this;
        if (tapPrompt) tapPrompt.SetActive(false);
        if (shine) shine.gameObject.SetActive(false);
        if (storyText) storyText.gameObject.SetActive(false);
        if (finalPanel) finalPanel.gameObject.SetActive(false);
        if (tapButton) tapButton.onClick.AddListener(OnTap);
        ApplyMorphTypes();
    }

    private void OnDestroy() { if (Instance == this) Instance = null; }

    // Puts the morphs chosen in LunaController at the spots. Runs in Awake, before HiddenMonster.Start reads its
    // name to find its MonsterSO.
    private void ApplyMorphTypes()
    {
        if (morphOptions == null || morphOptions.Length == 0 || morphs == null) return;
        LunaController luna = LunaController.Instance ? LunaController.Instance : FindObjectOfType<LunaController>();
        if (luna == null) return;
        int[] types = { luna.TypeMorph1, luna.TypeMorph2, luna.TypeMorph3 };
        for (int i = 0; i < morphs.Length && i < types.Length; i++)
            MorphHuntStory.SetMorph(morphs[i], morphOptions[Mathf.Clamp(types[i], 0, morphOptions.Length - 1)]);
    }

    private void Start()
    {
        if (look && startLookAt && player)
        {
            Vector3 d = startLookAt.position - player.transform.position; d.y = 0;
            if (d.sqrMagnitude > 0.0001f) look.SetView(Quaternion.LookRotation(d).eulerAngles.y, startPitch);
        }
    }

    private void Update()
    {
        clock += Time.deltaTime;
        if (step == Step.Intro)
        {
            // the hunt starts only after the controls tutorial (view -> move -> jump), once the player has landed
            if (ControlsTutorial.Instance && !ControlsTutorial.Instance.Done) { clock = 0; return; }
            if (player && !player.IsGrounded()) { clock = 0; return; }
            if (clock < introDelay) return;
            if (storyText) storyText.Show(introText);
            step = Step.Hunt;
            GuideToNext();
            return;
        }
        if (step != Step.Hunt || player == null) return;
        SetNear(FindNear(player.transform.position));
    }

    private HiddenMonster FindNear([Bridge.Ref] Vector3 p)
    {
        HiddenMonster best = null;
        float bestDistance = tapDistance;
        for (int i = 0; i < morphs.Length; i++)
        {
            HiddenMonster m = morphs[i];
            if (m == null || !m.CanUnlock) continue;
            if (Mathf.Abs(m.HeightOffset(p)) > tapHeight) continue;
            float d = m.HorizontalDistance(p);
            if (d <= bestDistance) { bestDistance = d; best = m; }
        }
        return best;
    }

    private void SetNear(HiddenMonster monster)
    {
        if (monster == near) return;
        near = monster;
        if (tapPrompt) tapPrompt.SetActive(near != null);
    }

    // The guide arrow points at the morphs in order (Morph 1, 2, 3): the first one still hidden.
    private void GuideToNext()
    {
        if (TurtorialArrow.Instance == null || player == null) return;
        HiddenMonster next = null;
        for (int i = 0; i < morphs.Length && next == null; i++)
            if (morphs[i] && !morphs[i].Obtained) next = morphs[i];
        if (next) TurtorialArrow.Instance.StartDraw(next.transform, player.transform);
        else TurtorialArrow.Instance.StopDraw();
    }

    private void OnTap()
    {
        if (step != Step.Hunt || near == null) return;
        HiddenMonster monster = near;
        SetNear(null);
        monster.Unlock(); // -> FindMonsterManager.OnMonsterCollected -> HandleCollected, HUD +1
    }

    private int Remaining()
    {
        int n = 0;
        for (int i = 0; i < morphs.Length; i++) if (morphs[i] && !morphs[i].Obtained) n++;
        return n;
    }

    private bool IsMorph(HiddenMonster monster)
    {
        for (int i = 0; i < morphs.Length; i++) if (morphs[i] == monster) return true;
        return false;
    }

    // Called by FindMonsterManager when a monster is collected. Returns false when the morph card is on (the manager
    // opens the found popup), true otherwise (no popup).
    public bool HandleCollected(HiddenMonster monster)
    {
        if (monster == null || !IsMorph(monster)) return false;
        if (monster.CheckMark) monster.CheckMark.SetActive(false);
        if (shine) shine.Play(monster.transform.position + Vector3.up * 1.5f);
        if (!showMorphCard && unlockSound != null) unlockSound.Play();
        StartCoroutine(Shrink(monster));
        if (TurtorialArrow.Instance) TurtorialArrow.Instance.StopDraw();
        if (storyText) storyText.Hide();

        bool last = Remaining() == 0;
        step = last ? Step.Final : Step.Unlocking;
        StartCoroutine(AfterUnlock(last));
        return !showMorphCard;
    }

    // Waits for the morph card to close, then guides to the next morph or ends.
    private IEnumerator AfterUnlock(bool last)
    {
        if (last && player) player.InputEnabled = false;
        yield return null; // the card opens this frame
        if (TurtorialArrow.Instance) TurtorialArrow.Instance.StopDraw(); // the manager may have drawn it again
        while (PlayableFrame.OpenCount > 0) yield return null;
        if (last)
        {
            StartCoroutine(Final());
            yield break;
        }
        if (step == Step.Final) yield break; // the last one was unlocked meanwhile
        int left = Remaining();
        if (storyText) storyText.Show(left == 1 ? oneMoreText : string.Format(moreText, left));
        GuideToNext();
        step = Step.Hunt;
    }

    // The morph leaves its spot: it shrinks to nothing (the firework keeps playing on the spot).
    private IEnumerator Shrink(HiddenMonster monster)
    {
        Transform view = monster.transform.Find("View");
        if (view == null) yield break;
        Vector3 from = view.localScale;
        float t = 0;
        while (t < shrinkDuration)
        {
            t += Time.deltaTime;
            float k = Mathf.Clamp01(t / shrinkDuration);
            // small pop up first, then down to zero
            float s = k < 0.3f ? Mathf.Lerp(1f, 1.2f, k / 0.3f) : Mathf.Lerp(1.2f, 0f, (k - 0.3f) / 0.7f);
            view.localScale = from * s;
            yield return null;
        }
        view.gameObject.SetActive(false);
    }

    private IEnumerator Final()
    {
        if (player) player.InputEnabled = false;
        if (!showMorphCard) yield return new WaitForSeconds(shrinkDuration);
        int found = progress ? progress.Found : morphs.Length;
        int total = progress ? progress.Total : morphs.Length;
        string text = string.Format(finalText, found, total);
        if (finalPanel)
        {
            MonsterSO[] unlocked = new MonsterSO[morphs.Length];
            for (int i = 0; i < morphs.Length; i++) unlocked[i] = morphs[i] ? morphs[i].MonsterSo : null;
            finalPanel.Setup(unlocked);
            if (finalTitle) finalTitle.text = text;
            finalPanel.Show();
        }
        else if (storyText) storyText.Show(text);
        if (confetti) confetti.Play();
        if (finalSound != null) finalSound.Play();
        yield return new WaitForSeconds(finalDuration);
        if (finalPanel) finalPanel.Hide();
        if (storyText) storyText.Hide();
        if (LunaController.Instance) LunaController.Instance.ShowEndUI();
    }
}
