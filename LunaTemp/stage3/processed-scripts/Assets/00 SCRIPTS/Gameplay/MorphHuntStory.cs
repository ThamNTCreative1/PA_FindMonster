using System.Collections;
using UnityEngine;

// Carnival hunt ends after any three pickups, in collection order.
public class MorphHuntStory : MonoBehaviour
{
    public static MorphHuntStory Instance { get; private set; }

    [Header("Scene")]
    [SerializeField] private FMCharacter player;
    [SerializeField] private FM3rdInput look;
    [Tooltip("Carnival pickups. The first entry is the opening guide target.")]
    [SerializeField] private HiddenMonster[] morphs = new HiddenMonster[2];

    [Tooltip("One icon per collection goal, filled in pickup order.")]
    [SerializeField] private UnityEngine.UI.Image[] finalIcons = new UnityEngine.UI.Image[3];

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
    [Tooltip("Shown at the end: collected morph icons + text (built in the scene).")]
    [SerializeField] private PlayableFrame finalPanel;
    [Tooltip("Snow that starts falling once every morph is unlocked (starts switched off).")]
    [SerializeField] private ParticleSystem snow;
    [Tooltip("Celebration confetti played with the final panel (start switched off).")]
    [SerializeField] private ParticleSystem[] confetti = new ParticleSystem[0];

    [Header("Texts")]
    [SerializeField] private string introText = "Unlock Morph !";
    [Tooltip("{0} = morphs unlocked, {1} = total")]
    [SerializeField] private string unlockedFormat = "MORPH UNLOCKED! {0}/{1}";

    [Header("Timing")]
    [SerializeField] private float introDelay = 0.2f;
    [SerializeField] private float handHideDistance = 6f;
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
                if (clock < introDelay) return;
                if (!target) GuideTo(NextMorph());
                if (ControlsTutorial.Instance && !ControlsTutorial.Instance.Done) return;
                if (storyText) storyText.Show(introText);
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
        if (unlocked >= finalIcons.Length) return true;
        if (ControlsTutorial.Instance && !ControlsTutorial.Instance.Done) ControlsTutorial.Instance.Skip();
        finalIcons[unlocked].sprite = monster.MonsterSo.icon;
        unlocked++;
        step = Step.Unlocking;
        if (hand) hand.Hide();
        if (TurtorialArrow.Instance) TurtorialArrow.Instance.StopDraw();
        if (shine) shine.Play(monster.transform.position + Vector3.up * 1f);
        if (storyText) storyText.Hide();
        if (unlockText) unlockText.Show(string.Format(unlockedFormat, unlocked, finalIcons.Length));
        StartCoroutine(AfterUnlock());
        return false;
    }

    private IEnumerator AfterUnlock()
    {
        yield return null; // the found popup opens this frame
        while (PlayableFrame.OpenCount > 0) yield return null;
        if (unlockText) unlockText.Hide();

        if (unlocked < finalIcons.Length)
        {
            GuideTo(NextMorph());
            if (storyText) storyText.Show(introText);
            step = Step.Hunt;
            yield break;
        }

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
