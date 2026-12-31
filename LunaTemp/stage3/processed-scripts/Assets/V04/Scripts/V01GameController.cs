using UnityEngine;
using MCGH.Imported;

// The order matches the tutorial captions serialized on V01HuntHUD.
public enum V01Tutorial { RotateCamera, Move, Skin, Collect, Complete }

public class V01GameController : MonoBehaviour
{
    [SerializeField] public Transform player, cameraRig, human, follow;
    [SerializeField] public GameObject nickname;
    [SerializeField] TMPro.TMP_Text playerName;
    [SerializeField] BoxCollider shopWall;
    [SerializeField] BoxCollider westWall, eastWall, northWall, zoneWall;
    // Layer 8 contains the steep perimeter cliffs, never walkable terrain.
    const int GroundMask = 1;
    public const int SolidMask = GroundMask | (1 << 8);
    const float Radius = .62f;
    // Main floor level. The start point may stand on top of a prop.
    [SerializeField] float groundHeight=-21.13f;
    Bounds shopEdge, zoneEdge, parkourEdge;
    float west, east, north;
    Vector3 safePosition;
    [SerializeField] public V01GameplayPointer stick;
    [SerializeField] public V01HuntHUD hud;
    [SerializeField] public V01HuntWorld world;
    [SerializeField] public SprunkiStoreConfigs store;
    [SerializeField] public Transform[] pads, gates;
    [SerializeField] public int[] costs;
    [SerializeField] public string[] zones;
    [SerializeField] public AudioSource sound, steps;
    [SerializeField] AudioSource pickupSource, jumpSource, eventSource;
    [SerializeField] public AudioClip pickup, morph, jump, home, open, death, rebirth, win, fail;
    [SerializeField] public ParticleSystem dust, song, poof, morphDust, checkpointSmoke;
    [SerializeField] public LineRenderer guide;
    [SerializeField] Transform[] deathPoints;
    [SerializeField] Camera worldCamera;
    [SerializeField] Camera deathDisplayCamera;
    [SerializeField] UnityEngine.UI.RawImage deathView;
    RenderTexture deathFrame;
    float deathStart, fallDelay;
    float respawnZoomStart = -1f;
    [SerializeField] Transform leftArm, rightArm, leftForearm, rightForearm;
    Quaternion leftRest, rightRest, leftElbowRest, rightElbowRest;
    bool posingArms, caughtAirborne;
    float deathDrop;
    Vector3 standingPosition;
    Quaternion upright;
    public bool Dying { get; private set; }
    public long coins { get; private set; }
    public int prestige { get; private set; }
    public int unlocked { get; private set; }
    public int equipped { get; private set; }
    public bool[] owned = new bool[21];
    public bool singing, muteOthers, muted;
    public long Goal { get { return 100L << Mathf.Min(24, prestige); } }
    public float Bonus { get { return 1 + .5f * prestige; } }
    public SprunkiStoreConfig Skin(int id) { return store.Sprunki[id + 1]; }
    public int Area { get { int a=0; while(a<unlocked && player.position.x>gates[a].position.x) a++; return a; } }
    Vector3 start, velocity;
    float yaw, pitch, vertical, groundTime, jumpTime, distance, safety;
    float homeYaw, homePitch, homeDistance;
    Quaternion homePlayerRotation;
    int lastPad = -1;
    Animator animator;
    GameObject model;
    V01HuntVoice voice;
    bool manualSong, atMic;
    bool grounded;
    float cameraLength;

