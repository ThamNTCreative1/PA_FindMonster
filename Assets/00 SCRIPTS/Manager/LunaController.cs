using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class LunaController : MonoBehaviour
{
    [LunaPlaygroundField("Limit Time Play?")]
    public bool LimitTimePlay;

    [LunaPlaygroundField("Time Play")] public float TimePlay;
    [SerializeField] private List<Image> images;
    [SerializeField] private GameObject timeoutCard;
    [SerializeField] private Button CTA;
    private bool ended;

    private void Awake()
    {
        CTA.gameObject.SetActive(false);
        CTA.onClick.AddListener(ClickCTA);
    }

    private void Start()
    {
        if (LimitTimePlay) StartCoroutine(EndGame());
    }

    private void OnDestroy()
    {
        if (CTA != null) CTA.onClick.RemoveListener(ClickCTA);
    }

    private IEnumerator EndGame()
    {
        yield return new WaitForSeconds(TimePlay);
        ShowEndCard(timeoutCard);
    }

    public void ShowEndCard(GameObject card)
    {
        if (ended) return;
        ended = true;
        StopAllCoroutines();
        card.SetActive(true);
        CTA.interactable = false;
        CTA.gameObject.SetActive(true);
        Luna.Unity.LifeCycle.GameEnded();
    }

    private void LateUpdate()
    {
        // Finish any gameplay gesture before accepting a new tap on the card.
        if (ended && !CTA.interactable && Input.touchCount == 0 && !Input.GetMouseButton(0))
            CTA.interactable = true;
    }

    private void ClickCTA()
    {
        if (!ended || !CTA.interactable) return;
        Luna.Unity.Playable.InstallFullGame();
    }
}