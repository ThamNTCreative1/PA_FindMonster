using UnityEngine;
using UnityEngine.UI;
using TMPro;

public class V01HuntHUD : MonoBehaviour
{
    [SerializeField] public TMP_Text wallet, nextName, nextCost, message, spinTime;
    [SerializeField] public Image progress;
    [SerializeField] public GameObject[] icons, red, gray, yellow;
    [SerializeField] public TMP_Text[] prices;
    [SerializeField] public GameObject wheelWindow, spinReady;
    [SerializeField] public Button home, reset, spin, closeSpin, music, others, mute;
    [SerializeField] public GameObject[] offIcons, onIcons;
    V01GameController game;
    [SerializeField] public TMP_Text reward;
    [SerializeField] public RectTransform rayLayer;
    [SerializeField] public RawImage[] rewardRays;
    float raysStarted;
    [SerializeField] public AudioClip popupSound, closeSound;
    [SerializeField] public RectTransform spinnerIcon;
    [SerializeField] public RectTransform musicHint;
    [SerializeField] public TMP_Text shortage;
    [SerializeField] Color readyColor=new Color(.16f,1f,.04f);
    Color progressColor;
    [SerializeField] public V01LayoutController layout;
    [SerializeField] public Vector2[] openFrames, closeFrames, pressFrames;
    bool hintSeen;
    float hintStart, shortageEnd;
    Vector2 hintBase;
    float rewardUntil;
    readonly System.Collections.Generic.Queue<string> pendingRewards=new System.Collections.Generic.Queue<string>();
    [System.Serializable]
    public class CrystalPopup
    {
        public TMP_Text label;
        public Image icon;
        [System.NonSerialized] public Vector2 origin;
        [System.NonSerialized] public float end;
    }
    [SerializeField] public CrystalPopup[] pickups;
    [SerializeField] float crystalRange=300;
    const float PickupHold=.5f, PickupFade=.3f;
    int nextPickup;
    bool sparkle;
    float until;
    [SerializeField] public GameObject lossPanel;
    [SerializeField] public RectTransform hand, wallOffer, canvasRect, tutorialCaption;
    [SerializeField] public TMP_Text instruction;
    [SerializeField] public Camera view;
    [SerializeField] public RectTransform joystick;
    [SerializeField] public string[] hints;
    void OpenDownload()
    {
        if(game.Dying)return;
        message.text="";
        game.Play(popupSound);
        ShowPanel(wheelWindow);
    }
    public void ShowLoss()
    {
        wheelWindow.SetActive(false);
        HideMusicHint();
        ShowPanel(lossPanel);
    }
    public void HideLoss(){lossPanel.SetActive(false);}
    public void UpdateHints()
    {
        bool show=!game.Dying && !wheelWindow.activeSelf;
        Vector3 point=view.WorldToViewportPoint(wallOffer.position);
        bool atWall=game.Area==1 && point.z>0 && point.z<75 && point.x>0 && point.x<1 && point.y>0 && point.y<1;
        V01Tutorial step=game.TutorialStep;
        bool visible=show && !atWall && !game.world.inParkour && step!=V01Tutorial.Complete;
        bool showHand=step==V01Tutorial.RotateCamera || step==V01Tutorial.Move;
        hand.gameObject.SetActive(visible && showHand);
        tutorialCaption.gameObject.SetActive(visible);
        if(!visible)return;
        if(instruction.text!=hints[(int)step])instruction.text=hints[(int)step];
        if(!showHand)return;
        float wave=.5f-.5f*Mathf.Cos(Time.time*5f);
        if(step==V01Tutorial.RotateCamera)
        {
            hand.anchorMin=hand.anchorMax=new Vector2(.61f+.18f*wave,.43f);
            hand.anchoredPosition=Vector2.zero;
            hand.localScale=Vector3.one*1.15f;
            return;
        }
        RectTransform target=joystick;
        Vector2 offset=target.anchoredPosition+new Vector2((.5f-target.pivot.x)*target.sizeDelta.x,(.5f-target.pivot.y)*target.sizeDelta.y);
        offset+=new Vector2(46,100)*wave;
        hand.anchorMin=hand.anchorMax=target.anchorMin;
        hand.anchoredPosition=offset+new Vector2(24,-52);
        hand.localScale=Vector3.one*1.15f;
    }
    public static string Amount(long n)
    {
        if(n>=1000000000)return (n/1000000000f).ToString("0.##")+"B";
        if(n>=1000000)return (n/1000000f).ToString("0.##")+"M";
        if(n>=1000)return (n/1000f).ToString("0.##")+"K";
        return n.ToString();
    }
    public static string Clock(float time)
    {
        int s=Mathf.Max(0,Mathf.CeilToInt(time));
        return (s/60)+":"+(s%60<10?"0":"")+(s%60);
    }
    public void Bind(V01GameController owner)
    {
        game=owner;
        progressColor=progress.color;
        hintBase=musicHint.anchoredPosition;
        home.onClick.AddListener(()=>{game.Play(game.home);Notice("Download game to play full version");});
        reset.onClick.AddListener(OpenDownload);
        spin.onClick.AddListener(OpenDownload);
        closeSpin.onClick.AddListener(()=>{game.Play(closeSound);ClosePanel(wheelWindow);});
        music.onClick.AddListener(()=>{HideMusicHint();game.SetMusic(!game.MusicEnabled);});
        others.onClick.AddListener(()=>{game.muteOthers=!game.muteOthers;Toggle(1,!game.muteOthers);});
        mute.onClick.AddListener(()=>{game.muted=!game.muted;AudioListener.volume=game.muted?0:1;Toggle(2,!game.muted);});
        Toggle(1,!game.muteOthers);Toggle(2,!game.muted);
        spinReady.SetActive(true);
        spinTime.text="Ready";
    }
    public void ShowSong(bool on)
    {
        Toggle(0,on);
        if(on)HideMusicHint();
    }
    public void ClearShortage()
    {
        shortageEnd=0;
        shortage.text="";
    }
    public void OnMorph()
    {
        ClearShortage();
        ShowMusicHint();
    }
    public void ShowMusicHint()
    {
        if(hintSeen || game.MusicEnabled || game.TutorialStep!=V01Tutorial.Complete)return;
        hintSeen=true;
        hintStart=Time.time;
        musicHint.gameObject.SetActive(true);
    }
    public void HideMusicHint(){musicHint.gameObject.SetActive(false);}
    public void NotEnough()
    {
        if(shortage.text=="" && !game.muted)game.world.warning.Play();
        shortageEnd=Time.time+2.3f;
        Show(shortage,"NOT ENOUGH CRYSTAL");
    }
    void ShowPanel(GameObject panel)
    {
        panel.SetActive(true);
        panel.GetComponent<V01HuntUIEffect>().Open();
    }
    void ClosePanel(GameObject panel)
    {
        if(panel.activeSelf)panel.GetComponent<V01HuntUIEffect>().Close();
    }
    void Toggle(int i,bool flag){offIcons[i].SetActive(!flag);onIcons[i].SetActive(flag);}
    public void Notice(string text)
    {
        message.color=Color.white;
        Show(message,text);
        until=Time.time+2;
    }
    public void Reward(string text)
    {
        if(Time.time<rewardUntil){pendingRewards.Enqueue(text);return;}
        Show(reward,text);
        rewardUntil=Time.time+2;
    }
    public void Gain(long n)
    {
        // Each crystal has its own position and lifetime, even on the same frame.
        CrystalPopup item=pickups[nextPickup];
        nextPickup=(nextPickup+1)%pickups.Length;
        Vector2 point=Vector2.zero;
        for(int attempt=0;attempt<12;attempt++)
        {
            point=new Vector2(Random.Range(-crystalRange,crystalRange),Random.Range(0f,crystalRange));
            bool clear=true;
            foreach(CrystalPopup other in pickups)
            {
                if(other==item || other.end<=Time.time)continue;
                if(Mathf.Abs(point.x-other.origin.x)<180 && Mathf.Abs(point.y-other.origin.y)<80)
                {clear=false;break;}
            }
            if(clear)break;
        }
        item.origin=point;
        item.end=Time.time+PickupHold+PickupFade;
        item.label.gameObject.SetActive(true);
        item.label.text="+"+Amount(n);
        DrawPickup(item,0);
    }
    void DrawPickup(CrystalPopup item,float age)
    {
        float opacity=Mathf.Clamp01((PickupHold+PickupFade-age)/PickupFade);
        item.label.rectTransform.anchoredPosition=item.origin+Vector2.up*(150*(1-Mathf.Exp(-10*age)));
        item.label.alpha=opacity;
        item.icon.color=new Color(1,1,1,opacity);
    }
    void UpdatePickups()
    {
        foreach(CrystalPopup item in pickups)
        {
            if(item.end==0)continue;
            if(Time.time>=item.end)
            {
                item.label.gameObject.SetActive(false);
                item.end=0;
            }
            else DrawPickup(item,PickupHold+PickupFade-(item.end-Time.time));
        }
    }
    void Show(TMP_Text label,string text)
    {
        label.text=text;
        label.alpha=1;
        label.rectTransform.localScale=Vector3.one;
    }
    void Animate(TMP_Text label,float end,float duration)
    {
        if(label.text=="")return;
        float left=end-Time.time;
        if(left<=0){label.text="";return;}
        float t=duration-left;
        label.alpha=Mathf.Clamp01(left/.3f);
        float travel=label.text.StartsWith("Lucky Wheel") ? 60 : 30;
        label.rectTransform.anchoredPosition=new Vector2(0,-travel*Mathf.Exp(-10*t));
    }
    // Canvas equivalent of RaysLegendary. Stagger births at the source rate of 24/s.
    void AnimateRays()
    {
        if(!sparkle)return;
        float elapsed=Time.time-raysStarted;
        float period=rewardRays.Length/24f;
        for(int i=0;i<rewardRays.Length;i++)
        {
            RawImage ray=rewardRays[i];
            float age=elapsed-i/24f;
            if(age<0)continue;
            int cycle=Mathf.FloorToInt(age/period);
            float seed=i+cycle*rewardRays.Length;
            float life=.7f+Mathf.Repeat(seed*.381966f,1);
            float t=(age-cycle*period)/life;
            if(t>=1){if(ray.enabled)ray.enabled=false;continue;}
            ray.enabled=true;
            float fade=1-Mathf.Abs(t*2-1);
            ray.color=new Color(1,.88f,.48f,fade);
            ray.rectTransform.localRotation=Quaternion.Euler(0,0,seed*137.508f+12*t);
            ray.rectTransform.localScale=Vector3.one*(.5f+.5f*Mathf.Repeat(seed*.75488f,1));
        }
    }
    public void Refresh()
    {
        wallet.text=Amount(game.coins);
        int next=game.Next;
        nextName.text=next<0?"MAX":game.Skin(next).EnLabel;
        nextCost.text=next<0?"":"<sprite=0> "+Amount(game.Skin(next).Price);
        progress.fillAmount=next<0?1:Mathf.Clamp01((float)game.coins/game.Skin(next).Price);
        bool ready=next>=0 && game.coins>=game.Skin(next).Price;
        if(ready && !sparkle)
        {
            raysStarted=Time.time-1.7f;
            foreach(RawImage ray in rewardRays)ray.enabled=false;
        }
        progress.color=ready || next<0 ? readyColor : progressColor;
        sparkle=ready;
        if(rayLayer.gameObject.activeSelf!=ready)rayLayer.gameObject.SetActive(ready);
        for(int i=0;i<icons.Length;i++)
        {
            icons[i].SetActive(i==next);
            bool bought=game.owned[i], affordable=game.coins>=game.Skin(i).Price;
            red[i].SetActive(!bought && !affordable);
            gray[i].SetActive(bought && i!=game.equipped);
            yellow[i].SetActive((!bought && affordable)||i==game.equipped);
            prices[i].text=bought?(i==game.equipped?"Equipped":"Free"):"<sprite=0>"+Amount(game.Skin(i).Price);
        }
    }
    void Update()
    {

        if(spinReady.activeSelf)spinnerIcon.localRotation=Quaternion.Euler(0,0,-90*Time.time);
        if(musicHint.gameObject.activeSelf)
            musicHint.anchoredPosition=hintBase+Vector2.right*(15*Mathf.Cos((Time.time-hintStart)*7));
        if(shortage.text!="")
        {
            float left=shortageEnd-Time.time;
            if(left<=0)shortage.text="";
            else
            {
                shortage.alpha=Mathf.Clamp01(left/.3f);
                shortage.rectTransform.anchoredPosition=new Vector2(0,-300*Mathf.Exp(-10*(2.3f-left)));
            }
        }
        Animate(message,until,2);
        if(Time.time>=rewardUntil && pendingRewards.Count>0)Reward(pendingRewards.Dequeue());
        Animate(reward,rewardUntil,2);
        UpdatePickups();
        AnimateRays();

    }
}
