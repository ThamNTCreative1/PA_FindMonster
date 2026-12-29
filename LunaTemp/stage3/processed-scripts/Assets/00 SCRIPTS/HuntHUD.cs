using UnityEngine;
using UnityEngine.UI;
using TMPro;

public class HuntHUD : MonoBehaviour
{
    [SerializeField] public TMP_Text wallet, nextName, nextCost, message, wheelTime, spinTime, speedTime, coinTime, rebirthTotal, rebirthCount;
    [SerializeField] public Image progress, rebirthFill;
    [SerializeField] public Image speedBoostIcon, coinBoostIcon;
    [SerializeField] public GameObject[] icons, red, gray, yellow;
    [SerializeField] public TMP_Text[] prices;
    [SerializeField] public GameObject wheelWindow, rebirthWindow, spinReady, rebirthReady;
    [SerializeField] public Button home, reset, spin, roll, closeSpin, closeReset, rebirth, speedBoost, coinBoost, music, others, mute;
    [SerializeField] public Transform wheel;
    [SerializeField] public GameObject[] offIcons, onIcons;
    GameController game;
    [SerializeField] public TMP_Text reward;
    [SerializeField] public RectTransform rayLayer;
    [SerializeField] public RawImage[] rewardRays;
    float raysStarted;
    [SerializeField] public AudioClip spinSound, spinWin, popupSound, closeSound;
    [SerializeField] public RectTransform spinnerIcon;
    [SerializeField] public RectTransform musicHint;
    [SerializeField] public TMP_Text shortage;
    [SerializeField] public GameObject rebirthNotify;
    [SerializeField] public RectTransform unlockText;
    [SerializeField] public Image unlockShade, unlockIcon, unlockCrystal;
    [SerializeField] public TMP_Text unlockTitle, unlockCaption, unlockBonus;
    [SerializeField] Color readyColor=new Color(.16f,1f,.04f);
    Color progressColor;
    float unlockEnd;
    [SerializeField] public LayoutController layout;
    [SerializeField] public Vector2[] openFrames, closeFrames, pressFrames;
    bool hintSeen;
    float hintStart, shortageEnd;
    Vector2 hintBase;
    float rewardUntil;
    readonly System.Collections.Generic.Queue<string> pendingRewards=new System.Collections.Generic.Queue<string>();
    long payout;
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
    float until, available, spinStart, from, to, nextClock;
    int sector;
    bool spinning;
    int[] rewards={10,15,20,30,50,100};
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
    public void Bind(GameController owner)
    {
        game=owner;
        progressColor=progress.color;
        hintBase=musicHint.anchoredPosition;
        home.onClick.AddListener(()=>{game.GoHome();game.Play(game.home);});
        reset.onClick.AddListener(()=>{game.Play(popupSound);ShowPanel(rebirthWindow);Refresh();});
        closeReset.onClick.AddListener(()=>{game.Play(closeSound);ClosePanel(rebirthWindow);});
        rebirth.onClick.AddListener(()=>{game.Rebirth();game.Play(closeSound);ClosePanel(rebirthWindow);});
        spin.onClick.AddListener(()=>{game.Play(popupSound);ShowPanel(wheelWindow);});
        closeSpin.onClick.AddListener(()=>{game.Play(closeSound);ClosePanel(wheelWindow);});
        roll.onClick.AddListener(Roll);
        speedBoost.onClick.AddListener(()=>Boost(true));
        coinBoost.onClick.AddListener(()=>Boost(false));
        music.onClick.AddListener(()=>{HideMusicHint();game.SetMusic(!game.MusicEnabled);});
        others.onClick.AddListener(()=>{game.muteOthers=!game.muteOthers;Toggle(1,!game.muteOthers);});
        mute.onClick.AddListener(()=>{game.muted=!game.muted;AudioListener.volume=game.muted?0:1;Toggle(2,!game.muted);});
        Toggle(1,!game.muteOthers);Toggle(2,!game.muted);
        RefreshClock();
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
        if(hintSeen || game.MusicEnabled)return;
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
        panel.GetComponent<HuntUIEffect>().Open();
    }
    void ClosePanel(GameObject panel)
    {
        if(panel.activeSelf)panel.GetComponent<HuntUIEffect>().Close();
    }
    void Toggle(int i,bool flag){offIcons[i].SetActive(!flag);onIcons[i].SetActive(flag);}
    public void Boost(bool speed)
    {
        if(speed){if(game.speedUntil>Time.time)return;game.speedUntil=Time.time+120;}
        else {if(game.coinsUntil>Time.time)return;game.coinsUntil=Time.time+120;}
        RefreshClock();
    }
    public void Notice(string text)
    {
        message.color=Color.white;
        Show(message,text);
        until=Time.time+2;
    }
    public void ShowRebirth()
    {
        ClearShortage();
        message.text="";
        unlockTitle.text="REBIRTH "+game.prestige;
        unlockBonus.text="X"+game.Bonus.ToString("0.#",System.Globalization.CultureInfo.InvariantCulture);
        unlockEnd=Time.time+2.3f;
        rebirthNotify.SetActive(true);
        AnimateRebirth();
    }
    void AnimateRebirth()
    {
        float left=unlockEnd-Time.time;
        if(left<=0)
        {
            rebirthNotify.SetActive(false);
            return;
        }
        float fade=Mathf.Clamp01(left/.3f);
        // A black overlay in linear space needs ~78% opacity to halve display brightness.
        unlockShade.color=new Color(0,0,0,.78f*fade);
        unlockIcon.color=new Color(1,1,1,fade);
        unlockCrystal.color=unlockIcon.color;
        unlockTitle.alpha=fade;
        unlockCaption.alpha=fade;
        unlockBonus.alpha=fade;
        unlockText.anchoredPosition=new Vector2(0,-40-60*Mathf.Exp(-10*(2.3f-left)));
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
        rebirthTotal.text="<size=45>REBIRTH</size>\n<size=30>Total Multiplier:"+game.Bonus+"</size>";
        rebirthCount.text=game.coins>=game.Goal ? "READY" : Amount(game.coins)+"/"+Amount(game.Goal);
        rebirthFill.fillAmount=Mathf.Clamp01((float)game.coins/game.Goal);
        rebirth.interactable=game.coins>=game.Goal;
        rebirthReady.SetActive(rebirth.interactable);
    }
    void Roll()
    {
        if(spinning || Time.time<available)return;
        spinning=true;spinStart=Time.time;sector=Random.Range(0,6);
        payout=game.RewardFor(rewards[sector]);game.PlayEvent(spinSound);
        from=wheel.localEulerAngles.z;
        // Three seconds cruising, then brake for two seconds at ~300 degrees/s².
        to=from+2160+Mathf.Repeat(sector*60-from+180,360)-180;
        available=Time.time+305;RefreshClock();
    }
    void UpdateBoost(Image icon,TMP_Text label,float remaining)
    {
        bool active=remaining>0;
        icon.color=new Color(1,1,1,active ? .4f : 1f);
        label.text=active ? "0"+Clock(remaining) : "2 min";
    }
    void RefreshClock()
    {
        bool ready=Time.time>=available;
        spinReady.SetActive(ready);
        spinTime.text=ready?"Ready":Clock(available-Time.time);
        wheelTime.text=ready?"Wheel ready to spin!":spinning?"Good luck!":"Next spin in\n"+spinTime.text;
        roll.interactable=ready && !spinning;
        UpdateBoost(speedBoostIcon,speedTime,game.speedUntil-Time.time);
        UpdateBoost(coinBoostIcon,coinTime,game.coinsUntil-Time.time);
    }
    void Update()
    {
        if(rebirthNotify.activeSelf)AnimateRebirth();
        if(spinReady.activeSelf)spinnerIcon.localRotation=Quaternion.Euler(0,0,-90*Time.time);
        if(Time.time>nextClock){nextClock=Time.time+.25f;RefreshClock();}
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
        if(!spinning)return;
        float f=Mathf.Clamp01((Time.time-spinStart)/5);
        wheel.localRotation=Quaternion.Euler(0,0,Mathf.Lerp(from,to,f<.6f ? f*1.25f : 1-1.5625f*(1-f)*(1-f)));
        if(f>=1)
        {
            spinning=false;game.Credit(payout);game.PlayEvent(spinWin);ClosePanel(wheelWindow);
            Reward("Lucky Wheel  +"+Amount(payout)+" <sprite=0>");RefreshClock();
        }
    }
}
