using System.Collections;
using UnityEngine;

// Playable storyline (Egypt): two hidden morphs.
// 1. After the controls tutorial: "2 HIDDEN MORPHS! FIND THEM ALL!", guide arrow and hand to
//    the first morph, high up near the sphinx's head.
// 2. Touching it: flash + "MORPH UNLOCKED! 1/2" over the source game's found popup (Morph button). When the popup
//    closes the camera turns towards the second morph on the sphinx's body: "ONE MORE TO FIND!".
// 3. Touching the second: flash + "MORPH UNLOCKED! 2/2" + popup; then both morphs are shown on screen with
//    "YOU FOUND BOTH! CAN YOU FIND MORE?" and the end card (CTA) follows.
// The morphs can be found in any order; the texts follow the count.
public class MorphHuntStory : MonoBehaviour
{
    public static MorphHuntStory Instance { get; private set; }

    [Header("Scene")]
    [SerializeField] private FMCharacter player;
    [SerializeField] private FM3rdInput look;
    [Tooltip("The two hidden morphs, in the order the guide shows them.")]
    [SerializeField] private HiddenMonster[] morphs = new HiddenMonster[2];

    [Header("Morph choice (LunaController.TypeMorph1/2)")]
    [SerializeField] private LunaController luna;
    [Tooltip("Characters TypeMorph picks from (index = type value).")]
    [SerializeField] private MonsterSO[] morphOptions = new MonsterSO[0];
    [Tooltip("Parent of each morph's model (same order as morphs).")]
    [SerializeField] private Transform[] morphViews = new Transform[2];
    [Tooltip("Icons in the final panel (same order as morphs): set to the chosen characters.")]
    [SerializeField] private UnityEngine.UI.Image[] finalIcons = new UnityEngine.UI.Image[2];

    [Header("Start view")]
    [Tooltip("At the start the camera looks towards this point (e.g. the first morph on top of the pyramid).")]
    [SerializeField] private Transform startLookAt;
    [Tooltip("Camera pitch at the start; negative looks up.")]
    [SerializeField] private float startPitch = -15f;

    [Header("Feedback")]
    [SerializeField] private PointerHand hand;
    [Tooltip("Where the hand's finger taps, from the morph's position (world axes).")]
    [SerializeField] private Vector3 handOffset = new Vector3(0, 1.5f, 0);
    [SerializeField] private StoryTextView storyText;
    [Tooltip("Text shown above the found popup when a morph is unlocked (its own canvas above the popup).")]
    [SerializeField] private StoryTextView unlockText;
    [SerializeField] private ShineBurst shine;
    [Tooltip("Shown at the end: both morph icons + text (built in the scene).")]
    [SerializeField] private PlayableFrame finalPanel;
    [Tooltip("Snow that starts falling once every morph is unlocked (starts switched off).")]
    [SerializeField] private ParticleSystem snow;
    [Tooltip("Celebration confetti played with the final panel (start switched off).")]
    [SerializeField] private ParticleSystem[] confetti = new ParticleSystem[0];

    [Header("Texts")]
    [SerializeField] private string introText = "Unlock Morph !";
    [Tooltip("{0} = morphs unlocked, {1} = total")]
    [SerializeField] private string unlockedFormat = "MORPH UNLOCKED! {0}/{1}";
    [SerializeField] private string oneMoreText = "ONE MORE TO FIND!";

    [Header("Timing")]
    [SerializeField] private float introDelay = 0.2f;
    [SerializeField] private float handHideDistance = 6f;
    [SerializeField] private float cameraTurnDuration = 1.2f;
    [SerializeField] private float finalDuration = 2.5f;

    private enum Step { Intro, Hunt, Unlocking, Final }
    private Step step = Step.Intro;
    private float clock;
    private int unlocked;
    private Transform target;


    private void Awake()
    {
        Instance = this;
        if (hand) hand.gameObject.SetActive(false);
        if (shine) shine.gameObject.SetActive(false);
        // Texts/panels may be left switched on in the scene while editing them: start hidden.
        if (storyText) storyText.gameObject.SetActive(false);
        if (unlockText) unlockText.gameObject.SetActive(false);
        if (finalPanel) finalPanel.gameObject.SetActive(false);
        if (snow) snow.gameObject.SetActive(false);
        for (int i = 0; i < confetti.Length; i++) if (confetti[i]) confetti[i].gameObject.SetActive(false);
        ApplyMorphTypes();
    }

    // Puts the characters chosen in LunaController at the morph spots. Runs in Awake, before HiddenMonster.Start
    // reads its object name to find its MonsterSO. The same type twice puts the same character at both spots.
    private void ApplyMorphTypes()
    {
        if (luna == null || morphOptions == null || morphOptions.Length == 0) return;
        int n = morphOptions.Length;
        int first = Mathf.Clamp(luna.TypeMorph1, 0, n - 1);
        int second = Mathf.Clamp(luna.TypeMorph2, 0, n - 1);
        SetMorph(0, morphOptions[first]);
        SetMorph(1, morphOptions[second]);
    }

