using UnityEngine;
using TMPro;

public class HuntWorld : MonoBehaviour
{
    [System.Serializable]
    public class Zone
    {
        public Transform[] crystals;
        public int value;
        public Transform monster;
        public float contactRadius;
        public float cameraRadius = 5;
        [System.NonSerialized] public float[] ready;
        [System.NonSerialized] public Vector3 home;
        [System.NonSerialized] public Animator anim;
    }
    [System.Serializable]
    public class Bot
    {
        public Transform body;
        public int zone;
        public Animator animator;
        public AudioSource[] voices;
        public ParticleSystem notes, movement, deathBurst;
        [System.NonSerialized] public float nextPerformance, songEnd, searchAt;
        [System.NonSerialized] public int goal;
        [System.NonSerialized] public HuntVoice voice;
        [System.NonSerialized] public int slot=-1;
        [System.NonSerialized] public float timeout, safety;
        [System.NonSerialized] public Vector3 start;
    }
    [SerializeField] public Zone[] zones;
    [SerializeField] public Bot[] bots;
    [SerializeField] public Transform[] signs, stage;
    [SerializeField] public BoxCollider[] lava;
    [SerializeField] public BoxCollider finish, course, speed, bonus;
    [SerializeField] public Transform checkpoint, wall;
    [SerializeField] public TMP_Text wallText, prize;
    [SerializeField] public AudioSource warning;
    [SerializeField] public AudioSource[] monsterMusic;
    public bool inParkour;
    GameController game;
    float locked, nextSecond;
    HuntVoice[] enemyVoices;
    bool[] reserved;
    bool burn;
    public void Begin(GameController owner)
    {
        game=owner;
        warning.volume=.157f;
        for(int i=0;i<zones.Length;i++)
        {
            Zone z=zones[i];
            z.ready = new float[z.crystals.Length];
            if(z.monster!=null)
            {
                z.home=z.monster.position;
                z.anim=z.monster.GetComponentInChildren<Animator>();
                // The enemy mesh already has its horror appearance. The Horror state has no curves.
                if(z.anim!=null)z.anim.SetBool("Horror",false);
            }
        }
        reserved=new bool[stage.Length];
        foreach(Bot b in bots)
        {
            b.start=b.body.position;
            b.nextPerformance=Time.time+Random.Range(8f,28f);
            b.voice=new HuntVoice(b.voices);
        }
        enemyVoices=new HuntVoice[zones.Length];
        for(int i=1;i<zones.Length;i++)
        {
            var sources=new System.Collections.Generic.List<AudioSource>();
            foreach(AudioSource source in monsterMusic)
                if(source.transform==zones[i].monster)sources.Add(source);
            enemyVoices[i]=new HuntVoice(sources.ToArray());
        }
        wall.gameObject.SetActive(false);
    }
    public void TouchGround(Collider c)
    {
        if(!inParkour)return;
        for(int i=0;i<lava.Length;i++)if(lava[i]==c)burn=true;
    }
    public void FaceSigns()
    {
        Quaternion turn=game.cameraRig.rotation * Quaternion.Euler(0,180,0);
        foreach(Transform t in signs) if(t.name!="Level Info")t.rotation=turn;
    }
    public void Tick()
    {
        Vector3 p=game.player.position;
        Quaternion face=game.cameraRig.rotation;
        
        int area=game.Area;
        for(int i=0;i<zones.Length;i++)
        {
            Zone z=zones[i];
            if(Mathf.Abs(area-i)>1) continue;
            for(int j=0;j<z.crystals.Length;j++)
            {
                Transform c=z.crystals[j];
                if(Time.time<z.ready[j])continue;
                if(!c.gameObject.activeSelf)c.gameObject.SetActive(true);
                Vector3 pos=c.position;
                Vector3 delta=p-pos;
                if(delta.sqrMagnitude>25000)continue;
                c.rotation=face;
                pos.y=-19.73f+.25f*(1-Mathf.Cos(Time.time*6.283f));
                c.position=pos;
                if(!game.Dying && i==area && Mathf.Abs(delta.x)<3.15f && Mathf.Abs(delta.z)<3.15f && delta.y<2.6f && delta.y>-5)
                {
                    Collect(z,j);game.Earn(z.value);
                }
            }
        }
        bool atMic=false;
        for(int i=0;i<stage.Length;i++)
        {
            Vector3 delta=p-stage[i].position;
            reserved[i]=delta.sqrMagnitude<12;
            if(delta.sqrMagnitude<3.24f)atMic=true;
        }
        game.SetStage(atMic);
        for(int i=0;i<bots.Length;i++) Patrol(bots[i],i);
        for(int i=1;i<zones.Length;i++)
        {
            Zone z=zones[i];
            Transform monster=z.monster;
            Vector3 target=z.home;
            Bot victim=null;
            bool playerHere=i==area && !inParkour && !game.Dying;
            float nearest=playerHere?(p-monster.position).sqrMagnitude:float.MaxValue;
            if(playerHere)target=p;
            foreach(Bot b in bots)
            {
                if(b.zone!=i || Time.time<b.safety)continue;
                float ds=(b.body.position-monster.position).sqrMagnitude;
                if(ds<nearest){victim=b;target=b.body.position;nearest=ds;}
            }
            Vector3 previousPosition=monster.position;
            Chase(monster,target,9+i);
            // Player contact is independent of which bot the boss is pursuing.
            Vector3 separation=p-monster.position;
            if(playerHere && Mathf.Abs(separation.y)<8f &&
                separation.x*separation.x+separation.z*separation.z<=z.contactRadius*z.contactRadius)
                game.Caught();
            if(victim!=null && nearest<27)
            {
                GameController.PlayBurst(victim.deathBurst,victim.body.position);
                victim.body.position=victim.start;
                victim.safety=Time.time+4;
                victim.timeout=0;
                victim.movement.Stop(true,ParticleSystemStopBehavior.StopEmittingAndClear);
            }
            if(z.anim!=null)
            {
                bool moved=(monster.position-previousPosition).sqrMagnitude>.000001f;
                z.anim.SetFloat("Speed",moved ? (nearest<float.MaxValue ? 1f : .5f) : 0f);
            }
        }
        for(int i=1;i<enemyVoices.Length;i++)
            enemyVoices[i].TickAtDistance(true,game.muteOthers,game.cameraRig.position,zones[i].monster.position,6,55,.22f);
        Course(p);
    }
    void Collect(Zone z,int j)
    {
        z.ready[j]=Time.time+3;
        z.crystals[j].gameObject.SetActive(false);
    }
    void Chase(Transform t,Vector3 point,float speedValue,float turnSpeed=9)
    {
        Vector3 d=point-t.position;d.y=0;
        if(d.sqrMagnitude<.04f)return;
        Vector3 dir=d.normalized;
        RaycastHit hit;
        if(Physics.Raycast(t.position+Vector3.up,dir,out hit,1.6f,GameController.SolidMask))dir=Vector3.Cross(hit.normal,Vector3.up).normalized;
        if(dir.sqrMagnitude<.1f)return;
        t.rotation=Quaternion.Slerp(t.rotation,Quaternion.LookRotation(dir),Time.deltaTime*turnSpeed);
        t.position+=dir*Mathf.Min(speedValue*Time.deltaTime,d.magnitude);
    }
    void Patrol(Bot b,int index)
    {
        Zone z=zones[b.zone];
        if(b.songEnd>0 && Time.time>=b.songEnd)
        {
            b.nextPerformance=Time.time+Random.Range(8f,28f);
            b.songEnd=0;
        }
        bool perform=b.zone==0 && Time.time>=b.nextPerformance;
        if(!perform)b.slot=-1;
        else
        {
            if(b.slot<0 || reserved[b.slot])
            {
                b.slot=-1;
                for(int i=0;i<stage.Length;i++)
                {
                    int candidate=(index+i)%stage.Length;
                    if(!reserved[candidate]){b.slot=candidate;break;}
                }
            }
            perform=b.slot>=0;
            if(perform)reserved[b.slot]=true;
        }
        if(!perform && Time.time>=b.searchAt)
        {
            b.searchAt=Time.time+1;
            float closest=float.MaxValue;
            int candidate=-1;
            for(int i=0;i<z.crystals.Length;i++)
            {
                if(z.ready[i]>Time.time || (i==b.goal && Time.time>=b.timeout))continue;
                float distance=(z.crystals[i].position-b.body.position).sqrMagnitude;
                if(distance<closest){closest=distance;candidate=i;}
            }
            if(candidate>=0 && (candidate!=b.goal || b.timeout<=Time.time))
            {
                b.goal=candidate;
                b.timeout=Time.time+6;
            }
        }
        Vector3 target=perform?stage[b.slot].position:z.crystals[b.goal].position;
        Vector3 d=target-b.body.position;d.y=0;
        bool moving=d.sqrMagnitude>1;
        if(moving)Chase(b.body,target,15,20);
        else if(!perform)
        {
            if(z.ready[b.goal]<=Time.time){Collect(z,b.goal);b.timeout=0;}
        }
        else b.body.rotation=Quaternion.Euler(0,180,0);
        bool onStage=perform && d.sqrMagnitude<=1;
        if(onStage && b.songEnd==0)b.songEnd=Time.time+180;
        if(moving && !b.movement.isPlaying)b.movement.Play();
        if(!moving && b.movement.isPlaying)b.movement.Stop();
        if(b.animator!=null)
        {
            b.animator.SetFloat("Speed",moving?1:0);
            b.animator.SetFloat("Song",onStage?1:0);
        }
        if(onStage && !b.notes.isPlaying)b.notes.Play();
        if(!onStage && b.notes.isPlaying)b.notes.Stop();
        b.voice.TickAtDistance(onStage,game.muteOthers,game.cameraRig.position,b.body.position,4,40,.19f);
    }
    void Course([Bridge.Ref] Vector3 p)
    {
        if(Time.time>=nextSecond)
        {
            nextSecond=Time.time+1;
            wall.gameObject.SetActive(locked>Time.time);
            wallText.text=HuntHUD.Clock(locked-Time.time);
            prize.text="3000";
        }
        bool inside=course.bounds.Contains(p);
        inParkour=inside || (inParkour && p.z<20);
        if(inParkour)
        {
            foreach(BoxCollider c in lava)
            {
                if(!c.gameObject.activeInHierarchy)continue;
                Bounds bounds=c.bounds; bounds.Expand(new Vector3(.4f,.2f,.4f));
                if(bounds.Contains(p))burn=true;
            }
            if(burn || p.y< -30)
            {
                burn=false;game.Respawn(checkpoint.position);game.Play(game.fail);return;
            }
            Bounds goal=finish.bounds;goal.Expand(2);
            if(goal.Contains(p) && Time.time>=locked)
            {
                locked=Time.time+240;long prizeAmount=game.RewardFor(3000);game.Credit(prizeAmount);game.ReturnHome();game.PlayEvent(game.win);
                game.hud.Reward("Parkour  +"+HuntHUD.Amount(prizeAmount));
            }
        }
        else if(p.y< -32)game.RecoverFromFall();
    }
}
