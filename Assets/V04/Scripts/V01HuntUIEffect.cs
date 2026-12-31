using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;

// The scale curves are sampled from the imported UI clips at 60 Hz.
public class V01HuntUIEffect : MonoBehaviour, IPointerDownHandler
{
    [SerializeField] public V01HuntHUD hud;
    [SerializeField] public Button button;
    [SerializeField] public Vector3 baseScale=Vector3.one;
    Vector2[] frames;
    float started;
    bool closing;

    public void OnPointerDown(PointerEventData data)
    {
        if(button!=null && button.IsInteractable())Begin(hud.pressFrames);
    }
    public void Open()
    {
        closing=false;
        ShowBackdrop(true);
        Begin(hud.openFrames);
    }
    public void Close()
    {
        if(closing)return;
        closing=true;
        ShowBackdrop(false);
        Begin(hud.closeFrames);
    }
    // The dark layer switches off at once instead of shrinking with the panel.
    public void ShowBackdrop(bool visible)
    {
        Transform backdrop=transform.Find("Backdrop");
        if(backdrop!=null)backdrop.gameObject.SetActive(visible);
    }
    void Begin(Vector2[] samples)
    {
        frames=samples;
        started=Time.time;
    }
    void LateUpdate()
    {
        if(frames==null)return;
        float frame=(Time.time-started)*60;
        int i=Mathf.FloorToInt(frame);
        Vector3 basis=button==null ? Vector3.one*hud.layout.GetPopupScale((RectTransform)transform) : baseScale;
        if(i>=frames.Length-1)
        {
            frames=null;
            transform.localScale=basis;
            if(closing)gameObject.SetActive(false);
            return;
        }
        Vector2 scale=Vector2.Lerp(frames[i],frames[i+1],frame-i);
        transform.localScale=new Vector3(basis.x*scale.x,basis.y*scale.y,basis.z);
    }
    void OnDisable()
    {
        frames=null;
        closing=false;
        if(button!=null)transform.localScale=baseScale;
    }
}
