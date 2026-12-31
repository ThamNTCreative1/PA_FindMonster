using UnityEngine;
using UnityEngine.UI;

public class V01LayoutController : MonoBehaviour
{
    [SerializeField] public CanvasScaler scaler;
    [SerializeField] public RectTransform[] popups;
    [SerializeField] public V01CardPopup cardPopup;
    int width, height;
    public float GetPopupScale(RectTransform panel)
    {
        float ratio = (float)Mathf.Max(1, Screen.width) / Mathf.Max(1, Screen.height);
        // With a 0.5 CanvasScaler match, reserve room for the overhanging close button.
        Vector2 reference = scaler.referenceResolution;
        float canvasWidth = Mathf.Sqrt(reference.x * reference.y * ratio);
        float margin = panel.sizeDelta.x > reference.x ? 100f : 60f;
        float fitHeight = canvasWidth / ratio / (panel.sizeDelta.y + 60f);
        return Mathf.Min(1f, canvasWidth / (panel.sizeDelta.x + margin), Mathf.Min(fitHeight, Mathf.Sqrt(2.7f / ratio)));
    }
    void Update()
    {
        if (Screen.width == width && Screen.height == height) return;
        width = Screen.width;
        height = Screen.height;
        scaler.matchWidthOrHeight = .5f;
        cardPopup.Arrange(width > height);
        for (int i = 0; i < popups.Length; i++)
            popups[i].localScale = Vector3.one * GetPopupScale(popups[i]);
    }
}
