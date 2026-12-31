using UnityEngine;
using UnityEngine.UI;
using TMPro;

// Spotlight on the coin counter, shown between the morph and the tutorial.
public class V01QuestIntro : MonoBehaviour
{
    [SerializeField] public RawImage shade;
    [SerializeField] public Button button;
    [SerializeField] public RectTransform title;
    [SerializeField] public TMP_Text tap;
    [SerializeField] public float padding=34;
    const float FocusTime=.45f;
    V01GameController game;
    Material material;
    float opened;

    public void Open(V01GameController owner)
    {
        game=owner;
        opened=Time.time;
        if(material==null)
        {
            material=new Material(shade.material);
            shade.material=material;
            button.onClick.AddListener(Continue);
        }
        gameObject.SetActive(true);
        Draw();
    }
    void Continue()
    {
        // Ignore a tap left over from choosing the card.
        if(Time.time-opened<FocusTime)return;
        gameObject.SetActive(false);
        game.StartQuest();
    }
    void LateUpdate(){if(game!=null)Draw();}
    void Draw()
    {
        float age=Time.time-opened;
        RectTransform area=(RectTransform)transform;
        Vector2 size=area.rect.size;
        if(size.y<=0)return;
        // Fit the circle around the coin icon and the current text.
        TMP_Text wallet=game.hud.wallet;
        Rect box=wallet.rectTransform.rect;
        float left=box.xMin-42, right=box.xMin+wallet.margin.x+wallet.preferredWidth;
        Vector3 middle=wallet.rectTransform.TransformPoint(new Vector3((left+right)*.5f,box.center.y,0));
        Vector2 center=area.InverseTransformPoint(middle);
        float radius=(right-left)*.5f+padding;
        float focus=1-Mathf.Clamp01(age/FocusTime);
        float drawn=radius*(1+.03f*Mathf.Sin(age*5))+size.y*focus*focus*focus;
        material.SetFloat("_Aspect",size.x/size.y);
        material.SetVector("_Hole",new Vector4(center.x/size.y,center.y/size.y,drawn/size.y,0));
        float pop=Mathf.Clamp01(age/.35f)-1;
        title.localScale=Vector3.one*Mathf.Max(0,1+2.7f*pop*pop*pop+1.7f*pop*pop);
        tap.alpha=age<FocusTime ? 0 : .45f+.55f*Mathf.Abs(Mathf.Cos((age-FocusTime)*2.5f));
    }
    void OnDestroy(){if(material!=null)Destroy(material);}
}
