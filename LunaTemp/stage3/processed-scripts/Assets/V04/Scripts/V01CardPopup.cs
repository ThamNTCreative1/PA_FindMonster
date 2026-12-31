using UnityEngine;
using UnityEngine.UI;
using TMPro;

// Values are the skin ids used by V01GameController.Skin().
public enum V01Sprunki
{
    Sprunki, Oren, Raddy, Clukr, FunBot, Vineria, Gray, Brud, Garnold, Lime, Sky,
    MrSun, Durple, MrTree, Simon, Tunner, MrFunComputer, Wenda, Pinki, Jevin, Black
}

public struct V01CardStats
{
    public int id;
    public string label;
    public float coin;
    public float speed;
    public int price;
}

public class V01CardPopup : MonoBehaviour
{
    [System.Serializable]
    public class Card
    {
        public RectTransform root;
        public Button button;
        public Image icon, flash;
        public TMP_Text title, coin, speed, price;
    }
    [SerializeField] public V01HuntUIEffect effect;
    [SerializeField] public RectTransform title;
    [SerializeField] public Card[] cards;
    [SerializeField] public Vector2 portraitSize=new Vector2(940,1430), landscapeSize=new Vector2(1800,790);
    [SerializeField] public Vector2 portraitStep=new Vector2(460,630);
    [SerializeField] public float landscapeStep=450, titleHeight=150;
    [SerializeField] public float tallScale=1f;
    const float ClickTime=.45f;
    V01GameController game;
    V01CardStats[] stats;
    [SerializeField] public Color expensive=new Color(1f,.2f,.15f);
    const float DenyTime=.4f;
    bool[] affordable;
    int chosen=-1, denied=-1;
    float clicked, deniedAt;

    public void Bind(V01GameController owner)
    {
        game=owner;
        stats=new V01CardStats[cards.Length];
        affordable=new bool[cards.Length];
        bool any=false;
        for(int i=0;i<cards.Length;i++)
        {
            Card card=cards[i];
            V01CardStats s=game.luna.CardStats(i);
            stats[i]=s;
            affordable[i]=s.price<=game.coins;
            any|=affordable[i];
            card.icon.sprite=game.hud.icons[s.id].GetComponent<Image>().sprite;
            EnlargeTall(card.icon,s.id==(int)V01Sprunki.FunBot);
            card.title.text=s.label;
            card.coin.text="x"+s.coin.ToString("0.##")+" COIN";
            card.speed.text="+"+s.speed.ToString("0.##")+" SPEED";
            card.price.text=s.price>0 ? "<sprite=0> "+V01HuntHUD.Amount(s.price) : "FREE";
            card.flash.color=new Color(1,1,1,0);
            int index=i;
            card.button.onClick.AddListener(()=>Pick(index));
        }
        // Never trap the player: with too little money for every card, all stay open.
        for(int i=0;i<cards.Length;i++)
        {
            if(!any)affordable[i]=true;
            if(!affordable[i])cards[i].price.color=expensive;
        }
    }
    // Fun Bot's long ears make its body small, so it grows upwards behind the title.
    void EnlargeTall(Image icon,bool tall)
    {
        if(!tall)return;
        RectTransform area=icon.rectTransform;
        float extra=area.sizeDelta.y*(tallScale-1);
        area.sizeDelta*=tallScale;
        area.anchoredPosition+=Vector2.up*(extra*.5f);
    }
    // One row in landscape, two rows in portrait.
    public void Arrange(bool landscape)
    {
        RectTransform panel=(RectTransform)transform;
        panel.sizeDelta=landscape ? landscapeSize : portraitSize;
        title.anchoredPosition=new Vector2(0,(panel.sizeDelta.y-titleHeight)*.5f);
        for(int i=0;i<cards.Length;i++)
        {
            Vector2 point=landscape ?
                new Vector2((i-(cards.Length-1)*.5f)*landscapeStep,0) :
                new Vector2((i%2-.5f)*portraitStep.x,(.5f-i/2)*portraitStep.y);
            cards[i].root.anchoredPosition=point+Vector2.down*(titleHeight*.5f);
        }
    }
    void Pick(int index)
    {
        if(chosen>=0)return;
        if(!affordable[index])
        {
            if(denied>=0)cards[denied].root.localRotation=Quaternion.identity;
            denied=index;
            deniedAt=Time.time;
            if(!game.muted)game.world.warning.Play();
            return;
        }
        chosen=index;
        clicked=Time.time;
        // Only the cards stay for the click animation.
        effect.ShowBackdrop(false);
        title.gameObject.SetActive(false);
        cards[index].root.SetAsLastSibling();
        game.Play(game.hud.popupSound);
        game.Pay(stats[index].price);
    }
    void ShakeDenied()
    {
        if(denied<0)return;
        float t=(Time.time-deniedAt)/DenyTime;
        float angle=t<1 ? 5f*(1-t)*Mathf.Sin(t*30f) : 0;
        cards[denied].root.localRotation=Quaternion.Euler(0,0,angle);
        if(t>=1)denied=-1;
    }
    void Update()
    {
        if(game==null)return;
        ShakeDenied();
        if(chosen<0)
        {
            // A small wave across the cards invites the first tap.
            for(int i=0;i<cards.Length;i++)
                cards[i].root.localScale=Vector3.one*(1+.025f*Mathf.Sin(Time.time*4-i*.9f));
            return;
        }
        float t=Mathf.Clamp01((Time.time-clicked)/ClickTime);
        for(int i=0;i<cards.Length;i++)
        {
            if(i!=chosen){cards[i].root.localScale=Vector3.one*(1-Mathf.SmoothStep(0,1,t*1.6f));continue;}
            // Press in, then punch out.
            float scale=t<.25f ? Mathf.Lerp(1,.86f,t/.25f) : Mathf.Lerp(.86f,1.15f,Mathf.SmoothStep(0,1,(t-.25f)/.45f));
            cards[i].root.localScale=Vector3.one*scale;
            float flash=t<.25f ? t/.25f : 1-(t-.25f)/.75f;
            cards[i].flash.color=new Color(1,1,1,.85f*flash);
        }
        if(t<1 || !game.Choosing)return;
        effect.Close();
        game.ChooseCard(stats[chosen]);
    }
}
