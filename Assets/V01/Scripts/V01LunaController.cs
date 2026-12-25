using UnityEngine;
using UnityEngine.UI;

public enum V01StartingCharacter
{
    Player = 0,
    SprunkiRed = 1,
    SprunkiOrange = 2,
    SprunkiPink = 3
}

public class V01LunaController : MonoBehaviour
{
    [LunaPlaygroundField("Starting Character")] public V01StartingCharacter StartingCharacter = V01StartingCharacter.Player;
    [LunaPlaygroundField("Limit Coin"),Min(0)] public int LimitCoin=0;
    [LunaPlaygroundField("Limit Time Play")] public bool LimitTimePlay=false;
    [LunaPlaygroundField("Time Play"),Min(0)] public float TimePlay=30;
    [LunaPlaygroundField("Limit Try Again"),Min(0)] public int LimitTryAgain=2;
    [SerializeField] public V01GameController game;
    [SerializeField] public Button[] CTA;
    [SerializeField] public Button tryAgain;
    [SerializeField] public GameObject endCard;
    long collected;
    int retries;
    float elapsed;
    bool expired;
    void Awake()
    {
        endCard.SetActive(false);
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
        Luna.Unity.LifeCycle.GameEnded();
        if(LimitTimePlay)endCard.SetActive(true);
    }
    public void EnterDownloadPad()
    {
        if(!endCard.activeSelf && !game.Dying)Install();
    }
    void Install(){Luna.Unity.Playable.InstallFullGame();}
}
