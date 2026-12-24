using System.Collections.Generic;
using DG.Tweening;
using UnityEngine;

public class Gift : MonoBehaviour
{
    [SerializeField] private List<Hint> hints;
    [SerializeField] private AudioClip collectSound;
    [SerializeField] private ParticleSystem collectEffect;
    [SerializeField] private Transform arrow;

    public bool collectDone;

    [Header("Unlock style (keep the brainrot and show a check mark)")]
    [Tooltip("On: after pickup the model stays, does a happy jump + spin and a check mark pops above it. Off: the model is hidden (old behaviour).")]
    [SerializeField] private bool keepModelOnCollect;
    [SerializeField] private Transform checkmark;
    [SerializeField] private float idleBobHeight = 0.25f;

    [Header("Tap to unlock")]
    [Tooltip("On: walking up to the brainrot shows the unlock button and only a tap collects it. Off: touching it collects it (old behaviour).")]
    [SerializeField] private bool requireTap;

    [Tooltip("Optional way to this gift (around fences): the player's guide arrow points at these in order, then at the gift.")]
    [SerializeField] private Transform[] routePoints = new Transform[0];

    public Transform[] RoutePoints => routePoints;

    private Vector3 modelBasePosition;

    public Transform Arrow => arrow;

    private void Start()
    {
        arrow.DOLocalMoveY(4f, 0.5f).SetEase(Ease.Linear).SetLoops(-1, LoopType.Yoyo);
        if (keepModelOnCollect)
        {
            if (checkmark != null) checkmark.gameObject.SetActive(false);
            Transform model = transform.GetChild(0);
            modelBasePosition = model.localPosition;
            if (idleBobHeight > 0f)
                model.DOLocalMoveY(modelBasePosition.y + idleBobHeight, 0.6f)
                    .SetEase(Ease.InOutSine).SetLoops(-1, LoopType.Yoyo).SetId(this);
        }
    }

    public void ShowHints()
    {
        if (hints == null) return;
        for (int i = 0; i < hints.Count; i++)
        {
            hints[i].ShowHint();
        }
    }


    private void OnTriggerEnter(Collider collision)
    {
        if (collectDone || !collision.gameObject.CompareTag("Player")) return;
        if (GameController.Ins == null || !GameController.Ins.IsPlaying ||
            GameController.Ins.FirstGift != this) return;
        if (requireTap && GameController.Ins.ShowUnlockPrompt(this)) return;
        Collect();
    }

    private void OnTriggerExit(Collider collision)
    {
        if (!requireTap || collectDone || !collision.gameObject.CompareTag("Player")) return;
        if (GameController.Ins != null) GameController.Ins.HideUnlockPrompt();
    }

    public void Collect()
    {
        if (collectDone) return;
        GameController.Ins.CollectGift(this);
        collectDone = true;
        collectEffect.Play();
        AudioController.Ins.PlaySFX(collectSound);
    }

    public void RemoveGift()
    {
        arrow.gameObject.SetActive(false);
        if (!keepModelOnCollect)
        {
            transform.GetChild(0).gameObject.SetActive(false);
            return;
        }

        // Unlocked: happy jump + spin, then a check mark pops above the brainrot.
        DOTween.Kill(this);
        Transform model = transform.GetChild(0);
        model.localPosition = modelBasePosition;
        model.DOLocalJump(modelBasePosition, 1.2f, 1, 0.5f);
        model.DOLocalRotate(new Vector3(0f, 360f, 0f), 0.5f, RotateMode.LocalAxisAdd).SetEase(Ease.OutQuad);
        if (checkmark != null)
        {
            Vector3 scale = checkmark.localScale;
            checkmark.localScale = Vector3.zero;
            checkmark.gameObject.SetActive(true);
            checkmark.DOScale(scale, 0.35f).SetEase(Ease.OutBack).SetDelay(0.25f);
            checkmark.DOLocalRotate(new Vector3(0f, 360f, 0f), 2f, RotateMode.LocalAxisAdd)
                .SetEase(Ease.Linear).SetLoops(-1).SetDelay(0.6f);
        }
    }
}