    private void SetMorph(int index, MonsterSO so)
    {
        if (morphs == null || index >= morphs.Length || morphs[index] == null) return;
        if (so == null || so.prefab == null) return;
        HiddenMonster spot = morphs[index];
        if (index < finalIcons.Length && finalIcons[index] && so.icon) finalIcons[index].sprite = so.icon;
        if (spot.gameObject.name == so.id) return; // already this character in the scene
        spot.gameObject.name = so.id;
        Transform view = index < morphViews.Length ? morphViews[index] : null;
        if (view == null) return;
        for (int i = view.childCount - 1; i >= 0; i--)
        {
            GameObject old = view.GetChild(i).gameObject;
            old.SetActive(false);
            Destroy(old);
        }
        GameObject model = Instantiate(so.prefab, view);
        model.transform.localPosition = Vector3.zero;
        model.transform.localRotation = Quaternion.identity;
        FindMonsterPlayerControl.MakeSkin(model);
    }

    private void Start()
    {
        if (look && startLookAt && player)
        {
            Vector3 d = startLookAt.position - player.transform.position; d.y = 0;
            if (d.sqrMagnitude > 0.0001f) look.SetView(Quaternion.LookRotation(d).eulerAngles.y, startPitch);
        }
    }

    private void OnDestroy() { if (Instance == this) Instance = null; }

    private void Update()
    {
        clock += Time.deltaTime;
        switch (step)
        {
            case Step.Intro:
                // the hunt starts only after the controls tutorial (view -> move -> jump)
                if (ControlsTutorial.Instance && !ControlsTutorial.Instance.Done) { clock = 0; return; }
                if (clock < introDelay) return;
                if (storyText) storyText.Show(introText);
                GuideTo(NextMorph());
                step = Step.Hunt;
                break;
            case Step.Hunt:
                // Right at the morph the hand would cover the player: hide it.
                if (hand && hand.gameObject.activeSelf && target && player
                    && (player.transform.position - target.position).magnitude < handHideDistance) hand.Hide();
                break;
        }
    }

    private HiddenMonster NextMorph()
    {
        for (int i = 0; i < morphs.Length; i++)
            if (morphs[i] && !morphs[i].Obtained) return morphs[i];
        return null;
    }

    private void GuideTo(HiddenMonster morph)
    {
        target = morph ? morph.transform : null;
        if (target == null || player == null) return;
        if (TurtorialArrow.Instance) TurtorialArrow.Instance.StartDraw(target, player.transform);
        if (hand) hand.Point(target, handOffset);
    }

    private bool IsMorph(HiddenMonster monster)
    {
        for (int i = 0; i < morphs.Length; i++) if (morphs[i] == monster) return true;
        return false;
    }

    // Called by FindMonsterManager when a monster is collected. Returns false: the source game's found popup (Morph
    // button) still opens; the story adds the flash and the "MORPH UNLOCKED! x/2" text and goes on once it closes.
    public bool HandleCollected(HiddenMonster monster)
    {
        if (monster == null || !IsMorph(monster)) return false;
        unlocked++;
        step = Step.Unlocking;
        if (hand) hand.Hide();
        if (TurtorialArrow.Instance) TurtorialArrow.Instance.StopDraw();
        if (shine) shine.Play(monster.transform.position + Vector3.up * 1f);
        if (storyText) storyText.Hide();
        if (unlockText) unlockText.Show(string.Format(unlockedFormat, unlocked, morphs.Length));
        StartCoroutine(AfterUnlock());
        return false;
    }

    private IEnumerator AfterUnlock()
    {
        yield return null; // the found popup opens this frame
        while (PlayableFrame.OpenCount > 0) yield return null;
        if (unlockText) unlockText.Hide();

        HiddenMonster next = NextMorph();
        if (next)
        {
            // Turn the view towards the next morph, then guide the player there
            if (look) look.LookTowards(next.transform.position, cameraTurnDuration);
            if (storyText) storyText.Show(oneMoreText);
            GuideTo(next);
            step = Step.Hunt;
            yield break;
        }

        // Both found: confetti + both morphs on screen, then the end card (CTA)
        step = Step.Final;
        if (snow) { snow.gameObject.SetActive(true); snow.Play(); }
        for (int i = 0; i < confetti.Length; i++)
            if (confetti[i]) { confetti[i].gameObject.SetActive(true); confetti[i].Play(); }
        if (player) player.InputEnabled = false;
        if (finalPanel) finalPanel.Show();
        yield return new WaitForSeconds(finalDuration);
        if (finalPanel) finalPanel.Hide();
        if (LunaController.Instance) LunaController.Instance.ShowEndCard();
    }
}
