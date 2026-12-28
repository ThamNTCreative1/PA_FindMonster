using System.Collections;
using System.Collections.Generic;
using DG.Tweening;
using UnityEngine;
using UnityEngine.UI;

public class LunaController : MonoBehaviour
{
    [LunaPlaygroundField("Limit Time Play?")]
    public bool LimitTimePlay;

    [LunaPlaygroundField("Time Play")] public float TimePlay;
    [SerializeField] private List<Image> images;
    [SerializeField] private Button CTA;
    [SerializeField] private Button endCardButton;
    private bool ended;

    private void Awake()
    {
        endCardButton.gameObject.SetActive(false);
        endCardButton.onClick.AddListener(ClickCTA);
    }

    private void Start()
    {
        if (LimitTimePlay) StartCoroutine(EndGame());
    }

    private void OnDestroy()
    {
        if (endCardButton != null) endCardButton.onClick.RemoveListener(ClickCTA);
    }

    private IEnumerator EndGame()
    {
        yield return new WaitForSeconds(TimePlay);
        ShowEndCard(CTA.gameObject);
    }

    public void ShowEndCard(GameObject card)
    {
        if (ended) return;
        ended = true;
        StopAllCoroutines();
        card.SetActive(true);
        if (card == CTA.gameObject)
        {
            CTA.transform.localScale = Vector3.zero;
            CTA.transform.DOScale(1.2f, 0.3f).SetEase(Ease.OutCubic).OnComplete(() =>
            {
                CTA.transform.DOScale(1f, 0.2f).SetEase(Ease.OutCubic);
            });
        }

        endCardButton.interactable = false;
        endCardButton.gameObject.SetActive(true);
        Luna.Unity.LifeCycle.GameEnded();
    }

    private void LateUpdate()
    {
        // Finish any gameplay gesture before accepting a new tap on the card.
        if (ended && !endCardButton.interactable && Input.touchCount == 0 && !Input.GetMouseButton(0))
            endCardButton.interactable = true;
    }

    private void ClickCTA()
    {
        if (!ended || !endCardButton.interactable) return;
        Luna.Unity.Playable.InstallFullGame();
    }
}