    [SerializeField] public V01LunaController luna;
    [SerializeField] public BoxCollider downloadPad;
    [SerializeField] public BoxCollider parkourDownloadPad;
    bool insideDownloadPad;
    public bool WaitingForRetry { get; private set; }
    public V01Tutorial TutorialStep { get; private set; }
    public bool CanCollectCoins
    {
        get { return !Dying && !Locked && (cardChosen || TutorialStep==V01Tutorial.Collect || TutorialStep==V01Tutorial.Complete); }
    }
    // The world keeps running while the player is locked by a popup or a morph.
    public bool Choosing { get; private set; }
    public bool Won { get; private set; }
    // The coin target stays hidden until the quest intro.
    public bool QuestShown { get; private set; }
    bool questOpen;
    public bool Locked { get { return Choosing || Won || questOpen || morphStart>=0; } }
    const float MorphOut=.35f, MorphIn=.5f, WinDelay=.6f;
    V01CardStats card;
    bool cardChosen, morphSwapped;
    float morphStart=-1, winAt=-1;
    Vector3 morphScale;
    Quaternion morphRotation;
    Vector2 tutorialOrbit;
    const float TutorialOrbitDegrees = 8f;
    const int OrenPad = 1;
    public Transform guideTarget { get; private set; }
    void Start()
    {
        start = player.position;
        homePlayerRotation = player.rotation;
        // Capture the scene camera in world space before orbit or collision changes it.
        Vector3 view = cameraRig.forward;
        homeYaw = Mathf.Atan2(view.x,view.z)*Mathf.Rad2Deg;
        homePitch = Mathf.Clamp(Mathf.Asin(Mathf.Clamp(-view.y,-1f,1f))*Mathf.Rad2Deg,-35f,78f);
        homeDistance = Mathf.Clamp(Vector3.Distance(cameraRig.position,follow.position),2f,15f);
        shopEdge = shopWall.bounds;
        zoneEdge = zoneWall.bounds;
        parkourEdge = world.wall.GetComponent<BoxCollider>().bounds;
        west = westWall.bounds.max.x + Radius;
        east = eastWall.bounds.min.x - Radius;
        north = northWall.bounds.min.z - Radius;
        playerName.text = "Player" + Random.Range(1000, 10000);
        // Free skins start unlocked. ChooseCard unlocks the picked one.
        for(int i=0;i<owned.Length;i++)owned[i]=Skin(i).Price<=0;
        unlocked=1;
        coins=luna.StartCoin;
        jumpTime = -2;
        sound.volume=pickupSource.volume=jumpSource.volume=eventSource.volume=1f;
        hud.Bind(this);
        world.Begin(this);
        Equip(-1);
        ReturnHome();
        hud.Refresh();
        UpdateCamera();
        Choosing=true;
        hud.ShowCards();
    }
    public float SpeedOf(int id)
    {
        return cardChosen && id==card.id ? Skin(-1).Speed+card.speed : Skin(id).Speed;
    }
    public float MultiplierOf(int id)
    {
        return cardChosen && id==card.id ? card.coin : Skin(id).Multiplier;
    }
    public void Pay(int price)
    {
        long before=coins;
        coins=System.Math.Max(0L,coins-price);
        hud.Refresh();
        hud.CountDown(before);
    }
    public void ChooseCard([Bridge.Ref] V01CardStats stats)
    {
        if(!Choosing)return;
        Choosing=false;
        card=stats;
        cardChosen=true;
        owned[card.id]=true;
        morphSwapped=false;
        morphStart=Time.time;
        morphScale=model.transform.localScale;
        morphRotation=model.transform.localRotation;
        Play(morph);
    }
    // Spin the old body away, swap it inside the smoke, then pop the new one in.
    void TickMorph()
    {
        if(morphStart<0)return;
        float age=Time.time-morphStart;
        if(!morphSwapped)
        {
            float t=Mathf.Clamp01(age/MorphOut);
            model.transform.localScale=morphScale*Mathf.Max(.05f,1-t*t);
            model.transform.localRotation=morphRotation*Quaternion.Euler(0,540*t*t,0);
            if(t<1)return;
            model.transform.localScale=morphScale;
            model.transform.localRotation=morphRotation;
            Equip(card.id);
            morphSwapped=true;
            morphScale=model.transform.localScale;
            morphRotation=model.transform.localRotation;
            PlayBurst(poof,player.position);
            PlayBurstAtFeet();
            hud.OnMorph();
            hud.Refresh();
        }
        float grow=Mathf.Clamp01((age-MorphOut)/MorphIn);
        float back=grow-1;
        float size=1+2.7f*back*back*back+1.7f*back*back;
        model.transform.localScale=morphScale*Mathf.Max(.05f,size);
        model.transform.localRotation=morphRotation*Quaternion.Euler(0,-360*(1-grow)*(1-grow),0);
        if(grow<1)return;
        model.transform.localScale=morphScale;
        model.transform.localRotation=morphRotation;
        morphStart=-1;
        QuestShown=true;
        questOpen=luna.TargetCoin>0;
        hud.Refresh();
        if(questOpen)hud.ShowQuest();
    }
    public void StartQuest()
    {
        questOpen=false;
        hud.HideQuest();
    }
    void CheckWin()
    {
        if(Won || luna.TargetCoin<=0 || coins<luna.TargetCoin)return;
        Won=true;
        winAt=Time.time+WinDelay;
        velocity=Vector3.zero;
        // The win clip is recorded much quieter than the other events.
        PlayOn(eventSource,win,.9f);
        hud.confetti.Fire();
    }
    void TickWin()
    {
        if(winAt<0 || Time.time<winAt)return;
        winAt=-1;
        hud.ShowWin();
        hud.confetti.Fire();
        luna.EndGame();
    }

