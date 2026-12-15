using System.Collections;
using UnityEngine;

public class MorphHuntStory : MonoBehaviour
{
    public static MorphHuntStory Instance { get; private set; }

    [SerializeField] private FMCharacter player;
    [SerializeField] private FM3rdInput look;
    [SerializeField, Tooltip("Opening camera yaw (X) and pitch (Y), in degrees.")]
    private Vector2 openingView;
    [SerializeField] private Transform jumpPoint;
    [SerializeField, Min(0.1f)] private float jumpPromptRadius = 1.5f;
    [SerializeField] private Collider track;
    [SerializeField] private HiddenMonster bee;
    [SerializeField] private StoryTextView storyText;
    [SerializeField] private StoryTextView unlockText;
    [SerializeField] private ShineBurst shine;
    [SerializeField] private string challenge = "Can You Reach The Bee?";

    private bool onTrack;
    private bool guideStarted;
    private bool showingJumpPrompt;
    private int jumpCountAtPrompt;
    private bool guidedJumpDone;
    private bool complete;

    private void Awake()
    {
        Instance = this;
        storyText.gameObject.SetActive(false);
        jumpPoint.gameObject.SetActive(true);
        unlockText.gameObject.SetActive(false);
        if (shine) shine.gameObject.SetActive(false);
    }

    private void Start()
    {
        look.SetView(openingView.x, openingView.y);
        TurtorialArrow.Instance.StartDraw(jumpPoint, player.transform);
    }

    private void Update()
    {
        if (complete || guidedJumpDone) return;
        if (!guideStarted)
        {
            if (ControlsTutorial.Instance && !ControlsTutorial.Instance.Done) return;
            guideStarted = true;
            storyText.gameObject.SetActive(true);
            storyText.Show(challenge);
        }
        if (showingJumpPrompt && player.JumpCount > jumpCountAtPrompt)
        {
            guidedJumpDone = true;
            SetJumpPrompt(false);
            jumpPoint.gameObject.SetActive(false);
            TurtorialArrow.Instance.StartDraw(bee.transform, player.transform);
            return;
        }
        RaycastHit hit;
        Ray ray = new Ray(player.transform.position + Vector3.up, Vector3.down);
        bool grounded = player.IsGrounded();
        bool landed = grounded && track.Raycast(ray, out hit, 1.4f);
        bool nearJumpPoint = (player.transform.position - jumpPoint.position).sqrMagnitude <= jumpPromptRadius * jumpPromptRadius;
        SetJumpPrompt(grounded && !landed && nearJumpPoint);
        if (!grounded) return;
        if (landed == onTrack) return;
        onTrack = landed;
        jumpPoint.gameObject.SetActive(!onTrack);
        TurtorialArrow.Instance.StartDraw(onTrack ? bee.transform : jumpPoint, player.transform);
    }

    private void SetJumpPrompt(bool show)
    {
        ControlsTutorial tutorial = ControlsTutorial.Instance;
        if (!tutorial || showingJumpPrompt == show) return;
        showingJumpPrompt = show;
        if (show)
        {
            jumpCountAtPrompt = player.JumpCount;
            storyText.gameObject.SetActive(false);
            tutorial.ShowJumpPrompt();
        }
        else
        {
            tutorial.Skip();
            storyText.Show(challenge);
        }
    }

    public bool HandleCollected(HiddenMonster collected)
    {
        if (collected != bee || complete) return false;
        complete = true;
        if (ControlsTutorial.Instance && !ControlsTutorial.Instance.Done) ControlsTutorial.Instance.Skip();
        jumpPoint.gameObject.SetActive(false);
        if (shine) shine.Play(bee.transform.position + Vector3.up);
        storyText.Hide();
        unlockText.gameObject.SetActive(true);
        unlockText.Show("Morph Unlocked!");
        StartCoroutine(FinishAfterPopup());
        return false;
    }

    private IEnumerator FinishAfterPopup()
    {
        yield return null;
        while (PlayableFrame.OpenCount > 0) yield return null;
        unlockText.Hide();
        if (LunaController.Instance) LunaController.Instance.ShowEndUI();
    }

    private void OnDestroy()
    {
        if (Instance == this) Instance = null;
    }
}
