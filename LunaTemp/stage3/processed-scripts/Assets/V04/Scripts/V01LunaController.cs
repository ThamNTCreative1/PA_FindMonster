using UnityEngine;
using UnityEngine.UI;

public class V01LunaController : MonoBehaviour
{
    [LunaPlaygroundField("Target Coin"),Min(0)] public int TargetCoin=50;
    [LunaPlaygroundField("Start Coin"),Min(0)] public int StartCoin=120;
    [LunaPlaygroundField("Fake Click")] public bool FakeClick=false;
    [LunaPlaygroundField("Limit Coin"),Min(0)] public int LimitCoin=0;
    [LunaPlaygroundField("Limit Time Play")] public bool LimitTimePlay=false;
    [LunaPlaygroundField("Time Play"),Min(0)] public float TimePlay=30;
    [LunaPlaygroundField("Limit Try Again"),Min(0)] public int LimitTryAgain=2;
    [Header("Cards: auto values come from V01Store")]
    [LunaPlaygroundField("Card 1 Sprunki",10,"Card 1")] public V01Sprunki Card1Sprunki=V01Sprunki.Oren;
    [LunaPlaygroundField("Card 1 Coin Buff (0 = auto)",12,"Card 1")] public float Card1Coin=0;
    [LunaPlaygroundField("Card 1 Speed Buff (-1 = auto)",13,"Card 1")] public float Card1Speed=-1;
    [LunaPlaygroundField("Card 1 Price (-1 = auto, 0 = FREE)",14,"Card 1")] public int Card1Price=-1;
    [LunaPlaygroundField("Card 2 Sprunki",20,"Card 2")] public V01Sprunki Card2Sprunki=V01Sprunki.Raddy;
    [LunaPlaygroundField("Card 2 Coin Buff (0 = auto)",22,"Card 2")] public float Card2Coin=0;
    [LunaPlaygroundField("Card 2 Speed Buff (-1 = auto)",23,"Card 2")] public float Card2Speed=-1;
    [LunaPlaygroundField("Card 2 Price (-1 = auto, 0 = FREE)",24,"Card 2")] public int Card2Price=-1;
    [LunaPlaygroundField("Card 3 Sprunki",30,"Card 3")] public V01Sprunki Card3Sprunki=V01Sprunki.FunBot;
    [LunaPlaygroundField("Card 3 Coin Buff (0 = auto)",32,"Card 3")] public float Card3Coin=0;
    [LunaPlaygroundField("Card 3 Speed Buff (-1 = auto)",33,"Card 3")] public float Card3Speed=-1;
    [LunaPlaygroundField("Card 3 Price (-1 = auto, 0 = FREE)",34,"Card 3")] public int Card3Price=-1;
    [LunaPlaygroundField("Card 4 Sprunki",40,"Card 4")] public V01Sprunki Card4Sprunki=V01Sprunki.Vineria;
    [LunaPlaygroundField("Card 4 Coin Buff (0 = auto)",42,"Card 4")] public float Card4Coin=0;
    [LunaPlaygroundField("Card 4 Speed Buff (-1 = auto)",43,"Card 4")] public float Card4Speed=-1;
    [LunaPlaygroundField("Card 4 Price (-1 = auto, 0 = FREE)",44,"Card 4")] public int Card4Price=-1;
    [SerializeField] public V01GameController game;
    [SerializeField] public Button[] CTA;
    [SerializeField] public Button tryAgain;
    [SerializeField] public GameObject endCard;
    long collected;
    int retries;
    float elapsed;
    bool expired, ended;
    void Awake()
    {
        // The end card is an invisible full screen store button above the running game.
        endCard.SetActive(FakeClick);
        foreach(Button button in CTA)
        {
            if(button==tryAgain)button.onClick.AddListener(OnRetry);
            else button.onClick.AddListener(Install);
        }
    }
    void OnRetry()
    {
        if(!game.WaitingForRetry)return;
        if(retries>=LimitTryAgain){Install();return;}
        retries++;
        game.Retry();
    }
    public void CoinCollected()
    {
        collected++;
        if(LimitCoin<=0 || collected!=LimitCoin || endCard.activeSelf)return;
        endCard.SetActive(true);
        Install();
    }
    void Update()
    {
        if(expired)return;
        elapsed+=Time.deltaTime;
        if(elapsed<TimePlay)return;
        expired=true;
        EndGame();
        if(LimitTimePlay)endCard.SetActive(true);
    }
    public void EndGame()
    {
        if(ended)return;
        ended=true;
        Luna.Unity.LifeCycle.GameEnded();
    }
    public V01CardStats CardStats(int card)
    {
        switch(card)
        {
            case 0:return Stats(Card1Sprunki,Card1Coin,Card1Speed,Card1Price);
            case 1:return Stats(Card2Sprunki,Card2Coin,Card2Speed,Card2Price);
            case 2:return Stats(Card3Sprunki,Card3Coin,Card3Speed,Card3Price);
            default:return Stats(Card4Sprunki,Card4Coin,Card4Speed,Card4Price);
        }
    }
    V01CardStats Stats(V01Sprunki sprunki,float coin,float speed,int price)
    {
        V01CardStats s=new V01CardStats();
        s.id=(int)sprunki;
        var skin=game.Skin(s.id);
        s.label=skin.EnLabel;
        s.coin=coin>0 ? coin : skin.Multiplier;
        // The buff is added to the speed of the default Player skin.
        s.speed=speed>=0 ? speed : skin.Speed-game.Skin(-1).Speed;
        s.price=price>=0 ? price : skin.Price;
        return s;
    }
    public void EnterDownloadPad()
    {
        if(!endCard.activeSelf && !game.Dying)Install();
    }
    void Install(){Luna.Unity.Playable.InstallFullGame();}
}