    // Luna shares a gain node among overlapping one-shots on each AudioSource.
    // Keep each source at one fixed gain, including during simultaneous pickups.
    void PlayOn(AudioSource source, AudioClip clip, float gain)
    {
        if (!muted && clip != null) source.PlayOneShot(clip, gain);
    }
    public void Play(AudioClip clip) { PlayOn(sound,clip,.095f); }
    public void PlayEvent(AudioClip clip) { PlayOn(eventSource,clip,.3f); }
    public void ReturnHome()
    {
        EndDeath();
        MoveHome();
    }
    void MoveHome()
    {
        ResetRespawnZoom();
        SetStage(false);
        safePosition = start;
        player.position = start;
        yaw = homeYaw;
        pitch = homePitch;
        distance = cameraLength = homeDistance;
        player.rotation = homePlayerRotation;
        velocity = Vector3.zero; vertical = 0; safety = Time.time + 2;
        world.inParkour = false;
        lastPad = -1;
    }
    public static void PlayBurst(ParticleSystem burst,[Bridge.Ref] Vector3 position)
    {
        burst.Stop(true,ParticleSystemStopBehavior.StopEmittingAndClear);
        burst.transform.position=position+Vector3.up*2.13f;
        burst.Play(true);
    }
    public void Respawn([Bridge.Ref] Vector3 position)
    {
        player.position = position;
        vertical = 0; velocity = Vector3.zero;
        safety = Time.time + 2;
        PlayBurst(checkpointSmoke,position);
    }
    public void RecoverFromFall()
    {
        if(Dying || Time.time<safety)return;
        PlayEvent(death);
        ReturnHome();
        PlayBurst(poof,player.position);
        hud.Notice("Back to safety!");
    }
    public void Caught()
    {
        if (Dying || Locked || Time.time < safety) return;
        ResetRespawnZoom();
        Dying=true;
        deathStart=Time.time;
        upright=model.transform.localRotation;
        standingPosition=model.transform.localPosition;
        // Original Movement -> Death transition exits at 0.79094 of the cycle.
        float phase=animator!=null ? animator.GetCurrentAnimatorStateInfo(0).normalizedTime : 0;
        caughtAirborne=!grounded;
        bool running=velocity.sqrMagnitude>1;
        float cycle=running ? .566667f : 2f;
        float latestFall=equipped<0 ? 1f : .68f;
        fallDelay=Mathf.Min(latestFall,Mathf.Repeat(.79094076f-phase,1f)*cycle);
        // Running stops before the human starts to sink (about 0.8 s in the capture).
        if(equipped<0 && running)fallDelay=.81f;
        velocity=Vector3.zero;
        jumpTime=-2;
        dust.Stop();
        if(animator!=null)
        {
            animator.SetFloat("Speed",0);
            animator.SetBool("Jump",caughtAirborne);
        }
        PlayEvent(death);
        ShowDeath(0);
    }
    void ShowDeath(float elapsed)
    {
        if(deathFrame==null || deathFrame.width!=Screen.width || deathFrame.height!=Screen.height)
        {
            ReleaseDeathFrame();
            deathFrame=new RenderTexture(Screen.width,Screen.height,24);
            deathFrame.Create();
            // Keep Display 1 active while the world feeds the grayscale HUD layer.
            deathDisplayCamera.gameObject.SetActive(true);
            worldCamera.targetTexture=deathFrame;
            deathView.texture=deathFrame;
            deathView.gameObject.SetActive(true);
        }
        deathView.material.SetFloat("_Amount",Mathf.Clamp01(elapsed));
        float age=elapsed-fallDelay;
        if(equipped<0)
        {
            // A mid-jump catch lands upright and stays there until respawn.
            if(caughtAirborne)return;
            deathDrop=Mathf.SmoothStep(0,1,Mathf.Clamp01(age/.3f));
            model.transform.localPosition=standingPosition+Vector3.down*(1.82f*deathDrop);
        }
        else
        {
            float t=Mathf.SmoothStep(0,1,Mathf.Clamp01(age/.4166667f));
            model.transform.localRotation=upright*Quaternion.Euler(73.823f*t,-42.531f*t,-49.422f*t);
        }
    }
    // Pose after Animator evaluation. Always start from the captured rotations.
    void PoseDeathArms()
    {
        if(!posingArms)
        {
            if(leftArm==null || rightArm==null || leftForearm==null || rightForearm==null)return;
            leftRest=leftArm.localRotation;
            rightRest=rightArm.localRotation;
            leftElbowRest=leftForearm.localRotation;
            rightElbowRest=rightForearm.localRotation;
            posingArms=true;
        }
        Vector3 axis=human.forward;
        leftArm.localRotation=leftRest;
        rightArm.localRotation=rightRest;
        leftArm.rotation=Quaternion.AngleAxis(-49f*deathDrop,axis)*leftArm.rotation;
        rightArm.rotation=Quaternion.AngleAxis(49f*deathDrop,axis)*rightArm.rotation;
        leftForearm.localRotation=leftElbowRest;
        rightForearm.localRotation=rightElbowRest;
        leftForearm.rotation=Quaternion.AngleAxis(78f*deathDrop,human.up)*leftForearm.rotation;
        rightForearm.rotation=Quaternion.AngleAxis(-78f*deathDrop,human.up)*rightForearm.rotation;
    }
    void ReleaseDeathFrame()
    {
        if(deathFrame==null)return;
        worldCamera.targetTexture=null;
        deathDisplayCamera.gameObject.SetActive(false);
        worldCamera.ResetAspect();
        deathView.texture=null;
        deathView.gameObject.SetActive(false);
        deathFrame.Release();
        Destroy(deathFrame);
        deathFrame=null;
    }
    void EndDeath()
    {
        if(!Dying)return;
        Dying=false;
        if(caughtAirborne && animator!=null)animator.SetBool("Jump",false);
        caughtAirborne=false;
        vertical=0;
        deathDrop=0;
        if(posingArms)
        {
            leftArm.localRotation=leftRest;
            rightArm.localRotation=rightRest;
            leftForearm.localRotation=leftElbowRest;
            rightForearm.localRotation=rightElbowRest;
            posingArms=false;
        }
        model.transform.localRotation=upright;
        model.transform.localPosition=standingPosition;
        ReleaseDeathFrame();
    }
    void ResetRespawnZoom()
    {
        respawnZoomStart=-1;
    }
    void OnDisable(){EndDeath();ResetRespawnZoom();}
    void TickDeath()
    {
        float elapsed=Time.time-deathStart;
        if(!grounded)
        {
            // Keep gravity and floor contact, without movement, gates or pad triggers.
            float dt=Mathf.Min(.1f,Time.deltaTime);
            int stepsCount=Mathf.Max(1,Mathf.CeilToInt(dt/.016f));
            Vector3 pos=player.position;
            for(int i=0;i<stepsCount && !grounded;i++)
                pos=IntegrateVertical(pos,dt/stepsCount);
            player.position=pos;
            if(grounded && animator!=null)animator.SetBool("Jump",false);
        }
        if(elapsed<1.5f){ShowDeath(elapsed);return;}
        ShowDeath(1.5f);
        WaitingForRetry=true;
        hud.ShowLoss();
    }
    public void Retry()
    {
        if(!WaitingForRetry)return;
        WaitingForRetry=false;
        hud.HideLoss();
        EndDeath();
        if(equipped>=0)
        {
            SetMusic(false);
            hud.HideMusicHint();
            hud.Refresh();
        }
        safePosition=deathPoints[Random.Range(0,deathPoints.Length)].position;
        player.position=safePosition;
        grounded=true;
        lastPad=-1;
        safety=Time.time+2;
        respawnZoomStart=Time.time;
        PlayBurst(poof,player.position);
    }
    public void Jump() { if(!Dying && !Locked)jumpTime = Time.time; }
    public void Orbit([Bridge.Ref] Vector2 delta)
    {
        float scale = 75f / Mathf.Max(400, Screen.height);
        float oldPitch = pitch;
        yaw += delta.x * scale;
        pitch = Mathf.Clamp(pitch - delta.y * scale, -35, 78);
        if(TutorialStep==V01Tutorial.RotateCamera && !Dying && hud.tutorialCaption.gameObject.activeInHierarchy)
        {
            tutorialOrbit += new Vector2(delta.x * scale, pitch - oldPitch);
            if(tutorialOrbit.sqrMagnitude >= TutorialOrbitDegrees * TutorialOrbitDegrees)
                TutorialStep=V01Tutorial.Move;
        }
    }

