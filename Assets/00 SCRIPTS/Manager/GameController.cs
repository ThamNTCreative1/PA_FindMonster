using System.Collections;
using System.Collections.Generic;
using DG.Tweening;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class GameController : MonoBehaviour
{
    [SerializeField] private float timeToShowComplete = 0.5f;
    [SerializeField] private int currentProgress;
    [SerializeField] private int target = 1;
    [SerializeField] private TMP_Text progressText;
    [SerializeField] private TMP_Text collectText;
    [SerializeField] private GameObject _cta;
    [SerializeField] private List<Gift> gifts = new List<Gift>();
    [SerializeField] private CharacterCollect collect;
    [SerializeField] private TutController tut;

    [Header("Bridge Level")] [SerializeField]
    private Transform playerSpawn;

    [SerializeField] private Transform giftSpawn;
    [SerializeField] private GameObject failUI;
    [SerializeField] private CharacterMotor playerMotor;

    [Tooltip("Only landing contacts below this world height count as falling to the ground.")] [SerializeField]
    private float failHeight = 0f;

    [Tooltip("If on, touching the ground only fails after the player has climbed onto an obstacle (start on the ground).")] [SerializeField]
    private bool failOnlyAfterClimb = false;

    [Tooltip("Landings this far below Fail Height (falling off the map) always fail.")] [SerializeField]
    private float alwaysFailDepth = 10f;

    [Header("SFX")] [SerializeField] private AudioClip winSound;
    [SerializeField] private AudioClip loseSound;

    [Header("Fall Rule")]
    [Tooltip("If on, the player fails when landing after falling farther than Max Safe Fall (ladders and lifts never count). Replaces the Fail Height rule.")] [SerializeField]
    private bool failByFallDistance = false;

    [SerializeField] private float maxSafeFall = 6f;

    [Header("Win Effect")]
    [Tooltip("Optional particle burst (e.g. confetti) played when the last morph is collected.")] [SerializeField]
    private ParticleSystem winEffect;

    [Header("Multiple Gifts")]
    [Tooltip("If on, every gift in the list must be collected in order. The arrow guides to the next one after each pickup.")] [SerializeField]
    private bool sequentialGifts = false;

    private bool hasClimbed;

    [Header("Progress Display")]
    [Tooltip("Added to the shown progress (e.g. 23 shows 23/40 then 24/40).")] [SerializeField]
    private int progressOffset = 0;

    [Tooltip("Total shown after the slash. 0 uses the level target.")] [SerializeField]
    private int progressTotal = 0;

    [Tooltip("Optional bar fill: its anchorMax.x follows shown progress / total.")] [SerializeField]
    private RectTransform progressFill;

    [Header("Collection (optional)")]
    [Tooltip("If set, the collection screen plays after the last morph, then the end card shows.")] [SerializeField]
    private CollectionScreen collectionScreen;

    [Header("Unlock End Card (optional)")] [SerializeField]
    private GameObject unlockPanel;

    [SerializeField] private Button unlockCTA;
    [SerializeField] private float unlockAutoInstallDelay = 3f;

    [Header("Tap To Unlock (optional)")]
    [Tooltip("Shown while the player stands next to a gift that needs a tap.")] [SerializeField]
    private GameObject unlockPrompt;

    [SerializeField] private Button unlockPromptButton;

    private Gift promptGift;

    [Header("Hunt (optional)")]
    [Tooltip("Minimum digits of the shown progress (2 shows 01/40).")] [SerializeField]
    private int progressDigits = 1;

    [Tooltip("Shown one after another after each unlock (e.g. Gotcha!, Keep Hunting!). The last unlock shows the collect text as written in the scene. Empty = the collect text as it is.")] [SerializeField]
    private string[] unlockMessages = new string[0];

    [Tooltip("If set, the camera turns the way the guide arrow points after each unlock.")] [SerializeField]
    private CameraLook turnToNext;

    private Coroutine messageRoutine;
    private string lastUnlockText;

    private enum GameState
    {
        Playing,
        Completing,
        Complete,
        Failed
    }

    private GameState state;
    private Tween collectTween;
    private Tween hideCollectTween;
    private RectTransform failButton;
    private RectTransform failShine;
    private Vector3 failButtonScale;
    private Vector2 failShineStart;
    private Tween failButtonTween;
    private Tween failShineTween;

    public static GameController Ins { get; private set; }
    public Gift FirstGift => gifts != null && gifts.Count > 0 ? gifts[0] : null;
    public bool IsPlaying => state == GameState.Playing;
    public bool HasFailed => state == GameState.Failed;

    private void Awake()
    {
        if (Ins != null && Ins != this)
        {
            Destroy(gameObject);
            return;
        }

        Ins = this;
    }

    private void Start()
    {
        if (playerMotor == null && collect != null)
            playerMotor = collect.GetComponent<CharacterMotor>();

        if (sequentialGifts)
        {
            gifts.RemoveAll(g => g == null);
            for (int i = 0; i < gifts.Count; i++)
            {
                gifts[i].collectDone = false;
                SetGiftArrow(gifts[i], i == 0);
            }

            target = Mathf.Max(1, gifts.Count);
        }
        else
        {
            Gift levelGift = FirstGift;
            gifts.Clear();
            if (levelGift != null)
            {
                gifts.Add(levelGift);
                levelGift.collectDone = false;
                if (giftSpawn != null)
                    levelGift.transform.position = giftSpawn.position;
            }

            target = 1;
        }
        currentProgress = 0;
        state = GameState.Playing;
        if (failUI != null) failUI.SetActive(false);
        if (unlockPrompt != null) unlockPrompt.SetActive(false);
        if (unlockPromptButton != null) unlockPromptButton.onClick.AddListener(UnlockPromptGift);
        if (_cta != null) _cta.SetActive(false);
        if (collectText != null)
        {
            lastUnlockText = collectText.text;
            collectText.transform.localScale = Vector3.zero;
        }
        if (playerSpawn != null && playerMotor != null)
            playerMotor.Teleport(playerSpawn.position, playerSpawn.rotation);
        UpdateProgress();
    }

    public void CheckLanding(Collision collision)
    {
        if (!IsPlaying || playerMotor == null || playerMotor.Body == null) return;
        // Wait for an actual landing: the motor's ground probe can report grounded
        // before contact, and a height check alone would stop the player in midair.
        if (failByFallDistance)
        {
            if (playerMotor.IsClimbing || playerMotor.FallDistance <= maxSafeFall) return;
            for (int i = 0; i < collision.contactCount; i++)
            {
                if (collision.GetContact(i).normal.y < 0.5f) continue;
                Fail();
                return;
            }

            return;
        }

        int count = collision.contactCount;
        for (int i = 0; i < count; i++)
        {
            ContactPoint contact = collision.GetContact(i);
            if (contact.normal.y < 0.5f) continue;
            if (contact.point.y >= failHeight)
            {
                if (contact.point.y >= failHeight + 0.5f) hasClimbed = true;
                continue;
            }

            if (failOnlyAfterClimb && !hasClimbed && contact.point.y >= failHeight - alwaysFailDepth) continue;
            Fail();
            return;
        }
    }

    /// <summary>Called by the motor when it lands after being airborne.</summary>
    public void ReportLanding(float fallDistance)
    {
        if (!failByFallDistance || !IsPlaying) return;
        if (playerMotor != null && playerMotor.IsClimbing) return;
        if (fallDistance > maxSafeFall) Fail();
    }

    public void Far()
    {
        if (IsPlaying && tut != null) tut.ShowFarTut();
    }

    public void Fail()
    {
        if (!IsPlaying) return;
        state = GameState.Failed;
        HideUnlockPrompt();
        StopPlayer();
        PlaySfx(loseSound);
        if (failUI != null)
        {
            if (tut != null) tut.StopTut();
            failUI.SetActive(true);
        }
        else if (tut != null) tut.ShowFailTut();

        if (LunaController.Instance != null)
        {
            LunaController.Instance.EndGame(failUI);
        }
        else if (_cta != null) _cta.SetActive(true);
    }

    /// <summary>Shows the unlock button for a gift. False when this scene has no button, so the gift is collected on touch.</summary>
    public bool ShowUnlockPrompt(Gift gift)
    {
        if (unlockPrompt == null || unlockPromptButton == null) return false;
        promptGift = gift;
        if (tut != null) tut.StopTut();
        unlockPrompt.SetActive(true);
        unlockPrompt.transform.DOKill();
        unlockPrompt.transform.localScale = Vector3.zero;
        unlockPrompt.transform.DOScale(1f, 0.3f).SetEase(Ease.OutBack);
        return true;
    }

    public void HideUnlockPrompt()
    {
        promptGift = null;
        if (unlockPrompt == null) return;
        unlockPrompt.transform.DOKill();
        unlockPrompt.SetActive(false);
    }

    private void UnlockPromptGift()
    {
        Gift gift = promptGift;
        if (gift == null || !IsPlaying) return;
        HideUnlockPrompt();
        gift.Collect();
    }

    public void CollectGift(Gift gift)
    {
        if (!IsPlaying || gift == null || gift != FirstGift) return;
        if (sequentialGifts && gifts.Count > 1)
        {
            CollectIntermediateGift(gift);
            return;
        }

        // Lock the result immediately, including the delay before the CTA appears.
        state = GameState.Completing;
        gifts.Clear();
        currentProgress++;
        if (winEffect != null)
        {
            winEffect.gameObject.SetActive(true);
            winEffect.Play(true);
        }
        StopPlayer();
        UpdateProgress();
        if (messageRoutine != null) StopCoroutine(messageRoutine);
        if (collectText != null)
        {
            collectTween?.Kill();
            hideCollectTween?.Kill();
            collectText.text = lastUnlockText;
            collectText.transform.localScale = Vector3.zero;
            collectTween = collectText.transform.DOScale(1.2f, 0.3f).SetEase(Ease.OutCubic)
                .OnComplete(() => collectTween = collectText.transform.DOScale(1f, 0.2f));
            hideCollectTween = DOVirtual.DelayedCall(1f,
                () =>
                {
                    if (collectText != null) collectText.transform.localScale = Vector3.zero;
                });
        }

        StartCoroutine(WaitForCollect(gift));
        StartCoroutine(ShowComplete());
    }

    private void CollectIntermediateGift(Gift gift)
    {
        gifts.RemoveAt(0);
        currentProgress++;
        UpdateProgress();
        if (unlockMessages.Length > 0)
        {
            // The opening text would sit on top of the messages.
            if (tut != null) tut.StopTut();
            if (messageRoutine != null) StopCoroutine(messageRoutine);
            messageRoutine = StartCoroutine(ShowUnlockMessages());
        }
        else PopCollectText();

        StartCoroutine(WaitForCollect(gift));

        Gift next = FirstGift;
        if (next == null) return;
        SetGiftArrow(next, true);
        MonsterSelector selector = next.GetComponent<MonsterSelector>();
        if (selector != null) selector.ApplyHud();
    }

    private IEnumerator ShowUnlockMessages()
    {
        for (int i = 0; i < unlockMessages.Length; i++)
        {
            if (collectText != null) collectText.text = unlockMessages[i];
            PopCollectText();
            if (i == 0) StartCoroutine(TurnToNext());
            yield return new WaitForSeconds(1.1f);
        }
    }

    private IEnumerator TurnToNext()
    {
        // Let the unlock effect play before looking away.
        yield return new WaitForSeconds(1.1f);
        if (turnToNext == null || playerMotor == null || !IsPlaying) yield break;
        Vector3 direction = playerMotor.GuidePoint - playerMotor.transform.position;
        turnToNext.Face(Mathf.Atan2(direction.x, direction.z) * Mathf.Rad2Deg, 10f, 0.35f);
    }

    private void PopCollectText()
    {
        if (collectText == null) return;
        collectTween?.Kill();
        hideCollectTween?.Kill();
        collectText.transform.localScale = Vector3.zero;
        collectTween = collectText.transform.DOScale(1.2f, 0.3f).SetEase(Ease.OutCubic)
            .OnComplete(() => collectTween = collectText.transform.DOScale(1f, 0.2f));
        hideCollectTween = DOVirtual.DelayedCall(1f,
            () =>
            {
                if (collectText != null) collectText.transform.localScale = Vector3.zero;
            });
    }

    private static void PlaySfx(AudioClip clip)
    {
        if (clip != null && AudioController.Ins != null) AudioController.Ins.PlaySFX(clip);
    }

    private static void SetGiftArrow(Gift gift, bool visible)
    {
        if (gift != null && gift.Arrow != null) gift.Arrow.gameObject.SetActive(visible);
    }

    private void Update()
    {
        bool showEffect = state == GameState.Failed && failUI != null && failUI.activeInHierarchy;
        if (showEffect && failButtonTween == null) StartFailButtonEffect();
        else if (!showEffect && failButtonTween != null) StopFailButtonEffect();
    }

    private void StartFailButtonEffect()
    {
        if (failButton == null)
        {
            // The TRY AGAIN artwork is the CTA child of the fail popup.
            failButton = failUI.transform.Find("CTA") as RectTransform;
            if (failButton == null) return;
            Image buttonImage = failButton.GetComponent<Image>();
            if (buttonImage == null) return;
            failButtonScale = failButton.localScale;

            Mask mask = failButton.GetComponent<Mask>();
            if (mask == null) mask = failButton.gameObject.AddComponent<Mask>();
            mask.showMaskGraphic = true;

            GameObject line = new GameObject("FailShine", typeof(RectTransform), typeof(CanvasRenderer), typeof(Image));
            line.layer = failButton.gameObject.layer;
            failShine = line.GetComponent<RectTransform>();
            failShine.SetParent(failButton, false);
            failShine.anchorMin = failShine.anchorMax = new Vector2(0.5f, 0.5f);
            failShine.pivot = new Vector2(0.5f, 0.5f);
            failShine.localRotation = Quaternion.Euler(0f, 0f, -24.92f);
            Image shineImage = line.GetComponent<Image>();
            shineImage.color = new Color(1f, 1f, 1f, 0.2f);
            shineImage.raycastTarget = false;
        }

        if (failShine == null) return;
        Canvas.ForceUpdateCanvases();
        float width = failButton.rect.width;
        float height = failButton.rect.height;
        float lineWidth = width * 0.15f;
        float lineHeight = height * 2f;
        failShine.sizeDelta = new Vector2(lineWidth, lineHeight);
        // Include the rotated stripe's extent so it restarts entirely outside the mask.
        float extent = (lineWidth * Mathf.Cos(24.92f * Mathf.Deg2Rad)
                        + lineHeight * Mathf.Sin(24.92f * Mathf.Deg2Rad)) * 0.5f;
        float center = failButton.rect.center.x;
        failShineStart = new Vector2(center - width * 0.5f - extent, failButton.rect.center.y);
        failShine.anchoredPosition = failShineStart;
        failShine.gameObject.SetActive(true);
        failButtonTween = failButton.DOScale(failButtonScale * 1.2f, 0.6f)
            .SetEase(Ease.Linear).SetLoops(-1, LoopType.Yoyo);
        failShineTween = failShine.DOAnchorPosX(center + width * 0.5f + extent, 0.8f)
            .SetEase(Ease.Linear).SetLoops(-1, LoopType.Restart);
    }

    private void StopFailButtonEffect()
    {
        failButtonTween?.Kill();
        failShineTween?.Kill();
        failButtonTween = null;
        failShineTween = null;
        if (failButton != null) failButton.localScale = failButtonScale;
        if (failShine != null)
        {
            failShine.anchoredPosition = failShineStart;
            failShine.gameObject.SetActive(false);
        }
    }

    private void OnDisable()
    {
        StopFailButtonEffect();
    }

    private void StopPlayer()
    {
        if (collect != null) collect.enabled = false;
        if (playerMotor == null) return;
        playerMotor.AutoRun(true, Vector3.zero);
        playerMotor.enabled = false;
        Rigidbody body = playerMotor.Body;
        if (body == null) return;
        body.linearVelocity = Vector3.zero;
        body.angularVelocity = Vector3.zero;
        body.isKinematic = true;
    }

    private IEnumerator WaitForCollect(Gift gift)
    {
        yield return new WaitUntil(() => gift == null || gift.collectDone);
        if (gift != null) gift.RemoveGift();
    }

    private void UpdateProgress()
    {
        int shown = progressOffset + currentProgress;
        int total = progressTotal > 0 ? progressTotal : target;
        if (progressText != null)
            progressText.text = $"{shown.ToString().PadLeft(progressDigits, '0')}/{total}";
        if (progressFill != null && total > 0)
        {
            float fill = Mathf.Clamp01((float)shown / total);
            progressFill.DOKill();
            progressFill.DOAnchorMax(new Vector2(fill, progressFill.anchorMax.y), 0.35f).SetEase(Ease.OutCubic);
        }
    }

    private IEnumerator ShowComplete()
    {
        yield return new WaitForSeconds(timeToShowComplete);
        if (state != GameState.Completing) yield break;
        state = GameState.Complete;
        PlaySfx(winSound);
        if (tut != null) tut.StopTut();
        if (unlockPanel != null)
        {
            unlockPanel.SetActive(true);
            if (LunaController.Instance != null)
                LunaController.Instance.EndUnlock(unlockCTA, unlockAutoInstallDelay);
            yield break;
        }

        if (collectionScreen != null)
        {
            collectionScreen.Play(ShowEndCard);
            yield break;
        }

        ShowEndCard();
    }

    private void ShowEndCard()
    {
        if (LunaController.Instance != null) LunaController.Instance.EndCard();
        else if (_cta != null) _cta.SetActive(true);
    }

    private void OnDestroy()
    {
        StopFailButtonEffect();
        collectTween?.Kill();
        hideCollectTween?.Kill();
        if (Ins == this) Ins = null;
    }
}