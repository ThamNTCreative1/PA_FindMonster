using System.Collections;
using UnityEngine;

public class MorphHuntStory : MonoBehaviour
{
    public static MorphHuntStory Instance { get; private set; }

    [SerializeField] private FMCharacter player;
    [SerializeField] private FM3rdInput look;
    [SerializeField] private Transform platform;
    [SerializeField] private Transform arrow;
    [SerializeField] private Transform roofLanding;
    [SerializeField] private Collider castleRoof;
    [SerializeField] private Transform pickup;
    [SerializeField] private MonsterSO[] choices;
    [SerializeField] private float rideDuration = 3.5f;
    [SerializeField] private StoryTextView storyText;
    [SerializeField] private StoryTextView unlockText;
    [SerializeField] private ShineBurst shine;
    [SerializeField] private PointerHand hand;
    [SerializeField] private string introText = "Where is the secret elevator?";
    [SerializeField] private string foundText = "I found it!";
    [SerializeField] private string collectText = "Collect The Secret Morph";
    [SerializeField] private string unlockedText = "Secret Morph Unlocked!";

    private enum Step { Controls, FindElevator, Riding, FacingMorph, FindMorph, Complete }
    private Step step;
    private HiddenMonster monster;
    private Vector3 bottom;
    private Vector3 arrowRest;
    private Vector3 riderOffset;
    private float elapsed;

    private void Awake()
    {
        Instance = this;
        storyText.gameObject.SetActive(false);
        arrow.gameObject.SetActive(true);
        if (unlockText) unlockText.gameObject.SetActive(false);
        if (hand) hand.gameObject.SetActive(false);
        if (shine) shine.gameObject.SetActive(false);
    }

    private void Start()
    {
        int index = LunaController.Instance ? (int)LunaController.Instance.SecretMorph : 0;
        if (index < 0 || index >= choices.Length) index = 0;
        MonsterSO choice = choices[index];
        GameObject model = Instantiate(choice.prefab, pickup.position, pickup.rotation, pickup);
        model.name = choice.id;
        monster = model.GetComponent<HiddenMonster>();
        bottom = platform.position;
        arrowRest = arrow.localPosition;
        Vector3 forward = platform.position - player.transform.position;
        forward.y = 0;
        Quaternion facing = Quaternion.LookRotation(forward);
        player.SetRotation(facing);
        look.SetView(facing.eulerAngles.y, 8f);
        Guide(platform);
    }

    private void Guide(Transform target)
    {
        if (TurtorialArrow.Instance) TurtorialArrow.Instance.StartDraw(target, player.transform);
    }

    private void Update()
    {
        if (arrow.gameObject.activeSelf)
            arrow.localPosition = arrowRest + Vector3.up * (0.55f * Mathf.Sin(Time.time * 3f));

        if (step == Step.Controls || step == Step.FindElevator)
        {
            ControlsTutorial tutorial = ControlsTutorial.Instance;
            Vector3 local = platform.InverseTransformPoint(player.transform.position);
            if (Mathf.Abs(local.x) <= 2.35f && Mathf.Abs(local.z) <= 2.35f && local.y >= -0.5f && local.y <= 1.3f)
            {
                if (tutorial && !tutorial.Done) tutorial.Skip();
                step = Step.Riding;
                riderOffset = new Vector3(local.x, 0.05f, local.z);
                elapsed = 0;
                player.InputEnabled = false;
                arrow.gameObject.SetActive(false);
                storyText.Show(foundText);
                if (TurtorialArrow.Instance)
                    TurtorialArrow.Instance.StartRoofGuide(pickup, player.transform, roofLanding, castleRoof);
            }
            else if (step == Step.Controls && (!tutorial || tutorial.Done))
            {
                step = Step.FindElevator;
                storyText.Show(introText);
            }
        }
        else if (step == Step.Riding)
        {
            elapsed += Time.deltaTime;
            float t = Mathf.Clamp01(elapsed / Mathf.Max(0.1f, rideDuration));
            platform.position = Vector3.Lerp(bottom, roofLanding.position, Mathf.SmoothStep(0, 1, t));
            Vector3 stance = Vector3.Lerp(riderOffset, Vector3.up * 0.05f, t);
            player.SetPosition(platform.TransformPoint(stance));
            if (t < 1) return;
            step = Step.FacingMorph;
            if (TurtorialArrow.Instance)
                TurtorialArrow.Instance.StartRoofGuide(pickup, player.transform, null, castleRoof);
            player.InputEnabled = true;
            look.LookTowards(pickup.position, 0.65f);
            storyText.Hide();
            if (hand)
                hand.Point(pickup, Vector3.up * 1.5f);
        }
        else if (step == Step.FacingMorph && !look.IsTurning)
        {
            storyText.Show(collectText);
            step = Step.FindMorph;
        }
        else if (step == Step.FindMorph && player.transform.position.y < bottom.y + 5f)
        {
            storyText.Hide();
            platform.position = bottom;
            arrow.gameObject.SetActive(true);
            if (hand) hand.Hide();
            step = Step.FindElevator;
            Guide(platform);
        }
    }

    public bool HandleCollected(HiddenMonster collected)
    {
        if (collected != monster || step == Step.Complete) return false;
        step = Step.Complete;
        if (hand) hand.Hide();
        if (shine) shine.Play(pickup.position + Vector3.up);
        storyText.Hide();
        unlockText.Show(unlockedText);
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