    void Move(float dt)
    {
        Vector2 input = stick.Move;
        if(TutorialStep==V01Tutorial.Move && stick.HasMoved)TutorialStep=cardChosen ? V01Tutorial.Collect : V01Tutorial.Skin;
        if (Input.GetKey(KeyCode.W) || Input.GetKey(KeyCode.UpArrow)) input.y++;
        if (Input.GetKey(KeyCode.S) || Input.GetKey(KeyCode.DownArrow)) input.y--;
        if (Input.GetKey(KeyCode.A) || Input.GetKey(KeyCode.LeftArrow)) input.x--;
        if (Input.GetKey(KeyCode.D) || Input.GetKey(KeyCode.RightArrow)) input.x++;
        if (Input.GetKeyDown(KeyCode.Space)) Jump();
        distance = Mathf.Clamp(distance - Input.GetAxis("Mouse ScrollWheel") * 5, 2, 15);
        if (Locked) input = Vector2.zero;
        input = Vector2.ClampMagnitude(input,1);
        Vector3 direction = Quaternion.Euler(0,yaw,0) * new Vector3(input.x,0,input.y);
        float speed = world.inParkour ? 15 : SpeedOf(equipped);
        velocity = Vector3.Lerp(velocity, direction * speed, 1-Mathf.Exp(-15*dt));
        if (input.sqrMagnitude > .01f)
        {
            player.rotation = Quaternion.Slerp(player.rotation,Quaternion.LookRotation(direction),1-Mathf.Exp(-12*dt));

        }
        if (Time.time-jumpTime < .15f && (grounded || Time.time-groundTime < .12f))
        {
            vertical = 20; jumpTime = -2; groundTime = -2; grounded = false; PlayOn(jumpSource,jump,.6f);
        }
        int stepsCount = Mathf.Max(1,Mathf.CeilToInt(Mathf.Max(velocity.magnitude,Mathf.Abs(vertical))*dt/.45f));
        for(int i=0;i<stepsCount;i++) Integrate(dt/stepsCount);
        bool running = velocity.sqrMagnitude > 1 && grounded;
        if (running && !dust.isPlaying) dust.Play();
        if (!running && dust.isPlaying) dust.Stop();
        if (animator != null)
        {
            animator.SetFloat("Speed",Mathf.Clamp01(velocity.magnitude/speed));
            animator.SetBool("Jump",!grounded);
            animator.SetFloat("Song",singing ? 1 : 0);
        }
    }
    Vector3 BlockingNormal(Vector3 pos, Vector3 delta)
    {
        float length = delta.magnitude;
        if (length < .0001f) return Vector3.zero;
        Vector3 dir = delta / length;
        Vector3 side = new Vector3(dir.z,0,-dir.x) * .44f;
        Vector3 feet = pos + Vector3.up * .85f;
        for (int i=0; i<4; i++)
        {
            Vector3 origin = i==0 ? feet : i==1 ? pos+Vector3.up*1.85f :
                i==2 ? feet+side : feet-side;
            RaycastHit hit;
            if (!Physics.Raycast(origin,dir,out hit,length+(i<2 ? Radius : .43f),SolidMask)) continue;
            Vector3 n = hit.normal;
            n.y=0;
            if (n.sqrMagnitude>.1f && Vector3.Dot(n,dir)<-.001f) return n.normalized;
        }
        return Vector3.zero;
    }

