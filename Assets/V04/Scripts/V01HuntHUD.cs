using UnityEngine;
using UnityEngine.UI;
using TMPro;

public class V01HuntHUD : MonoBehaviour
{
    [SerializeField] public TMP_Text wallet, message, spinTime;
    [SerializeField] public Image progress;
    [SerializeField] public GameObject[] icons, red, gray, yellow;
    [SerializeField] public TMP_Text[] prices;
    [SerializeField] public GameObject wheelWindow, spinReady;
    [SerializeField] public Button home, reset, spin, closeSpin, music, others, mute;
    [SerializeField] public GameObject[] offIcons, onIcons;
    V01GameController game;
    TMP_Text[] multipliers, speeds;
    const float CountTime=.45f;
    long countFrom;
    float countStart=-1;
    [SerializeField] public TMP_Text reward;
    [SerializeField] public AudioClip popupSound, closeSound;
    [SerializeField] public RectTransform spinnerIcon;
    [SerializeField] public RectTransform musicHint;
    [SerializeField] public TMP_Text shortage;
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
    float until;
    [SerializeField] public GameObject lossPanel, winPanel;
    [SerializeField] public V01CardPopup cardPopup;
    [SerializeField] public V01QuestIntro quest;
    [SerializeField] public V01Confetti confetti;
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
    public void ShowCards()
    {
        cardPopup.Bind(game);
        ShowPanel(cardPopup.gameObject);
    }
    public void ShowQuest()
    {
        ShowSideButtons(false);
        game.Play(popupSound);
        quest.Open(game);
    }
    public void HideQuest(){ShowSideButtons(true);}
    // These sit next to the coin counter and would show inside the spotlight.
    void ShowSideButtons(bool visible)
    {
        home.gameObject.SetActive(visible);
        reset.gameObject.SetActive(visible);
        spin.gameObject.SetActive(visible);
    }
    public void ShowWin()
    {
        wheelWindow.SetActive(false);
        HideMusicHint();
        ShowPanel(winPanel);
    }
    public void HideLoss(){lossPanel.SetActive(false);}
    public void UpdateHints()
    {
        bool show=!game.Dying && !game.Locked && !wheelWindow.activeSelf;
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
        // Each pad sign keeps its Multiplier and Speed labels next to the price.
        multipliers=new TMP_Text[prices.Length];
        speeds=new TMP_Text[prices.Length];
        for(int i=0;i<prices.Length;i++)
        {
            Transform sign=prices[i].transform.parent;
            multipliers[i]=sign.Find("Multiplier").GetComponent<TMP_Text>();
            speeds[i]=sign.Find("Speed").GetComponent<TMP_Text>();
        }
        // Skins cannot be bought, so the next skin widget stays hidden.
        progress.transform.parent.gameObject.SetActive(false);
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
    public void ShowLocked()
    {
        if(shortage.text=="" && !game.muted)game.world.warning.Play();
        shortageEnd=Time.time+2.3f;
        Show(shortage,"LOCKED");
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
    void ShowWallet(long value)
    {
        long target=game.luna.TargetCoin;
        wallet.text=target>0 && game.QuestShown ? Amount(value)+"/"+Amount(target) : Amount(value);
    }
    // Roll the wallet from its old value down to the current one after a purchase.
    public void CountDown(long from)
    {
        if(from<=game.coins)return;
        countFrom=from;
        countStart=Time.time;
        ShowWallet(from);
    }
    void UpdateWallet()
    {
        if(countStart<0)return;
        float t=Mathf.Clamp01((Time.time-countStart)/CountTime);
        ShowWallet(game.coins+(long)((countFrom-game.coins)*(1-t)));
        if(t>=1)countStart=-1;
    }
    public void Refresh()
    {
        countStart=-1;
        ShowWallet(game.coins);
        for(int i=0;i<prices.Length;i++)
        {
            bool bought=game.owned[i];
            red[i].SetActive(!bought);
            gray[i].SetActive(bought && i!=game.equipped);
            yellow[i].SetActive(i==game.equipped);
            // Paid skins hide their stats until they are unlocked.
            prices[i].text=bought?(i==game.equipped?"Equipped":"Free"):"<sprite=0>LOCK";
            multipliers[i].text=bought?"X"+game.MultiplierOf(i).ToString("0.##"):"X???";
            speeds[i].text=bought?game.SpeedOf(i).ToString("0.##")+" speed":"??? speed";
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
        UpdateWallet();

    }
}