    // Resolve the entry face, including the short ends by the parkour entrance.
    Vector3 KeepOutside(Vector3 from, Vector3 to, [Bridge.Ref] Bounds edge)
    {
        float left=edge.min.x-Radius, right=edge.max.x+Radius;
        float front=edge.max.z+Radius, back=edge.min.z-Radius;
        if (to.x<=left || to.x>=right || to.z>=front || to.z<=back) return to;
        // Transform roundoff can put a sliding player just inside the edge.
        // Push out locally instead of returning to a distant takeoff point.
        float nearest = Mathf.Min(Mathf.Min(front-from.z,from.z-back),
                                  Mathf.Min(from.x-left,right-from.x));
        if (front-from.z<=nearest+.001f) to.z=front+.002f;
        else if (from.x-left<=nearest+.001f) to.x=left-.002f;
        else if (right-from.x<=nearest+.001f) to.x=right+.002f;
        else to.z=back-.002f;
        return to;
    }

    void Integrate(float dt)
    {
        Vector3 pos = player.position;
        Vector3 delta = velocity * dt;
        Vector3 normal = BlockingNormal(pos,delta);
        if (normal.sqrMagnitude>.1f)
        {
            delta = Vector3.ProjectOnPlane(delta,normal);
            if (BlockingNormal(pos,delta).sqrMagnitude>.1f) delta = Vector3.zero;
        }
        Vector3 from = pos;
        pos = KeepOutside(from,from+delta,shopEdge);
        pos = KeepOutside(from,pos,zoneEdge);
        pos = KeepOutside(from,pos,parkourEdge);
        pos.x = Mathf.Clamp(pos.x,west,east);
        // Close the route behind the left end of the Parkour wall.
        pos.z = Mathf.Clamp(pos.z,shopEdge.max.z+Radius,north);
        // The second gate is a permanent boundary, including while jumping.
        pos.x=Mathf.Min(pos.x,gates[1].position.x-3.85f);
        pos=IntegrateVertical(pos,dt);
        if (!world.inParkour && pos.z>20 && pos.y<groundHeight-1f)
        {
            pos=safePosition;
            vertical=0;
            velocity=Vector3.zero;
        }
        player.position=pos;
        // Check each movement substep so fast skins cannot skip the pad.
        bool onDownload=downloadPad.bounds.Contains(pos) || parkourDownloadPad.bounds.Contains(pos);
        if(onDownload && !insideDownloadPad)
        {
            insideDownloadPad=true;
            luna.EnterDownloadPad();
        }
        else if(!onDownload)insideDownloadPad=false;
        CheckPad();
    }
    Vector3 IntegrateVertical(Vector3 pos,float dt)
    {
        RaycastHit hit;
        vertical = Mathf.Max(-80,vertical-45*dt);
        float dy = vertical*dt;
        if (vertical <= 0 && Physics.Raycast(pos+Vector3.up*.75f,Vector3.down,out hit,.79f-dy,GroundMask) && hit.normal.y>.45f)
        {
            pos.y=hit.point.y; vertical=0; grounded=true; groundTime=Time.time;
            if(!Dying)
            {
                world.TouchGround(hit.collider);
                if (!world.inParkour && pos.z>20 && pos.y>=groundHeight-.2f) safePosition=pos;
            }
        }
        else {pos.y+=dy; grounded=false;}
        return pos;
    }
    void UpdateCamera()
    {
        float zoomDistance=distance;
        if(respawnZoomStart>=0)
        {
            float age=Time.time-respawnZoomStart;
            if(age>=1.4f)ResetRespawnZoom();
            else
            {
                float approach=age<1f ? age : Mathf.Exp(-12f*(age-1f));
                zoomDistance=distance*(1f-.415f*approach);
            }
        }
        Quaternion rot = Quaternion.Euler(pitch,yaw,0);
        Vector3 pivot=follow.position;
        RaycastHit hit;
        Vector3 back=rot*Vector3.back;
        float length=distance;
        // Check both sides of the near plane when orbiting by a wall.
        Vector3 side = rot * Vector3.right * .32f;
        for (int i = -1; i <= 1; i++)
            if (Physics.Raycast(pivot + side * i, back, out hit, distance, SolidMask))
                length = Mathf.Min(length, Mathf.Max(.45f, hit.distance - .4f));
        // Bosses can pass through the view. Only solid terrain shortens the boom.
        cameraLength=Mathf.Min(length,Mathf.MoveTowards(cameraLength,length,Time.deltaTime*15));
        if (nickname.activeSelf != (cameraLength > 9f)) nickname.SetActive(cameraLength > 9f);
        cameraRig.position=pivot+back*Mathf.Min(cameraLength,zoomDistance); cameraRig.rotation=rot;
    }
    void LateUpdate()
    {
        if(Dying && deathDrop>0)PoseDeathArms();
        TickMorph();
        UpdateCamera();
        world.FaceSigns();
        hud.UpdateHints();
    }
    void Update()
    {
        if(Dying){if(!WaitingForRetry)TickDeath();}
        else Move(Mathf.Min(.1f,Time.deltaTime));
        world.Tick();
        if(!Dying)CheckPad();
        TickWin();
        UpdateGuide();
        voice.Tick(singing,false);
    }
    void CheckPad()
    {
        int near = -1;
        for (int i=0;i<pads.Length;i++)
        {
            Vector3 d = player.position-pads[i].position;
            if (Mathf.Abs(d.x)<1.92f && Mathf.Abs(d.z)<1.97f && Mathf.Abs(d.y)<1.6f) {near=i;break;}
        }
        if (near>=0 && near!=lastPad) UsePad(near);
        lastPad=near;
    }
    void UpdateGuide()
    {
        guideTarget=null;
        if(!Dying && !Locked && !world.inParkour)
        {
            if(TutorialStep==V01Tutorial.Skin)guideTarget=pads[OrenPad];
            else if(TutorialStep==V01Tutorial.Collect)
            {
                float nearest=float.MaxValue;
                foreach(Transform coin in world.zones[Area].crystals)
                {
                    if(!coin.gameObject.activeInHierarchy)continue;
                    float distanceSquared=(coin.position-player.position).sqrMagnitude;
                    if(distanceSquared>=nearest)continue;
                    nearest=distanceSquared;
                    guideTarget=coin;
                }
            }
        }
        guide.enabled=guideTarget!=null;
        if(!guide.enabled)return;
        Vector3 end=guideTarget.position;
        end.y=player.position.y+.55f;
        Vector3 origin=player.position+Vector3.up*.52f;
        // Luna culls the renderer by its transform even with world-space endpoints.
        guide.transform.position=origin;
        guide.SetPosition(0,origin);
        guide.SetPosition(1,end);
    }
    public long RewardFor(int value)
    {
        return (long)Mathf.Max(1,Mathf.Round(value*MultiplierOf(equipped)*Bonus));
    }
    public void Credit(long add)
    {
        coins += add;
        hud.Refresh();
        CheckWin();
    }
    public void Earn(int value)
    {
        long add=RewardFor(value);
        // Collecting early also finishes the camera and move hints.
        if(TutorialStep!=V01Tutorial.Complete)
        {
            TutorialStep=V01Tutorial.Complete;
            hud.ShowMusicHint();
        }
        luna.CoinCollected();
        Credit(add); PlayOn(pickupSource,pickup,.084f); hud.Gain(add);
    }
    public void UsePad(int id)
    {
        if(!owned[id])
        {
            // Paid skins only unlock from the cards, coins are never spent.
            hud.ShowLocked();
            return;
        }
        if(id!=equipped)
        {
            Equip(id);
            if(TutorialStep!=V01Tutorial.Complete)TutorialStep=V01Tutorial.Collect;
            Play(morph);
            PlayBurstAtFeet();
            hud.OnMorph();
        }
        hud.Refresh();
    }
    void PlayBurstAtFeet()
    {
        if(morphDust.isPlaying)morphDust.Stop(true,ParticleSystemStopBehavior.StopEmittingAndClear);
        morphDust.Play(true);
    }
    void Equip(int id)
    {
        if(voice!=null)voice.Tick(false,false);
        if(model!=null && model!=human.gameObject) Destroy(model);
        equipped=id;
        human.gameObject.SetActive(id<0);
        model=human.gameObject;
        if(id>=0)
        {
            model=Instantiate(Skin(id).Morph,player);
            model.transform.localPosition=Vector3.zero;
            model.transform.localRotation=Quaternion.identity;
            model.transform.localScale=Vector3.one;
            model.SetActive(true);
        }
        animator=model.GetComponentInChildren<Animator>();
        voice=new V01HuntVoice(id<0 ? new AudioSource[0] : model.GetComponentsInChildren<AudioSource>());
        ApplySong(manualSong && voice.HasClip);
    }
    public void SetStage(bool active)
    {
        if(active==atMic)return;
        atMic=active;

        ApplySong(manualSong || (active && voice.HasClip));
    }
    public void SetMusic(bool on)
    {
        manualSong=on;
        ApplySong(on && voice.HasClip);
    }
    public bool MusicEnabled { get { return manualSong || singing; } }
    void ApplySong(bool on)
    {
        singing=on;
        hud.ShowSong(MusicEnabled);
        if(on)song.Play();
        else {song.Stop(true,ParticleSystemStopBehavior.StopEmittingAndClear);voice.Tick(false,false);}
    }
}
