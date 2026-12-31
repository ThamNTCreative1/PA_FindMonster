if ( TRACE ) { TRACE( JSON.parse( '["GameController#init","GameController#PlayBurst","GameController#Goal#get","GameController#Bonus#get","GameController#Next#get","GameController#Area#get","GameController#MusicEnabled#get","GameController#init","GameController#Skin","GameController#Start","GameController#PlayOn","GameController#Play","GameController#PlayEvent","GameController#GoHome","GameController#ReturnHome","GameController#MoveHome","GameController#Respawn","GameController#RecoverFromFall","GameController#Caught","GameController#ShowDeath","GameController#PoseDeathArms","GameController#ReleaseDeathFrame","GameController#EndDeath","GameController#ResetRespawnZoom","GameController#OnDisable","GameController#TickDeath","GameController#Jump","GameController#Orbit","GameController#Move","GameController#BlockingNormal","GameController#KeepOutside","GameController#Integrate","GameController#IntegrateVertical","GameController#UpdateCamera","GameController#LateUpdate","GameController#Update","GameController#CheckPad","GameController#UpdateGuide","GameController#RewardFor","GameController#Credit","GameController#Earn","GameController#Buy","GameController#PlayBurstAtFeet","GameController#Equip","GameController#SetStage","GameController#SetMusic","GameController#ApplySong","GameController#Rebirth","GameplayPointer#init","GameplayPointer#OnPointerDown","GameplayPointer#OnDrag","GameplayPointer#UpdateStick","GameplayPointer#OnPointerUp","GameplayPointer#OnDisable","GameplayPointer#Release","HuntHUD#init","HuntHUD#Amount","HuntHUD#Clock","HuntHUD#init","HuntHUD#Bind","HuntHUD#ShowSong","HuntHUD#ClearShortage","HuntHUD#OnMorph","HuntHUD#HideMusicHint","HuntHUD#NotEnough","HuntHUD#ShowPanel","HuntHUD#ClosePanel","HuntHUD#Toggle","HuntHUD#Boost","HuntHUD#Notice","HuntHUD#ShowRebirth","HuntHUD#AnimateRebirth","HuntHUD#Reward","HuntHUD#Gain","HuntHUD#DrawPickup","HuntHUD#UpdatePickups","HuntHUD#Show","HuntHUD#Animate","HuntHUD#AnimateRays","HuntHUD#Refresh","HuntHUD#Roll","HuntHUD#UpdateBoost","HuntHUD#RefreshClock","HuntHUD#Update","HuntHUD.CrystalPopup#init","HuntUIEffect#init","HuntUIEffect#OnPointerDown","HuntUIEffect#Open","HuntUIEffect#Close","HuntUIEffect#Begin","HuntUIEffect#LateUpdate","HuntUIEffect#OnDisable","HuntVoice#HasClip#get","HuntVoice#init","HuntVoice#ctor","HuntVoice#TickAtDistance","HuntVoice#Tick","HuntVoice#TickVoice","HuntWorld#Begin","HuntWorld#TouchGround","HuntWorld#FaceSigns","HuntWorld#Tick","HuntWorld#Collect","HuntWorld#Chase","HuntWorld#Patrol","HuntWorld#Course","HuntWorld.Bot#init","HuntWorld.Zone#init","LayoutController#GetPopupScale","LayoutController#Update","MCGH.Imported.SprunkiCharacterView#Tracks#get","MCGH.Imported.SprunkiCharacterView#TickFor","V01CardPopup#init","V01CardPopup#init","V01CardPopup#Bind","V01CardPopup#EnlargeTall","V01CardPopup#Arrange","V01CardPopup#Pick","V01CardPopup#ShakeDenied","V01CardPopup#Update","V01CardStats#getDefaultValue","V01CardStats#ctor","V01CardStats#getHashCode","V01CardStats#equals","V01CardStats#$clone","V01Confetti#init","V01Confetti#init","V01Confetti#Fire","V01Confetti#Build","V01Confetti#Update","V01Confetti.Piece#init","V01GameController#init","V01GameController#PlayBurst","V01GameController#Goal#get","V01GameController#Bonus#get","V01GameController#Area#get","V01GameController#CanCollectCoins#get","V01GameController#Locked#get","V01GameController#MusicEnabled#get","V01GameController#init","V01GameController#Skin","V01GameController#Start","V01GameController#SpeedOf","V01GameController#MultiplierOf","V01GameController#Pay","V01GameController#ChooseCard","V01GameController#TickMorph","V01GameController#StartQuest","V01GameController#CheckWin","V01GameController#TickWin","V01GameController#PlayOn","V01GameController#Play","V01GameController#PlayEvent","V01GameController#ReturnHome","V01GameController#MoveHome","V01GameController#Respawn","V01GameController#RecoverFromFall","V01GameController#Caught","V01GameController#ShowDeath","V01GameController#PoseDeathArms","V01GameController#ReleaseDeathFrame","V01GameController#EndDeath","V01GameController#ResetRespawnZoom","V01GameController#OnDisable","V01GameController#TickDeath","V01GameController#Retry","V01GameController#Jump","V01GameController#Orbit","V01GameController#Move","V01GameController#BlockingNormal","V01GameController#KeepOutside","V01GameController#Integrate","V01GameController#IntegrateVertical","V01GameController#UpdateCamera","V01GameController#LateUpdate","V01GameController#Update","V01GameController#CheckPad","V01GameController#UpdateGuide","V01GameController#RewardFor","V01GameController#Credit","V01GameController#Earn","V01GameController#UsePad","V01GameController#PlayBurstAtFeet","V01GameController#Equip","V01GameController#SetStage","V01GameController#SetMusic","V01GameController#ApplySong","V01GameplayPointer#init","V01GameplayPointer#OnPointerDown","V01GameplayPointer#OnDrag","V01GameplayPointer#UpdateStick","V01GameplayPointer#OnPointerUp","V01GameplayPointer#OnDisable","V01GameplayPointer#Release","V01HuntHUD#init","V01HuntHUD#Amount","V01HuntHUD#Clock","V01HuntHUD#init","V01HuntHUD#OpenDownload","V01HuntHUD#ShowLoss","V01HuntHUD#ShowCards","V01HuntHUD#ShowQuest","V01HuntHUD#HideQuest","V01HuntHUD#ShowSideButtons","V01HuntHUD#ShowWin","V01HuntHUD#HideLoss","V01HuntHUD#UpdateHints","V01HuntHUD#Bind","V01HuntHUD#ShowSong","V01HuntHUD#ClearShortage","V01HuntHUD#OnMorph","V01HuntHUD#ShowMusicHint","V01HuntHUD#HideMusicHint","V01HuntHUD#ShowLocked","V01HuntHUD#ShowPanel","V01HuntHUD#ClosePanel","V01HuntHUD#Toggle","V01HuntHUD#Notice","V01HuntHUD#Reward","V01HuntHUD#Gain","V01HuntHUD#DrawPickup","V01HuntHUD#UpdatePickups","V01HuntHUD#Show","V01HuntHUD#Animate","V01HuntHUD#ShowWallet","V01HuntHUD#CountDown","V01HuntHUD#UpdateWallet","V01HuntHUD#Refresh","V01HuntHUD#Update","V01HuntHUD.CrystalPopup#init","V01HuntUIEffect#init","V01HuntUIEffect#OnPointerDown","V01HuntUIEffect#Open","V01HuntUIEffect#Close","V01HuntUIEffect#ShowBackdrop","V01HuntUIEffect#Begin","V01HuntUIEffect#LateUpdate","V01HuntUIEffect#OnDisable","V01HuntVoice#HasClip#get","V01HuntVoice#init","V01HuntVoice#ctor","V01HuntVoice#TickAtDistance","V01HuntVoice#Tick","V01HuntVoice#TickVoice","V01HuntWorld#Begin","V01HuntWorld#TouchGround","V01HuntWorld#FaceSigns","V01HuntWorld#Tick","V01HuntWorld#Collect","V01HuntWorld#Chase","V01HuntWorld#Patrol","V01HuntWorld#Course","V01HuntWorld.Bot#init","V01HuntWorld.Zone#init","V01LayoutController#GetPopupScale","V01LayoutController#Update","V01LunaController#init","V01LunaController#Awake","V01LunaController#OnRetry","V01LunaController#CoinCollected","V01LunaController#Update","V01LunaController#EndGame","V01LunaController#CardStats","V01LunaController#Stats","V01LunaController#EnterDownloadPad","V01LunaController#Install","V01QuestIntro#init","V01QuestIntro#init","V01QuestIntro#Open","V01QuestIntro#Continue","V01QuestIntro#LateUpdate","V01QuestIntro#Draw","V01QuestIntro#OnDestroy"]' ) ); }
/**
 * @version 1.0.9860.30790
 * @copyright anton
 * @compiler Bridge.NET 17.9.42-luna
 */
Bridge.assembly("UnityScriptsCompiler", function ($asm, globals) {
    "use strict";

    /*GameController start.*/
    Bridge.define("GameController", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                GroundMask: 0,
                SolidMask: 0,
                Radius: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "GameController#init", this ); }

                    this.GroundMask = 1;
                    this.SolidMask = 257;
                    this.Radius = 0.62;
                }
            },
            methods: {
                /*GameController.PlayBurst:static start.*/
                PlayBurst: function (burst, position) {
if ( TRACE ) { TRACE( "GameController#PlayBurst", this ); }

                    burst.Stop$2(true, UnityEngine.ParticleSystemStopBehavior.StopEmittingAndClear);
                    burst.transform.position = position.$clone().add( pc.Vec3.UP.clone().clone().scale( 2.13 ) );
                    burst.Play$1(true);
                },
                /*GameController.PlayBurst:static end.*/


            }
        },
        fields: {
            player: null,
            cameraRig: null,
            human: null,
            follow: null,
            nickname: null,
            playerName: null,
            shopWall: null,
            westWall: null,
            eastWall: null,
            northWall: null,
            zoneWall: null,
            shopEdge: null,
            zoneEdge: null,
            west: 0,
            east: 0,
            north: 0,
            safePosition: null,
            stick: null,
            hud: null,
            world: null,
            store: null,
            pads: null,
            gates: null,
            costs: null,
            zones: null,
            sound: null,
            steps: null,
            pickupSource: null,
            jumpSource: null,
            eventSource: null,
            pickup: null,
            morph: null,
            jump: null,
            home: null,
            open: null,
            death: null,
            rebirth: null,
            win: null,
            fail: null,
            dust: null,
            song: null,
            poof: null,
            morphDust: null,
            checkpointSmoke: null,
            guide: null,
            tutorial: null,
            controlsTutorial: null,
            deathPoints: null,
            worldCamera: null,
            deathDisplayCamera: null,
            deathView: null,
            deathFrame: null,
            deathStart: 0,
            fallDelay: 0,
            respawnZoomStart: 0,
            leftArm: null,
            rightArm: null,
            leftForearm: null,
            rightForearm: null,
            leftRest: null,
            rightRest: null,
            leftElbowRest: null,
            rightElbowRest: null,
            posingArms: false,
            caughtAirborne: false,
            deathDrop: 0,
            standingPosition: null,
            upright: null,
            Dying: false,
            coins: System.Int64(0),
            prestige: 0,
            unlocked: 0,
            equipped: 0,
            owned: null,
            speedUntil: 0,
            coinsUntil: 0,
            singing: false,
            muteOthers: false,
            muted: false,
            start: null,
            velocity: null,
            yaw: 0,
            pitch: 0,
            vertical: 0,
            groundTime: 0,
            jumpTime: 0,
            lastGate: 0,
            distance: 0,
            safety: 0,
            homeYaw: 0,
            homePitch: 0,
            homeDistance: 0,
            lastPad: 0,
            animator: null,
            model: null,
            voice: null,
            manualSong: false,
            atMic: false,
            grounded: false,
            cameraLength: 0
        },
        props: {
            Goal: {
                get: function () {
if ( TRACE ) { TRACE( "GameController#Goal#get", this ); }

                    return System.Int64(100).shl(UnityEngine.Mathf.Min(24, this.prestige));
                }
            },
            Bonus: {
                get: function () {
if ( TRACE ) { TRACE( "GameController#Bonus#get", this ); }

                    return 1 + 0.5 * this.prestige;
                }
            },
            Next: {
                get: function () {
if ( TRACE ) { TRACE( "GameController#Next#get", this ); }

                    for (var i = 1; i < this.owned.length; i = (i + 1) | 0) {
                        if (!this.owned[i]) {
                            return i;
                        }
                    }
                    return -1;
                }
            },
            Area: {
                get: function () {
if ( TRACE ) { TRACE( "GameController#Area#get", this ); }

                    var a = 0;
                    while (a < this.unlocked && this.player.position.x > this.gates[a].position.x) {
                        a = (a + 1) | 0;
                    }
                    return a;
                }
            },
            MusicEnabled: {
                get: function () {
if ( TRACE ) { TRACE( "GameController#MusicEnabled#get", this ); }

                    return this.manualSong || this.singing;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "GameController#init", this ); }

                this.shopEdge = new UnityEngine.Bounds();
                this.zoneEdge = new UnityEngine.Bounds();
                this.safePosition = new UnityEngine.Vector3();
                this.leftRest = new UnityEngine.Quaternion();
                this.rightRest = new UnityEngine.Quaternion();
                this.leftElbowRest = new UnityEngine.Quaternion();
                this.rightElbowRest = new UnityEngine.Quaternion();
                this.standingPosition = new UnityEngine.Vector3();
                this.upright = new UnityEngine.Quaternion();
                this.start = new UnityEngine.Vector3();
                this.velocity = new UnityEngine.Vector3();
                this.respawnZoomStart = -1.0;
                this.owned = System.Array.init(21, false, System.Boolean);
                this.lastPad = -1;
            }
        },
        methods: {
            /*GameController.Skin start.*/
            Skin: function (id) {
if ( TRACE ) { TRACE( "GameController#Skin", this ); }

                return this.store.Sprunki.getItem(((id + 1) | 0));
            },
            /*GameController.Skin end.*/

            /*GameController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "GameController#Start", this ); }

                var $t, $t1;
                this.start = this.player.position.$clone();
                // Capture the scene camera in world space before orbit or collision changes it.
                var view = this.cameraRig.forward.$clone();
                this.homeYaw = Math.atan2(view.x, view.z) * UnityEngine.Mathf.Rad2Deg;
                this.homePitch = Math.max(-35.0, Math.min(Math.asin(Math.max(-1.0, Math.min(-view.y, 1.0))) * UnityEngine.Mathf.Rad2Deg, 78.0));
                this.homeDistance = Math.max(2.0, Math.min(pc.Vec3.distance( this.cameraRig.position, this.follow.position ), 15.0));
                this.shopEdge = this.shopWall.bounds;
                this.zoneEdge = this.zoneWall.bounds;
                this.west = this.westWall.bounds.max.x + GameController.Radius;
                this.east = this.eastWall.bounds.min.x - GameController.Radius;
                this.north = this.northWall.bounds.min.z - GameController.Radius;
                this.playerName.text = "Player" + UnityEngine.Random.Range(1000, 10000);
                this.equipped = -1;
                this.owned[0] = true;
                this.jumpTime = -2;
                this.sound.volume = ($t = ($t1 = (this.eventSource.volume = 1.0, 1.0), this.jumpSource.volume = $t1, $t1), this.pickupSource.volume = $t, $t);
                this.hud.Bind(this);
                this.world.Begin(this);
                this.Equip(-1);
                this.ReturnHome();
                this.hud.Refresh();
                this.UpdateCamera();
            },
            /*GameController.Start end.*/

            /*GameController.PlayOn start.*/
            PlayOn: function (source, clip, gain) {
if ( TRACE ) { TRACE( "GameController#PlayOn", this ); }

                if (!this.muted && clip != null) {
                    source.PlayOneShot$1(clip, gain);
                }
            },
            /*GameController.PlayOn end.*/

            /*GameController.Play start.*/
            Play: function (clip) {
if ( TRACE ) { TRACE( "GameController#Play", this ); }

                this.PlayOn(this.sound, clip, 0.095);
            },
            /*GameController.Play end.*/

            /*GameController.PlayEvent start.*/
            PlayEvent: function (clip) {
if ( TRACE ) { TRACE( "GameController#PlayEvent", this ); }

                this.PlayOn(this.eventSource, clip, 0.3);
            },
            /*GameController.PlayEvent end.*/

            /*GameController.GoHome start.*/
            GoHome: function () {
if ( TRACE ) { TRACE( "GameController#GoHome", this ); }

                // The Home button moves the player but does not cancel a boss death.
                this.MoveHome();
            },
            /*GameController.GoHome end.*/

            /*GameController.ReturnHome start.*/
            ReturnHome: function () {
if ( TRACE ) { TRACE( "GameController#ReturnHome", this ); }

                this.EndDeath();
                this.MoveHome();
            },
            /*GameController.ReturnHome end.*/

            /*GameController.MoveHome start.*/
            MoveHome: function () {
if ( TRACE ) { TRACE( "GameController#MoveHome", this ); }

                this.ResetRespawnZoom();
                this.SetStage(false);
                this.safePosition = this.start.$clone();
                this.player.position = this.start.$clone();
                this.yaw = this.homeYaw;
                this.pitch = this.homePitch;
                this.distance = (this.cameraLength = this.homeDistance);
                this.player.rotation = new pc.Quat().setFromEulerAngles_Unity( 0, this.yaw, 0 );
                this.velocity = pc.Vec3.ZERO.clone();
                this.vertical = 0;
                this.safety = UnityEngine.Time.time + 2;
                this.world.inParkour = false;
                this.lastPad = -1;
            },
            /*GameController.MoveHome end.*/

            /*GameController.Respawn start.*/
            Respawn: function (position) {
if ( TRACE ) { TRACE( "GameController#Respawn", this ); }

                this.player.position = position.$clone();
                this.vertical = 0;
                this.velocity = pc.Vec3.ZERO.clone();
                this.safety = UnityEngine.Time.time + 2;
                GameController.PlayBurst(this.checkpointSmoke, position);
            },
            /*GameController.Respawn end.*/

            /*GameController.RecoverFromFall start.*/
            RecoverFromFall: function () {
if ( TRACE ) { TRACE( "GameController#RecoverFromFall", this ); }

                if (this.Dying || UnityEngine.Time.time < this.safety) {
                    return;
                }
                this.PlayEvent(this.death);
                this.ReturnHome();
                GameController.PlayBurst(this.poof, this.player.position);
                this.hud.Notice("Back to safety!");
            },
            /*GameController.RecoverFromFall end.*/

            /*GameController.Caught start.*/
            Caught: function () {
if ( TRACE ) { TRACE( "GameController#Caught", this ); }

                var $t;
                if (this.Dying || UnityEngine.Time.time < this.safety) {
                    return;
                }
                this.ResetRespawnZoom();
                this.Dying = true;
                this.deathStart = UnityEngine.Time.time;
                this.upright = this.model.transform.localRotation.$clone();
                this.standingPosition = this.model.transform.localPosition.$clone();
                // Original Movement -> Death transition exits at 0.79094 of the cycle.
                var phase = UnityEngine.Component.op_Inequality(this.animator, null) ? this.animator.GetCurrentAnimatorStateInfo(0).normalizedTime : 0;
                this.caughtAirborne = !this.grounded;
                var running = this.velocity.lengthSq() > 1;
                var cycle = running ? 0.566667 : 2.0;
                var latestFall = this.equipped < 0 ? 1.0 : 0.68;
                this.fallDelay = UnityEngine.Mathf.Min(latestFall, ($t = 0.790940762 - phase, $t - Math.floor($t / 1.0) * 1.0) * cycle);
                // Running stops before the human starts to sink (about 0.8 s in the capture).
                if (this.equipped < 0 && running) {
                    this.fallDelay = 0.81;
                }
                this.velocity = pc.Vec3.ZERO.clone();
                this.jumpTime = -2;
                this.dust.Stop();
                if (UnityEngine.Component.op_Inequality(this.animator, null)) {
                    this.animator.SetFloat$1("Speed", 0);
                    this.animator.SetBool$1("Jump", this.caughtAirborne);
                }
                this.PlayEvent(this.death);
                this.ShowDeath(0);
            },
            /*GameController.Caught end.*/

            /*GameController.ShowDeath start.*/
            ShowDeath: function (elapsed) {
if ( TRACE ) { TRACE( "GameController#ShowDeath", this ); }

                if (this.deathFrame == null || this.deathFrame.width !== UnityEngine.Screen.width || this.deathFrame.height !== UnityEngine.Screen.height) {
                    this.ReleaseDeathFrame();
                    this.deathFrame = new UnityEngine.RenderTexture.$ctor1(UnityEngine.Screen.width, UnityEngine.Screen.height, 24);
                    this.deathFrame.Create();
                    // Keep Display 1 active while the world feeds the grayscale HUD layer.
                    this.deathDisplayCamera.gameObject.SetActive(true);
                    this.worldCamera.targetTexture = this.deathFrame;
                    this.deathView.texture = this.deathFrame;
                    this.deathView.gameObject.SetActive(true);
                }
                this.deathView.material.SetFloat$1("_Amount", Math.max(0, Math.min(1, elapsed)));
                var age = elapsed - this.fallDelay;
                if (this.equipped < 0) {
                    // A mid-jump catch lands upright and stays there until respawn.
                    if (this.caughtAirborne) {
                        return;
                    }
                    this.deathDrop = pc.math.smoothstep(0, 1, Math.max(0, Math.min(1, age / 0.3)));
                    this.model.transform.localPosition = this.standingPosition.$clone().add( pc.Vec3.DOWN.clone().clone().scale( (1.82 * this.deathDrop) ) );
                } else {
                    var t = pc.math.smoothstep(0, 1, Math.max(0, Math.min(1, age / 0.4166667)));
                    this.model.transform.localRotation = this.upright.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 73.823 * t, -42.531 * t, -49.422 * t ) );
                }
            },
            /*GameController.ShowDeath end.*/

            /*GameController.PoseDeathArms start.*/
            PoseDeathArms: function () {
if ( TRACE ) { TRACE( "GameController#PoseDeathArms", this ); }

                if (!this.posingArms) {
                    if (UnityEngine.Component.op_Equality(this.leftArm, null) || UnityEngine.Component.op_Equality(this.rightArm, null) || UnityEngine.Component.op_Equality(this.leftForearm, null) || UnityEngine.Component.op_Equality(this.rightForearm, null)) {
                        return;
                    }
                    this.leftRest = this.leftArm.localRotation.$clone();
                    this.rightRest = this.rightArm.localRotation.$clone();
                    this.leftElbowRest = this.leftForearm.localRotation.$clone();
                    this.rightElbowRest = this.rightForearm.localRotation.$clone();
                    this.posingArms = true;
                }
                var axis = this.human.forward.$clone();
                this.leftArm.localRotation = this.leftRest.$clone();
                this.rightArm.localRotation = this.rightRest.$clone();
                this.leftArm.rotation = new pc.Quat().setFromAxisAngle( axis, -49.0 * this.deathDrop ).clone().mul( this.leftArm.rotation );
                this.rightArm.rotation = new pc.Quat().setFromAxisAngle( axis, 49.0 * this.deathDrop ).clone().mul( this.rightArm.rotation );
                this.leftForearm.localRotation = this.leftElbowRest.$clone();
                this.rightForearm.localRotation = this.rightElbowRest.$clone();
                this.leftForearm.rotation = new pc.Quat().setFromAxisAngle( this.human.up, 78.0 * this.deathDrop ).clone().mul( this.leftForearm.rotation );
                this.rightForearm.rotation = new pc.Quat().setFromAxisAngle( this.human.up, -78.0 * this.deathDrop ).clone().mul( this.rightForearm.rotation );
            },
            /*GameController.PoseDeathArms end.*/

            /*GameController.ReleaseDeathFrame start.*/
            ReleaseDeathFrame: function () {
if ( TRACE ) { TRACE( "GameController#ReleaseDeathFrame", this ); }

                if (this.deathFrame == null) {
                    return;
                }
                this.worldCamera.targetTexture = null;
                this.deathDisplayCamera.gameObject.SetActive(false);
                this.worldCamera.ResetAspect();
                this.deathView.texture = null;
                this.deathView.gameObject.SetActive(false);
                this.deathFrame.Release();
                UnityEngine.Object.Destroy(this.deathFrame);
                this.deathFrame = null;
            },
            /*GameController.ReleaseDeathFrame end.*/

            /*GameController.EndDeath start.*/
            EndDeath: function () {
if ( TRACE ) { TRACE( "GameController#EndDeath", this ); }

                if (!this.Dying) {
                    return;
                }
                this.Dying = false;
                if (this.caughtAirborne && UnityEngine.Component.op_Inequality(this.animator, null)) {
                    this.animator.SetBool$1("Jump", false);
                }
                this.caughtAirborne = false;
                this.vertical = 0;
                this.deathDrop = 0;
                if (this.posingArms) {
                    this.leftArm.localRotation = this.leftRest.$clone();
                    this.rightArm.localRotation = this.rightRest.$clone();
                    this.leftForearm.localRotation = this.leftElbowRest.$clone();
                    this.rightForearm.localRotation = this.rightElbowRest.$clone();
                    this.posingArms = false;
                }
                this.model.transform.localRotation = this.upright.$clone();
                this.model.transform.localPosition = this.standingPosition.$clone();
                this.ReleaseDeathFrame();
            },
            /*GameController.EndDeath end.*/

            /*GameController.ResetRespawnZoom start.*/
            ResetRespawnZoom: function () {
if ( TRACE ) { TRACE( "GameController#ResetRespawnZoom", this ); }

                this.respawnZoomStart = -1;
            },
            /*GameController.ResetRespawnZoom end.*/

            /*GameController.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "GameController#OnDisable", this ); }

                this.EndDeath();
                this.ResetRespawnZoom();
            },
            /*GameController.OnDisable end.*/

            /*GameController.TickDeath start.*/
            TickDeath: function () {
if ( TRACE ) { TRACE( "GameController#TickDeath", this ); }

                var elapsed = UnityEngine.Time.time - this.deathStart;
                if (!this.grounded) {
                    // Keep gravity and floor contact, without movement, gates or pad triggers.
                    var dt = UnityEngine.Mathf.Min(0.1, UnityEngine.Time.deltaTime);
                    var stepsCount = UnityEngine.Mathf.Max(1, Math.ceil(dt / 0.016));
                    var pos = this.player.position.$clone();
                    for (var i = 0; i < stepsCount && !this.grounded; i = (i + 1) | 0) {
                        pos = this.IntegrateVertical(pos.$clone(), dt / stepsCount);
                    }
                    this.player.position = pos.$clone();
                    if (this.grounded && UnityEngine.Component.op_Inequality(this.animator, null)) {
                        this.animator.SetBool$1("Jump", false);
                    }
                }
                if (elapsed < 1.5) {
                    this.ShowDeath(elapsed);
                    return;
                }
                this.EndDeath();
                if (this.equipped >= 0) {
                    this.manualSong = false;
                    this.hud.HideMusicHint();
                    this.Equip(-1);
                    this.hud.Refresh();
                }
                this.safePosition = this.deathPoints[UnityEngine.Random.Range(0, this.deathPoints.length)].position.$clone();
                this.player.position = this.safePosition.$clone();
                this.grounded = true;
                this.lastPad = -1;
                this.safety = UnityEngine.Time.time + 2;
                this.respawnZoomStart = UnityEngine.Time.time;
                GameController.PlayBurst(this.poof, this.player.position);
            },
            /*GameController.TickDeath end.*/

            /*GameController.Jump start.*/
            Jump: function () {
if ( TRACE ) { TRACE( "GameController#Jump", this ); }

                if (!this.Dying) {
                    this.jumpTime = UnityEngine.Time.time;
                }
            },
            /*GameController.Jump end.*/

            /*GameController.Orbit start.*/
            Orbit: function (delta) {
if ( TRACE ) { TRACE( "GameController#Orbit", this ); }

                var scale = 75.0 / UnityEngine.Mathf.Max(400, UnityEngine.Screen.height);
                this.yaw += delta.x * scale;
                this.pitch = Math.max(-35, Math.min(this.pitch - delta.y * scale, 78));
            },
            /*GameController.Orbit end.*/

            /*GameController.Move start.*/
            Move: function (dt) {
if ( TRACE ) { TRACE( "GameController#Move", this ); }

                var input = this.stick.Move.$clone();
                if (UnityEngine.Input.GetKey(UnityEngine.KeyCode.W) || UnityEngine.Input.GetKey(UnityEngine.KeyCode.UpArrow)) {
                    input.y++;
                }
                if (UnityEngine.Input.GetKey(UnityEngine.KeyCode.S) || UnityEngine.Input.GetKey(UnityEngine.KeyCode.DownArrow)) {
                    input.y--;
                }
                if (UnityEngine.Input.GetKey(UnityEngine.KeyCode.A) || UnityEngine.Input.GetKey(UnityEngine.KeyCode.LeftArrow)) {
                    input.x--;
                }
                if (UnityEngine.Input.GetKey(UnityEngine.KeyCode.D) || UnityEngine.Input.GetKey(UnityEngine.KeyCode.RightArrow)) {
                    input.x++;
                }
                if (UnityEngine.Input.GetKeyDown(UnityEngine.KeyCode.Space)) {
                    this.Jump();
                }
                this.distance = Math.max(2, Math.min(this.distance - UnityEngine.Input.GetAxis("Mouse ScrollWheel") * 5, 15));
                input = pc.Vec2.lengthClamp( input, 1 );
                var direction = new pc.Quat().setFromEulerAngles_Unity( 0, this.yaw, 0 ).transformVector( new pc.Vec3( input.x, 0, input.y ) );
                var speed = this.world.inParkour ? 15 : Bridge.Int.mul(this.Skin(this.equipped).Speed, (UnityEngine.Time.time < this.speedUntil ? 2 : 1));
                this.velocity = new pc.Vec3().lerp( this.velocity, direction.$clone().clone().scale( speed ), 1 - UnityEngine.Mathf.Exp(-15 * dt) );
                if (input.lengthSq() > 0.01) {
                    this.player.rotation = new pc.Quat().slerpUnclamped( this.player.rotation, new pc.Quat().lookRotation( direction, pc.Vec3.UP ), pc.math.clamp( 1 - UnityEngine.Mathf.Exp(-12 * dt), 0, 1 ) );

                }
                if (UnityEngine.Time.time - this.jumpTime < 0.15 && (this.grounded || UnityEngine.Time.time - this.groundTime < 0.12)) {
                    this.vertical = 20;
                    this.jumpTime = -2;
                    this.groundTime = -2;
                    this.grounded = false;
                    this.PlayOn(this.jumpSource, this.jump, 0.6);
                }
                var stepsCount = UnityEngine.Mathf.Max(1, Math.ceil(UnityEngine.Mathf.Max(this.velocity.length(), Math.abs(this.vertical)) * dt / 0.45));
                for (var i = 0; i < stepsCount; i = (i + 1) | 0) {
                    this.Integrate(dt / stepsCount);
                }
                var running = this.velocity.lengthSq() > 1 && this.grounded;
                if (running && !this.dust.isPlaying) {
                    this.dust.Play();
                }
                if (!running && this.dust.isPlaying) {
                    this.dust.Stop();
                }
                if (UnityEngine.Component.op_Inequality(this.animator, null)) {
                    this.animator.SetFloat$1("Speed", Math.max(0, Math.min(1, this.velocity.length() / speed)));
                    this.animator.SetBool$1("Jump", !this.grounded);
                    this.animator.SetFloat$1("Song", this.singing ? 1 : 0);
                }
            },
            /*GameController.Move end.*/

            /*GameController.BlockingNormal start.*/
            BlockingNormal: function (pos, delta) {
if ( TRACE ) { TRACE( "GameController#BlockingNormal", this ); }

                var length = delta.length();
                if (length < 0.0001) {
                    return pc.Vec3.ZERO.clone();
                }
                var dir = delta.$clone().scale( 1.0 / ( length ) );
                var side = new pc.Vec3( dir.z, 0, -dir.x ).clone().scale( 0.44 );
                var feet = pos.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.85 ) );
                for (var i = 0; i < 4; i = (i + 1) | 0) {
                    var origin = i === 0 ? feet.$clone() : i === 1 ? pos.$clone().add( pc.Vec3.UP.clone().clone().scale( 1.85 ) ) : i === 2 ? feet.$clone().add( side ) : feet.$clone().sub( side );
                    var hit = { v : new UnityEngine.RaycastHit() };
                    if (!UnityEngine.Physics.Raycast$3(origin, dir, hit, length + (i < 2 ? GameController.Radius : 0.43), GameController.SolidMask)) {
                        continue;
                    }
                    var n = hit.v.normal.$clone();
                    n.y = 0;
                    if (n.lengthSq() > 0.1 && n.dot( dir ) < -0.001) {
                        return n.clone().normalize().$clone();
                    }
                }
                return pc.Vec3.ZERO.clone();
            },
            /*GameController.BlockingNormal end.*/

            /*GameController.KeepOutside start.*/
            KeepOutside: function (from, to, edge) {
if ( TRACE ) { TRACE( "GameController#KeepOutside", this ); }

                var left = edge.min.x - GameController.Radius, right = edge.max.x + GameController.Radius;
                var front = edge.max.z + GameController.Radius, back = edge.min.z - GameController.Radius;
                if (to.x <= left || to.x >= right || to.z >= front || to.z <= back) {
                    return to.$clone();
                }
                // Transform roundoff can put a sliding player just inside the edge.
                // Push out locally instead of returning to a distant takeoff point.
                var nearest = UnityEngine.Mathf.Min(UnityEngine.Mathf.Min(front - from.z, from.z - back), UnityEngine.Mathf.Min(from.x - left, right - from.x));
                if (front - from.z <= nearest + 0.001) {
                    to.z = front + 0.002;
                } else {
                    if (from.x - left <= nearest + 0.001) {
                        to.x = left - 0.002;
                    } else {
                        if (right - from.x <= nearest + 0.001) {
                            to.x = right + 0.002;
                        } else {
                            to.z = back - 0.002;
                        }
                    }
                }
                return to.$clone();
            },
            /*GameController.KeepOutside end.*/

            /*GameController.Integrate start.*/
            Integrate: function (dt) {
if ( TRACE ) { TRACE( "GameController#Integrate", this ); }

                var pos = this.player.position.$clone();
                var delta = this.velocity.$clone().clone().scale( dt );
                var normal = this.BlockingNormal(pos.$clone(), delta.$clone());
                if (normal.lengthSq() > 0.1) {
                    delta = pc.Vec3.projectOnPlane( delta, normal );
                    if (this.BlockingNormal(pos.$clone(), delta.$clone()).lengthSq() > 0.1) {
                        delta = pc.Vec3.ZERO.clone();
                    }
                }
                var from = pos.$clone();
                pos = this.KeepOutside(from.$clone(), from.$clone().add( delta ), this.shopEdge);
                pos = this.KeepOutside(from.$clone(), pos.$clone(), this.zoneEdge);
                pos.x = Math.max(this.west, Math.min(pos.x, this.east));
                pos.z = UnityEngine.Mathf.Min(pos.z, this.north);
                if (this.unlocked < this.gates.length) {
                    var stop = this.gates[this.unlocked].position.x - 3.85;
                    if (pos.x >= stop && pos.z > 9) {
                        pos.x = stop;
                        if (UnityEngine.Time.time > this.lastGate) {
                            this.lastGate = UnityEngine.Time.time + 1;
                            if (this.coins.gte(System.Int64(this.costs[this.unlocked]))) {
                                this.coins = this.coins.sub(System.Int64(this.costs[this.unlocked]));
                                this.gates[this.unlocked].gameObject.SetActive(false);
                                this.hud.ClearShortage();
                                this.unlocked = (this.unlocked + 1) | 0;
                                this.Play(this.open);
                                this.hud.Refresh();
                            } else {
                                this.hud.NotEnough();
                            }
                        }
                    }
                }
                pos = this.IntegrateVertical(pos.$clone(), dt);
                if (!this.world.inParkour && pos.z > 20 && pos.y < this.start.y - 1.0) {
                    pos = this.safePosition.$clone();
                    this.vertical = 0;
                    this.velocity = pc.Vec3.ZERO.clone();
                }
                this.player.position = pos.$clone();
                this.CheckPad();
            },
            /*GameController.Integrate end.*/

            /*GameController.IntegrateVertical start.*/
            IntegrateVertical: function (pos, dt) {
if ( TRACE ) { TRACE( "GameController#IntegrateVertical", this ); }

                var hit = { v : new UnityEngine.RaycastHit() };
                this.vertical = UnityEngine.Mathf.Max(-80, this.vertical - 45 * dt);
                var dy = this.vertical * dt;
                if (this.vertical <= 0 && UnityEngine.Physics.Raycast$3(pos.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.75 ) ), pc.Vec3.DOWN.clone(), hit, 0.79 - dy, GameController.GroundMask) && hit.v.normal.y > 0.45) {
                    pos.y = hit.v.point.y;
                    this.vertical = 0;
                    this.grounded = true;
                    this.groundTime = UnityEngine.Time.time;
                    if (!this.Dying) {
                        this.world.TouchGround(hit.v.collider);
                        if (!this.world.inParkour && pos.z > 20 && pos.y >= this.start.y - 0.2) {
                            this.safePosition = pos.$clone();
                        }
                    }
                } else {
                    pos.y += dy;
                    this.grounded = false;
                }
                return pos.$clone();
            },
            /*GameController.IntegrateVertical end.*/

            /*GameController.UpdateCamera start.*/
            UpdateCamera: function () {
if ( TRACE ) { TRACE( "GameController#UpdateCamera", this ); }

                var zoomDistance = this.distance;
                if (this.respawnZoomStart >= 0) {
                    var age = UnityEngine.Time.time - this.respawnZoomStart;
                    if (age >= 1.4) {
                        this.ResetRespawnZoom();
                    } else {
                        var approach = age < 1.0 ? age : UnityEngine.Mathf.Exp(-12.0 * (age - 1.0));
                        zoomDistance = this.distance * (1.0 - 0.415 * approach);
                    }
                }
                var rot = new pc.Quat().setFromEulerAngles_Unity( this.pitch, this.yaw, 0 );
                var pivot = this.follow.position.$clone();
                var hit = { v : new UnityEngine.RaycastHit() };
                var back = rot.transformVector( new pc.Vec3( 0, 0, -1 ) );
                var length = this.distance;
                // Check both sides of the near plane when orbiting by a wall.
                var side = rot.transformVector( pc.Vec3.RIGHT.clone() ).clone().scale( 0.32 );
                for (var i = -1; i <= 1; i = (i + 1) | 0) {
                    if (UnityEngine.Physics.Raycast$3(pivot.$clone().add( side.$clone().clone().scale( i ) ), back, hit, this.distance, GameController.SolidMask)) {
                        length = UnityEngine.Mathf.Min(length, UnityEngine.Mathf.Max(0.45, hit.v.distance - 0.4));
                    }
                }
                // Bosses can pass through the view. Only solid terrain shortens the boom.
                this.cameraLength = UnityEngine.Mathf.Min(length, UnityEngine.Mathf.MoveTowards(this.cameraLength, length, UnityEngine.Time.deltaTime * 15));
                if (this.nickname.activeSelf !== (this.cameraLength > 9.0)) {
                    this.nickname.SetActive(this.cameraLength > 9.0);
                }
                this.cameraRig.position = pivot.$clone().add( back.$clone().clone().scale( UnityEngine.Mathf.Min(this.cameraLength, zoomDistance) ) );
                this.cameraRig.rotation = rot.$clone();
            },
            /*GameController.UpdateCamera end.*/

            /*GameController.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "GameController#LateUpdate", this ); }

                if (this.Dying && this.deathDrop > 0) {
                    this.PoseDeathArms();
                }
                this.UpdateCamera();
                this.world.FaceSigns();
            },
            /*GameController.LateUpdate end.*/

            /*GameController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "GameController#Update", this ); }

                if (this.Dying) {
                    this.TickDeath();
                } else {
                    this.Move(UnityEngine.Mathf.Min(0.1, UnityEngine.Time.deltaTime));
                }
                this.world.Tick();
                if (!this.Dying) {
                    this.CheckPad();
                }
                this.UpdateGuide();
                this.voice.Tick(this.singing, false);
            },
            /*GameController.Update end.*/

            /*GameController.CheckPad start.*/
            CheckPad: function () {
if ( TRACE ) { TRACE( "GameController#CheckPad", this ); }

                var near = -1;
                for (var i = 0; i < this.pads.length; i = (i + 1) | 0) {
                    var d = this.player.position.$clone().sub( this.pads[i].position );
                    if (Math.abs(d.x) < 1.92 && Math.abs(d.z) < 1.97 && Math.abs(d.y) < 1.6) {
                        near = i;
                        break;
                    }
                }
                if (near >= 0 && (near !== this.lastPad || (!this.owned[near] && this.coins.gte(System.Int64(this.Skin(near).Price))))) {
                    this.Buy(near);
                }
                this.lastPad = near;
            },
            /*GameController.CheckPad end.*/

            /*GameController.UpdateGuide start.*/
            UpdateGuide: function () {
if ( TRACE ) { TRACE( "GameController#UpdateGuide", this ); }

                var target = this.Next;
                // Keep the world-space controls visible while the player approaches them.
                if (this.controlsTutorial.activeSelf && (this.coins.gt(System.Int64(0)) || this.equipped >= 0 || (this.player.position.$clone().sub( this.start )).lengthSq() > 1600)) {
                    this.controlsTutorial.SetActive(false);
                }
                if (this.tutorial.activeSelf && (target !== 1 || this.equipped >= 0 || this.coins.gt(System.Int64(0)))) {
                    this.tutorial.SetActive(false);
                }
                // Guide a human to the free Sprunki until a paid Morph is affordable.
                if (this.equipped < 0 && (target < 0 || this.coins.lt(System.Int64(this.Skin(target).Price)))) {
                    target = 0;
                }
                this.guide.enabled = target >= 0 && (target === 0 || this.coins.gte(System.Int64(this.Skin(target).Price)));
                if (!this.guide.enabled) {
                    return;
                }
                var end = this.pads[target].position.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.55 ) );
                var origin = this.player.position.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.52 ) );
                // Luna culls the renderer by its transform even with world-space endpoints.
                this.guide.transform.position = origin.$clone();
                this.guide.SetPosition(0, origin);
                this.guide.SetPosition(1, end);
            },
            /*GameController.UpdateGuide end.*/

            /*GameController.RewardFor start.*/
            RewardFor: function (value) {
if ( TRACE ) { TRACE( "GameController#RewardFor", this ); }

                return Bridge.Int.clip64(UnityEngine.Mathf.Max(1, Math.round(value * this.Skin(this.equipped).Multiplier * this.Bonus * (UnityEngine.Time.time < this.coinsUntil ? 2 : 1))));
            },
            /*GameController.RewardFor end.*/

            /*GameController.Credit start.*/
            Credit: function (add) {
if ( TRACE ) { TRACE( "GameController#Credit", this ); }

                this.coins = this.coins.add(add);
                this.hud.Refresh();
            },
            /*GameController.Credit end.*/

            /*GameController.Earn start.*/
            Earn: function (value) {
if ( TRACE ) { TRACE( "GameController#Earn", this ); }

                var add = this.RewardFor(value);
                this.Credit(add);
                this.PlayOn(this.pickupSource, this.pickup, 0.084);
                this.hud.Gain(add);
            },
            /*GameController.Earn end.*/

            /*GameController.Buy start.*/
            Buy: function (id) {
if ( TRACE ) { TRACE( "GameController#Buy", this ); }

                if (!this.owned[id]) {
                    if (this.coins.lt(System.Int64(this.Skin(id).Price))) {
                        this.hud.NotEnough();
                        return;
                    }
                    this.coins = this.coins.sub(System.Int64(this.Skin(id).Price));
                    this.owned[id] = true;
                }
                if (id !== this.equipped) {
                    this.Equip(id);
                    this.Play(this.morph);
                    this.PlayBurstAtFeet();
                    this.hud.OnMorph();
                }
                this.hud.Refresh();
            },
            /*GameController.Buy end.*/

            /*GameController.PlayBurstAtFeet start.*/
            PlayBurstAtFeet: function () {
if ( TRACE ) { TRACE( "GameController#PlayBurstAtFeet", this ); }

                if (this.morphDust.isPlaying) {
                    this.morphDust.Stop$2(true, UnityEngine.ParticleSystemStopBehavior.StopEmittingAndClear);
                }
                this.morphDust.Play$1(true);
            },
            /*GameController.PlayBurstAtFeet end.*/

            /*GameController.Equip start.*/
            Equip: function (id) {
if ( TRACE ) { TRACE( "GameController#Equip", this ); }

                if (this.voice != null) {
                    this.voice.Tick(false, false);
                }
                if (UnityEngine.GameObject.op_Inequality(this.model, null) && UnityEngine.GameObject.op_Inequality(this.model, this.human.gameObject)) {
                    UnityEngine.MonoBehaviour.Destroy(this.model);
                }
                this.equipped = id;
                this.human.gameObject.SetActive(id < 0);
                this.model = this.human.gameObject;
                if (id >= 0) {
                    this.model = UnityEngine.Object.Instantiate(UnityEngine.GameObject, this.Skin(id).Morph, this.player);
                    this.model.transform.localPosition = pc.Vec3.ZERO.clone();
                    this.model.transform.localRotation = pc.Quat.IDENTITY.clone();
                    this.model.transform.localScale = new pc.Vec3( 1, 1, 1 );
                    this.model.SetActive(true);
                }
                this.animator = this.model.GetComponentInChildren(UnityEngine.Animator);
                this.voice = new HuntVoice(id < 0 ? System.Array.init(0, null, UnityEngine.AudioSource) : this.model.GetComponentsInChildren(UnityEngine.AudioSource));
                this.ApplySong(this.manualSong && this.voice.HasClip);
            },
            /*GameController.Equip end.*/

            /*GameController.SetStage start.*/
            SetStage: function (active) {
if ( TRACE ) { TRACE( "GameController#SetStage", this ); }

                if (active === this.atMic) {
                    return;
                }
                this.atMic = active;

                this.ApplySong(this.manualSong || (active && this.voice.HasClip));
            },
            /*GameController.SetStage end.*/

            /*GameController.SetMusic start.*/
            SetMusic: function (on) {
if ( TRACE ) { TRACE( "GameController#SetMusic", this ); }

                this.manualSong = on;
                this.ApplySong(on && this.voice.HasClip);
            },
            /*GameController.SetMusic end.*/

            /*GameController.ApplySong start.*/
            ApplySong: function (on) {
if ( TRACE ) { TRACE( "GameController#ApplySong", this ); }

                this.singing = on;
                this.hud.ShowSong(this.MusicEnabled);
                if (on) {
                    this.song.Play();
                } else {
                    this.song.Stop$2(true, UnityEngine.ParticleSystemStopBehavior.StopEmittingAndClear);
                    this.voice.Tick(false, false);
                }
            },
            /*GameController.ApplySong end.*/

            /*GameController.Rebirth start.*/
            Rebirth: function () {
if ( TRACE ) { TRACE( "GameController#Rebirth", this ); }

                var $t;
                if (this.coins.lt(this.Goal)) {
                    return;
                }
                this.EndDeath();
                this.prestige = (this.prestige + 1) | 0;
                this.coins = System.Int64(0);
                this.unlocked = 0;
                for (var i = 1; i < this.owned.length; i = (i + 1) | 0) {
                    this.owned[i] = false;
                }
                $t = Bridge.getEnumerator(this.gates);
                try {
                    while ($t.moveNext()) {
                        var gate = $t.Current;
                        gate.gameObject.SetActive(true);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.manualSong = false;
                this.hud.HideMusicHint();
                this.Equip(-1);
                this.ReturnHome();
                this.Play(this.rebirth);
                this.hud.Refresh();
                this.hud.ShowRebirth();
            },
            /*GameController.Rebirth end.*/


        }
    });
    /*GameController end.*/

    /*GameplayPointer start.*/
    Bridge.define("GameplayPointer", {
        inherits: [UnityEngine.MonoBehaviour,UnityEngine.EventSystems.IPointerDownHandler,UnityEngine.EventSystems.IPointerUpHandler,UnityEngine.EventSystems.IDragHandler],
        fields: {
            game: null,
            pad: null,
            thumb: null,
            jump: false,
            finger: 0,
            Move: null
        },
        alias: [
            "OnPointerDown", "UnityEngine$EventSystems$IPointerDownHandler$OnPointerDown",
            "OnDrag", "UnityEngine$EventSystems$IDragHandler$OnDrag",
            "OnPointerUp", "UnityEngine$EventSystems$IPointerUpHandler$OnPointerUp"
        ],
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "GameplayPointer#init", this ); }

                this.Move = new UnityEngine.Vector2();
                this.finger = -999;
            }
        },
        methods: {
            /*GameplayPointer.OnPointerDown start.*/
            OnPointerDown: function (e) {
if ( TRACE ) { TRACE( "GameplayPointer#OnPointerDown", this ); }

                if (this.finger !== -999) {
                    return;
                }
                this.finger = e.pointerId;
                if (this.jump) {
                    this.game.Jump();
                    return;
                }
                if (UnityEngine.Component.op_Inequality(this.pad, null)) {
                    this.UpdateStick(e);
                }
            },
            /*GameplayPointer.OnPointerDown end.*/

            /*GameplayPointer.OnDrag start.*/
            OnDrag: function (e) {
if ( TRACE ) { TRACE( "GameplayPointer#OnDrag", this ); }

                if (e.pointerId !== this.finger || this.jump) {
                    return;
                }
                if (UnityEngine.Component.op_Equality(this.pad, null)) {
                    this.game.Orbit(e.delta);
                    return;
                }
                this.UpdateStick(e);
            },
            /*GameplayPointer.OnDrag end.*/

            /*GameplayPointer.UpdateStick start.*/
            UpdateStick: function (e) {
if ( TRACE ) { TRACE( "GameplayPointer#UpdateStick", this ); }

                var p = { v : new UnityEngine.Vector2() };
                if (!UnityEngine.RectTransformUtility.ScreenPointToLocalPointInRectangle(this.pad, e.position, null, p)) {
                    return;
                }
                var radius = this.pad.rect.width * 0.5;
                if (radius <= 0) {
                    return;
                }
                this.Move = pc.Vec2.lengthClamp( p.v.$clone().scale( 1.0 / ( radius ) ), 1 );
                this.thumb.anchoredPosition = this.Move.$clone().scale( radius );
            },
            /*GameplayPointer.UpdateStick end.*/

            /*GameplayPointer.OnPointerUp start.*/
            OnPointerUp: function (e) {
if ( TRACE ) { TRACE( "GameplayPointer#OnPointerUp", this ); }

                if (this.finger === e.pointerId) {
                    this.Release();
                }
            },
            /*GameplayPointer.OnPointerUp end.*/

            /*GameplayPointer.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "GameplayPointer#OnDisable", this ); }

                this.Release();
            },
            /*GameplayPointer.OnDisable end.*/

            /*GameplayPointer.Release start.*/
            Release: function () {
if ( TRACE ) { TRACE( "GameplayPointer#Release", this ); }

                this.finger = -999;
                this.Move = pc.Vec2.ZERO.clone();
                if (UnityEngine.Component.op_Inequality(this.thumb, null)) {
                    this.thumb.anchoredPosition = pc.Vec2.ZERO.clone();
                }
            },
            /*GameplayPointer.Release end.*/


        }
    });
    /*GameplayPointer end.*/

    /*HuntHUD start.*/
    Bridge.define("HuntHUD", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                PickupHold: 0,
                PickupFade: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "HuntHUD#init", this ); }

                    this.PickupHold = 0.5;
                    this.PickupFade = 0.3;
                }
            },
            methods: {
                /*HuntHUD.Amount:static start.*/
                Amount: function (n) {
if ( TRACE ) { TRACE( "HuntHUD#Amount", this ); }

                    if (n.gte(System.Int64(1000000000))) {
                        return (System.Single.format((n / 1E+09), "0.##") || "") + "B";
                    }
                    if (n.gte(System.Int64(1000000))) {
                        return (System.Single.format((n / 1000000.0), "0.##") || "") + "M";
                    }
                    if (n.gte(System.Int64(1000))) {
                        return (System.Single.format((n / 1000.0), "0.##") || "") + "K";
                    }
                    return Bridge.toString(n);
                },
                /*HuntHUD.Amount:static end.*/

                /*HuntHUD.Clock:static start.*/
                Clock: function (time) {
if ( TRACE ) { TRACE( "HuntHUD#Clock", this ); }

                    var s = UnityEngine.Mathf.Max(0, Math.ceil(time));
                    return (((Bridge.Int.div(s, 60)) | 0)) + ":" + ((s % 60 < 10 ? "0" : "") || "") + (s % 60);
                },
                /*HuntHUD.Clock:static end.*/


            }
        },
        fields: {
            wallet: null,
            nextName: null,
            nextCost: null,
            message: null,
            wheelTime: null,
            spinTime: null,
            speedTime: null,
            coinTime: null,
            rebirthTotal: null,
            rebirthCount: null,
            progress: null,
            rebirthFill: null,
            speedBoostIcon: null,
            coinBoostIcon: null,
            icons: null,
            red: null,
            gray: null,
            yellow: null,
            prices: null,
            wheelWindow: null,
            rebirthWindow: null,
            spinReady: null,
            rebirthReady: null,
            home: null,
            reset: null,
            spin: null,
            roll: null,
            closeSpin: null,
            closeReset: null,
            rebirth: null,
            speedBoost: null,
            coinBoost: null,
            music: null,
            others: null,
            mute: null,
            wheel: null,
            offIcons: null,
            onIcons: null,
            game: null,
            reward: null,
            rayLayer: null,
            rewardRays: null,
            raysStarted: 0,
            spinSound: null,
            spinWin: null,
            popupSound: null,
            closeSound: null,
            spinnerIcon: null,
            musicHint: null,
            shortage: null,
            rebirthNotify: null,
            unlockText: null,
            unlockShade: null,
            unlockIcon: null,
            unlockCrystal: null,
            unlockTitle: null,
            unlockCaption: null,
            unlockBonus: null,
            readyColor: null,
            progressColor: null,
            unlockEnd: 0,
            layout: null,
            openFrames: null,
            closeFrames: null,
            pressFrames: null,
            hintSeen: false,
            hintStart: 0,
            shortageEnd: 0,
            hintBase: null,
            rewardUntil: 0,
            pendingRewards: null,
            payout: System.Int64(0),
            pickups: null,
            crystalRange: 0,
            nextPickup: 0,
            sparkle: false,
            until: 0,
            available: 0,
            spinStart: 0,
            from: 0,
            to: 0,
            nextClock: 0,
            sector: 0,
            spinning: false,
            rewards: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "HuntHUD#init", this ); }

                this.readyColor = new UnityEngine.Color();
                this.progressColor = new UnityEngine.Color();
                this.hintBase = new UnityEngine.Vector2();
                this.readyColor = new pc.Color( 0.16, 1.0, 0.04, 1 );
                this.pendingRewards = new (System.Collections.Generic.Queue$1(System.String)).ctor();
                this.crystalRange = 300;
                this.rewards = System.Array.init([
                    10, 
                    15, 
                    20, 
                    30, 
                    50, 
                    100
                ], System.Int32);
            }
        },
        methods: {
            /*HuntHUD.Bind start.*/
            Bind: function (owner) {
if ( TRACE ) { TRACE( "HuntHUD#Bind", this ); }

                this.game = owner;
                this.progressColor = this.progress.color.$clone();
                this.hintBase = this.musicHint.anchoredPosition.$clone();
                this.home.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.game.GoHome();
                    this.game.Play(this.game.home);
                }));
                this.reset.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.game.Play(this.popupSound);
                    this.ShowPanel(this.rebirthWindow);
                    this.Refresh();
                }));
                this.closeReset.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.game.Play(this.closeSound);
                    this.ClosePanel(this.rebirthWindow);
                }));
                this.rebirth.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.game.Rebirth();
                    this.game.Play(this.closeSound);
                    this.ClosePanel(this.rebirthWindow);
                }));
                this.spin.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.game.Play(this.popupSound);
                    this.ShowPanel(this.wheelWindow);
                }));
                this.closeSpin.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.game.Play(this.closeSound);
                    this.ClosePanel(this.wheelWindow);
                }));
                this.roll.onClick.AddListener(Bridge.fn.cacheBind(this, this.Roll));
                this.speedBoost.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.Boost(true);
                }));
                this.coinBoost.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.Boost(false);
                }));
                this.music.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.HideMusicHint();
                    this.game.SetMusic(!this.game.MusicEnabled);
                }));
                this.others.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.game.muteOthers = !this.game.muteOthers;
                    this.Toggle(1, !this.game.muteOthers);
                }));
                this.mute.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.game.muted = !this.game.muted;
                    UnityEngine.AudioListener.volume = this.game.muted ? 0 : 1;
                    this.Toggle(2, !this.game.muted);
                }));
                this.Toggle(1, !this.game.muteOthers);
                this.Toggle(2, !this.game.muted);
                this.RefreshClock();
            },
            /*HuntHUD.Bind end.*/

            /*HuntHUD.ShowSong start.*/
            ShowSong: function (on) {
if ( TRACE ) { TRACE( "HuntHUD#ShowSong", this ); }

                this.Toggle(0, on);
                if (on) {
                    this.HideMusicHint();
                }
            },
            /*HuntHUD.ShowSong end.*/

            /*HuntHUD.ClearShortage start.*/
            ClearShortage: function () {
if ( TRACE ) { TRACE( "HuntHUD#ClearShortage", this ); }

                this.shortageEnd = 0;
                this.shortage.text = "";
            },
            /*HuntHUD.ClearShortage end.*/

            /*HuntHUD.OnMorph start.*/
            OnMorph: function () {
if ( TRACE ) { TRACE( "HuntHUD#OnMorph", this ); }

                this.ClearShortage();
                if (this.hintSeen || this.game.MusicEnabled) {
                    return;
                }
                this.hintSeen = true;
                this.hintStart = UnityEngine.Time.time;
                this.musicHint.gameObject.SetActive(true);
            },
            /*HuntHUD.OnMorph end.*/

            /*HuntHUD.HideMusicHint start.*/
            HideMusicHint: function () {
if ( TRACE ) { TRACE( "HuntHUD#HideMusicHint", this ); }

                this.musicHint.gameObject.SetActive(false);
            },
            /*HuntHUD.HideMusicHint end.*/

            /*HuntHUD.NotEnough start.*/
            NotEnough: function () {
if ( TRACE ) { TRACE( "HuntHUD#NotEnough", this ); }

                if (Bridge.referenceEquals(this.shortage.text, "") && !this.game.muted) {
                    this.game.world.warning.Play();
                }
                this.shortageEnd = UnityEngine.Time.time + 2.3;
                this.Show(this.shortage, "NOT ENOUGH CRYSTAL");
            },
            /*HuntHUD.NotEnough end.*/

            /*HuntHUD.ShowPanel start.*/
            ShowPanel: function (panel) {
if ( TRACE ) { TRACE( "HuntHUD#ShowPanel", this ); }

                panel.SetActive(true);
                panel.GetComponent(HuntUIEffect).Open();
            },
            /*HuntHUD.ShowPanel end.*/

            /*HuntHUD.ClosePanel start.*/
            ClosePanel: function (panel) {
if ( TRACE ) { TRACE( "HuntHUD#ClosePanel", this ); }

                if (panel.activeSelf) {
                    panel.GetComponent(HuntUIEffect).Close();
                }
            },
            /*HuntHUD.ClosePanel end.*/

            /*HuntHUD.Toggle start.*/
            Toggle: function (i, flag) {
if ( TRACE ) { TRACE( "HuntHUD#Toggle", this ); }

                this.offIcons[i].SetActive(!flag);
                this.onIcons[i].SetActive(flag);
            },
            /*HuntHUD.Toggle end.*/

            /*HuntHUD.Boost start.*/
            Boost: function (speed) {
if ( TRACE ) { TRACE( "HuntHUD#Boost", this ); }

                if (speed) {
                    if (this.game.speedUntil > UnityEngine.Time.time) {
                        return;
                    }
                    this.game.speedUntil = UnityEngine.Time.time + 120;
                } else {
                    if (this.game.coinsUntil > UnityEngine.Time.time) {
                        return;
                    }
                    this.game.coinsUntil = UnityEngine.Time.time + 120;
                }
                this.RefreshClock();
            },
            /*HuntHUD.Boost end.*/

            /*HuntHUD.Notice start.*/
            Notice: function (text) {
if ( TRACE ) { TRACE( "HuntHUD#Notice", this ); }

                this.message.color = new pc.Color( 1, 1, 1, 1 );
                this.Show(this.message, text);
                this.until = UnityEngine.Time.time + 2;
            },
            /*HuntHUD.Notice end.*/

            /*HuntHUD.ShowRebirth start.*/
            ShowRebirth: function () {
if ( TRACE ) { TRACE( "HuntHUD#ShowRebirth", this ); }

                this.ClearShortage();
                this.message.text = "";
                this.unlockTitle.text = "REBIRTH " + this.game.prestige;
                this.unlockBonus.text = "X" + (System.Single.format(this.game.Bonus, "0.#", System.Globalization.CultureInfo.invariantCulture) || "");
                this.unlockEnd = UnityEngine.Time.time + 2.3;
                this.rebirthNotify.SetActive(true);
                this.AnimateRebirth();
            },
            /*HuntHUD.ShowRebirth end.*/

            /*HuntHUD.AnimateRebirth start.*/
            AnimateRebirth: function () {
if ( TRACE ) { TRACE( "HuntHUD#AnimateRebirth", this ); }

                var left = this.unlockEnd - UnityEngine.Time.time;
                if (left <= 0) {
                    this.rebirthNotify.SetActive(false);
                    return;
                }
                var fade = Math.max(0, Math.min(1, left / 0.3));
                // A black overlay in linear space needs ~78% opacity to halve display brightness.
                this.unlockShade.color = new pc.Color( 0, 0, 0, 0.78 * fade );
                this.unlockIcon.color = new pc.Color( 1, 1, 1, fade );
                this.unlockCrystal.color = this.unlockIcon.color.$clone();
                this.unlockTitle.alpha = fade;
                this.unlockCaption.alpha = fade;
                this.unlockBonus.alpha = fade;
                this.unlockText.anchoredPosition = new pc.Vec2( 0, -40 - 60 * UnityEngine.Mathf.Exp(-10 * (2.3 - left)) );
            },
            /*HuntHUD.AnimateRebirth end.*/

            /*HuntHUD.Reward start.*/
            Reward: function (text) {
if ( TRACE ) { TRACE( "HuntHUD#Reward", this ); }

                if (UnityEngine.Time.time < this.rewardUntil) {
                    this.pendingRewards.Enqueue(text);
                    return;
                }
                this.Show(this.reward, text);
                this.rewardUntil = UnityEngine.Time.time + 2;
            },
            /*HuntHUD.Reward end.*/

            /*HuntHUD.Gain start.*/
            Gain: function (n) {
if ( TRACE ) { TRACE( "HuntHUD#Gain", this ); }

                var $t;
                // Each crystal has its own position and lifetime, even on the same frame.
                var item = this.pickups[this.nextPickup];
                this.nextPickup = (((this.nextPickup + 1) | 0)) % this.pickups.length;
                var point = pc.Vec2.ZERO.clone();
                for (var attempt = 0; attempt < 12; attempt = (attempt + 1) | 0) {
                    point = new pc.Vec2( UnityEngine.Random.Range$1(-this.crystalRange, this.crystalRange), UnityEngine.Random.Range$1(0.0, this.crystalRange) );
                    var clear = true;
                    $t = Bridge.getEnumerator(this.pickups);
                    try {
                        while ($t.moveNext()) {
                            var other = $t.Current;
                            if (Bridge.referenceEquals(other, item) || other.end <= UnityEngine.Time.time) {
                                continue;
                            }
                            if (Math.abs(point.x - other.origin.x) < 180 && Math.abs(point.y - other.origin.y) < 80) {
                                clear = false;
                                break;
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    if (clear) {
                        break;
                    }
                }
                item.origin = point.$clone();
                item.end = UnityEngine.Time.time + HuntHUD.PickupHold + HuntHUD.PickupFade;
                item.label.gameObject.SetActive(true);
                item.label.text = "+" + (HuntHUD.Amount(n) || "");
                this.DrawPickup(item, 0);
            },
            /*HuntHUD.Gain end.*/

            /*HuntHUD.DrawPickup start.*/
            DrawPickup: function (item, age) {
if ( TRACE ) { TRACE( "HuntHUD#DrawPickup", this ); }

                var opacity = Math.max(0, Math.min(1, (0.8 - age) / HuntHUD.PickupFade));
                item.label.rectTransform$1.anchoredPosition = item.origin.$clone().add( pc.Vec2.UP.clone().scale( (150 * (1 - UnityEngine.Mathf.Exp(-10 * age))) ) );
                item.label.alpha = opacity;
                item.icon.color = new pc.Color( 1, 1, 1, opacity );
            },
            /*HuntHUD.DrawPickup end.*/

            /*HuntHUD.UpdatePickups start.*/
            UpdatePickups: function () {
if ( TRACE ) { TRACE( "HuntHUD#UpdatePickups", this ); }

                var $t;
                $t = Bridge.getEnumerator(this.pickups);
                try {
                    while ($t.moveNext()) {
                        var item = $t.Current;
                        if (item.end === 0) {
                            continue;
                        }
                        if (UnityEngine.Time.time >= item.end) {
                            item.label.gameObject.SetActive(false);
                            item.end = 0;
                        } else {
                            this.DrawPickup(item, 0.8 - (item.end - UnityEngine.Time.time));
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*HuntHUD.UpdatePickups end.*/

            /*HuntHUD.Show start.*/
            Show: function (label, text) {
if ( TRACE ) { TRACE( "HuntHUD#Show", this ); }

                label.text = text;
                label.alpha = 1;
                label.rectTransform$1.localScale = new pc.Vec3( 1, 1, 1 );
            },
            /*HuntHUD.Show end.*/

            /*HuntHUD.Animate start.*/
            Animate: function (label, end, duration) {
if ( TRACE ) { TRACE( "HuntHUD#Animate", this ); }

                if (Bridge.referenceEquals(label.text, "")) {
                    return;
                }
                var left = end - UnityEngine.Time.time;
                if (left <= 0) {
                    label.text = "";
                    return;
                }
                var t = duration - left;
                label.alpha = Math.max(0, Math.min(1, left / 0.3));
                var travel = System.String.startsWith(label.text, "Lucky Wheel") ? 60 : 30;
                label.rectTransform$1.anchoredPosition = new pc.Vec2( 0, -travel * UnityEngine.Mathf.Exp(-10 * t) );
            },
            /*HuntHUD.Animate end.*/

            /*HuntHUD.AnimateRays start.*/
            AnimateRays: function () {
if ( TRACE ) { TRACE( "HuntHUD#AnimateRays", this ); }

                var $t, $t1;
                if (!this.sparkle) {
                    return;
                }
                var elapsed = UnityEngine.Time.time - this.raysStarted;
                var period = this.rewardRays.length / 24.0;
                for (var i = 0; i < this.rewardRays.length; i = (i + 1) | 0) {
                    var ray = this.rewardRays[i];
                    var age = elapsed - i / 24.0;
                    if (age < 0) {
                        continue;
                    }
                    var cycle = Math.floor(age / period);
                    var seed = (i + Bridge.Int.mul(cycle, this.rewardRays.length)) | 0;
                    var life = 0.7 + ($t = seed * 0.381966, $t - Math.floor($t / 1) * 1);
                    var t = (age - cycle * period) / life;
                    if (t >= 1) {
                        if (ray.enabled) {
                            ray.enabled = false;
                        }
                        continue;
                    }
                    ray.enabled = true;
                    var fade = 1 - Math.abs(t * 2 - 1);
                    ray.color = new pc.Color( 1, 0.88, 0.48, fade );
                    ray.rectTransform.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, seed * 137.508 + 12 * t );
                    ray.rectTransform.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (0.5 + 0.5 * ($t1 = seed * 0.75488, $t1 - Math.floor($t1 / 1) * 1)) );
                }
            },
            /*HuntHUD.AnimateRays end.*/

            /*HuntHUD.Refresh start.*/
            Refresh: function () {
if ( TRACE ) { TRACE( "HuntHUD#Refresh", this ); }

                var $t, $t1;
                this.wallet.text = HuntHUD.Amount(this.game.coins);
                var next = this.game.Next;
                this.nextName.text = next < 0 ? "MAX" : this.game.Skin(next).EnLabel;
                this.nextCost.text = next < 0 ? "" : "<sprite=0> " + (HuntHUD.Amount(System.Int64(this.game.Skin(next).Price)) || "");
                this.progress.fillAmount = next < 0 ? 1 : Math.max(0, Math.min(1, this.game.coins / this.game.Skin(next).Price));
                var ready = next >= 0 && this.game.coins.gte(System.Int64(this.game.Skin(next).Price));
                if (ready && !this.sparkle) {
                    this.raysStarted = UnityEngine.Time.time - 1.7;
                    $t = Bridge.getEnumerator(this.rewardRays);
                    try {
                        while ($t.moveNext()) {
                            var ray = $t.Current;
                            ray.enabled = false;
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                }
                this.progress.color = ready || next < 0 ? this.readyColor.$clone() : this.progressColor.$clone();
                this.sparkle = ready;
                if (this.rayLayer.gameObject.activeSelf !== ready) {
                    this.rayLayer.gameObject.SetActive(ready);
                }
                for (var i = 0; i < this.icons.length; i = (i + 1) | 0) {
                    this.icons[i].SetActive(i === next);
                    var bought = ($t1 = this.game.owned)[i], affordable = this.game.coins.gte(System.Int64(this.game.Skin(i).Price));
                    this.red[i].SetActive(!bought && !affordable);
                    this.gray[i].SetActive(bought && i !== this.game.equipped);
                    this.yellow[i].SetActive((!bought && affordable) || i === this.game.equipped);
                    this.prices[i].text = bought ? (i === this.game.equipped ? "Equipped" : "Free") : "<sprite=0>" + (HuntHUD.Amount(System.Int64(this.game.Skin(i).Price)) || "");
                }
                this.rebirthTotal.text = "<size=45>REBIRTH</size>\n<size=30>Total Multiplier:" + System.Single.format(this.game.Bonus) + "</size>";
                this.rebirthCount.text = this.game.coins.gte(this.game.Goal) ? "READY" : (HuntHUD.Amount(this.game.coins) || "") + "/" + (HuntHUD.Amount(this.game.Goal) || "");
                this.rebirthFill.fillAmount = Math.max(0, Math.min(1, this.game.coins / System.Int64.toNumber(this.game.Goal)));
                this.rebirth.interactable = this.game.coins.gte(this.game.Goal);
                this.rebirthReady.SetActive(this.rebirth.interactable);
            },
            /*HuntHUD.Refresh end.*/

            /*HuntHUD.Roll start.*/
            Roll: function () {
if ( TRACE ) { TRACE( "HuntHUD#Roll", this ); }

                var $t;
                if (this.spinning || UnityEngine.Time.time < this.available) {
                    return;
                }
                this.spinning = true;
                this.spinStart = UnityEngine.Time.time;
                this.sector = UnityEngine.Random.Range(0, 6);
                this.payout = this.game.RewardFor(this.rewards[this.sector]);
                this.game.PlayEvent(this.spinSound);
                this.from = this.wheel.localEulerAngles.z;
                // Three seconds cruising, then brake for two seconds at ~300 degrees/s².
                this.to = this.from + 2160 + ($t = Bridge.Int.mul(this.sector, 60) - this.from + 180, $t - Math.floor($t / 360) * 360) - 180;
                this.available = UnityEngine.Time.time + 305;
                this.RefreshClock();
            },
            /*HuntHUD.Roll end.*/

            /*HuntHUD.UpdateBoost start.*/
            UpdateBoost: function (icon, label, remaining) {
if ( TRACE ) { TRACE( "HuntHUD#UpdateBoost", this ); }

                var active = remaining > 0;
                icon.color = new pc.Color( 1, 1, 1, active ? 0.4 : 1.0 );
                label.text = active ? "0" + (HuntHUD.Clock(remaining) || "") : "2 min";
            },
            /*HuntHUD.UpdateBoost end.*/

            /*HuntHUD.RefreshClock start.*/
            RefreshClock: function () {
if ( TRACE ) { TRACE( "HuntHUD#RefreshClock", this ); }

                var ready = UnityEngine.Time.time >= this.available;
                this.spinReady.SetActive(ready);
                this.spinTime.text = ready ? "Ready" : HuntHUD.Clock(this.available - UnityEngine.Time.time);
                this.wheelTime.text = ready ? "Wheel ready to spin!" : this.spinning ? "Good luck!" : "Next spin in\n" + (this.spinTime.text || "");
                this.roll.interactable = ready && !this.spinning;
                this.UpdateBoost(this.speedBoostIcon, this.speedTime, this.game.speedUntil - UnityEngine.Time.time);
                this.UpdateBoost(this.coinBoostIcon, this.coinTime, this.game.coinsUntil - UnityEngine.Time.time);
            },
            /*HuntHUD.RefreshClock end.*/

            /*HuntHUD.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "HuntHUD#Update", this ); }

                if (this.rebirthNotify.activeSelf) {
                    this.AnimateRebirth();
                }
                if (this.spinReady.activeSelf) {
                    this.spinnerIcon.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, -90 * UnityEngine.Time.time );
                }
                if (UnityEngine.Time.time > this.nextClock) {
                    this.nextClock = UnityEngine.Time.time + 0.25;
                    this.RefreshClock();
                }
                if (this.musicHint.gameObject.activeSelf) {
                    this.musicHint.anchoredPosition = this.hintBase.$clone().add( pc.Vec2.RIGHT.clone().scale( (15 * Math.cos((UnityEngine.Time.time - this.hintStart) * 7)) ) );
                }
                if (!Bridge.referenceEquals(this.shortage.text, "")) {
                    var left = this.shortageEnd - UnityEngine.Time.time;
                    if (left <= 0) {
                        this.shortage.text = "";
                    } else {
                        this.shortage.alpha = Math.max(0, Math.min(1, left / 0.3));
                        this.shortage.rectTransform$1.anchoredPosition = new pc.Vec2( 0, -300 * UnityEngine.Mathf.Exp(-10 * (2.3 - left)) );
                    }
                }
                this.Animate(this.message, this.until, 2);
                if (UnityEngine.Time.time >= this.rewardUntil && this.pendingRewards.Count > 0) {
                    this.Reward(this.pendingRewards.Dequeue());
                }
                this.Animate(this.reward, this.rewardUntil, 2);
                this.UpdatePickups();
                this.AnimateRays();
                if (!this.spinning) {
                    return;
                }
                var f = Math.max(0, Math.min(1, (UnityEngine.Time.time - this.spinStart) / 5));
                this.wheel.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, pc.math.lerp(this.from, this.to, f < 0.6 ? f * 1.25 : 1 - 1.5625 * (1 - f) * (1 - f)) );
                if (f >= 1) {
                    this.spinning = false;
                    this.game.Credit(this.payout);
                    this.game.PlayEvent(this.spinWin);
                    this.ClosePanel(this.wheelWindow);
                    this.Reward("Lucky Wheel  +" + (HuntHUD.Amount(this.payout) || "") + " <sprite=0>");
                    this.RefreshClock();
                }
            },
            /*HuntHUD.Update end.*/


        }
    });
    /*HuntHUD end.*/

    /*HuntHUD+CrystalPopup start.*/
    Bridge.define("HuntHUD.CrystalPopup", {
        $kind: 1002,
        fields: {
            label: null,
            icon: null,
            origin: null,
            end: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "HuntHUD.CrystalPopup#init", this ); }

                this.origin = new UnityEngine.Vector2();
            }
        }
    });
    /*HuntHUD+CrystalPopup end.*/

    /*HuntUIEffect start.*/
    Bridge.define("HuntUIEffect", {
        inherits: [UnityEngine.MonoBehaviour,UnityEngine.EventSystems.IPointerDownHandler],
        fields: {
            hud: null,
            button: null,
            baseScale: null,
            frames: null,
            started: 0,
            closing: false
        },
        alias: ["OnPointerDown", "UnityEngine$EventSystems$IPointerDownHandler$OnPointerDown"],
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "HuntUIEffect#init", this ); }

                this.baseScale = new UnityEngine.Vector3();
                this.baseScale = new pc.Vec3( 1, 1, 1 );
            }
        },
        methods: {
            /*HuntUIEffect.OnPointerDown start.*/
            OnPointerDown: function (data) {
if ( TRACE ) { TRACE( "HuntUIEffect#OnPointerDown", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.button, null) && this.button.IsInteractable()) {
                    this.Begin(this.hud.pressFrames);
                }
            },
            /*HuntUIEffect.OnPointerDown end.*/

            /*HuntUIEffect.Open start.*/
            Open: function () {
if ( TRACE ) { TRACE( "HuntUIEffect#Open", this ); }

                this.closing = false;
                this.Begin(this.hud.openFrames);
            },
            /*HuntUIEffect.Open end.*/

            /*HuntUIEffect.Close start.*/
            Close: function () {
if ( TRACE ) { TRACE( "HuntUIEffect#Close", this ); }

                if (this.closing) {
                    return;
                }
                this.closing = true;
                this.Begin(this.hud.closeFrames);
            },
            /*HuntUIEffect.Close end.*/

            /*HuntUIEffect.Begin start.*/
            Begin: function (samples) {
if ( TRACE ) { TRACE( "HuntUIEffect#Begin", this ); }

                this.frames = samples;
                this.started = UnityEngine.Time.time;
            },
            /*HuntUIEffect.Begin end.*/

            /*HuntUIEffect.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "HuntUIEffect#LateUpdate", this ); }

                if (this.frames == null) {
                    return;
                }
                var frame = (UnityEngine.Time.time - this.started) * 60;
                var i = Math.floor(frame);
                var basis = UnityEngine.MonoBehaviour.op_Equality(this.button, null) ? new pc.Vec3( 1, 1, 1 ).clone().scale( this.hud.layout.GetPopupScale(Bridge.cast(this.transform, UnityEngine.RectTransform)) ) : this.baseScale.$clone();
                if (i >= ((this.frames.length - 1) | 0)) {
                    this.frames = null;
                    this.transform.localScale = basis.$clone();
                    if (this.closing) {
                        this.gameObject.SetActive(false);
                    }
                    return;
                }
                var scale = new pc.Vec2().lerp( this.frames[i], this.frames[((i + 1) | 0)], frame - i );
                this.transform.localScale = new pc.Vec3( basis.x * scale.x, basis.y * scale.y, basis.z );
            },
            /*HuntUIEffect.LateUpdate end.*/

            /*HuntUIEffect.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "HuntUIEffect#OnDisable", this ); }

                this.frames = null;
                this.closing = false;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.button, null)) {
                    this.transform.localScale = this.baseScale.$clone();
                }
            },
            /*HuntUIEffect.OnDisable end.*/


        }
    });
    /*HuntUIEffect end.*/

    /*HuntVoice start.*/
    Bridge.define("HuntVoice", {
        fields: {
            sources: null,
            tick: 0,
            current: null,
            lastBeat: 0
        },
        props: {
            HasClip: {
                get: function () {
if ( TRACE ) { TRACE( "HuntVoice#HasClip#get", this ); }

                    return this.sources.length > 0;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "HuntVoice#init", this ); }

                this.lastBeat = -1;
            },
            ctor: function (audio) {
if ( TRACE ) { TRACE( "HuntVoice#ctor", this ); }

                var $t;
                this.$initialize();
                var clips = new (System.Collections.Generic.List$1(UnityEngine.AudioSource)).ctor();
                // Some models carry unused sources (Fun Bot 2, for example).
                var owner = audio.length > 0 && UnityEngine.Component.op_Inequality(audio[0], null) ? audio[0].GetComponentInParent(MCGH.Imported.SprunkiCharacterView) : null;
                if (UnityEngine.MonoBehaviour.op_Inequality(owner, null) && owner.Tracks != null && owner.Tracks.length > 0) {
                    audio = owner.Tracks;
                }
                $t = Bridge.getEnumerator(audio);
                try {
                    while ($t.moveNext()) {
                        var a = $t.Current;
                        if (UnityEngine.Component.op_Inequality(a, null) && a.clip != null) {
                            a.Stop();
                            clips.add(a);
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.sources = clips.ToArray();
                if (!this.HasClip) {
                    return;
                }
                this.tick = UnityEngine.MonoBehaviour.op_Inequality(owner, null) ? owner.TickFor(this.sources[0]) : MCGH.Imported.MusicTick.Full;
                if (UnityEngine.MonoBehaviour.op_Equality(owner, null) && (Bridge.referenceEquals(this.sources[0].clip.name, "Black") || Bridge.referenceEquals(this.sources[0].clip.name, "MrSunHorror"))) {
                    this.tick = MCGH.Imported.MusicTick.Ambient;
                }
                for (var i = 0; i < this.sources.length; i = (i + 1) | 0) {
                    var a1 = this.sources[i];
                    a1.loop = this.tick === MCGH.Imported.MusicTick.Ambient;
                }
            }
        },
        methods: {
            /*HuntVoice.TickAtDistance start.*/
            TickAtDistance: function (active, muted, listener, emitter, near, far, peak) {
if ( TRACE ) { TRACE( "HuntVoice#TickAtDistance", this ); }

                var gain = active ? Math.max(0, Math.min(1, (far - pc.Vec3.distance( listener, emitter )) / (far - near))) * peak : 0.0;
                this.TickVoice(gain > 0.0, muted, gain);
            },
            /*HuntVoice.TickAtDistance end.*/

            /*HuntVoice.Tick start.*/
            Tick: function (active, muted) {
if ( TRACE ) { TRACE( "HuntVoice#Tick", this ); }

                this.TickVoice(active, muted, 0.3);
            },
            /*HuntVoice.Tick end.*/

            /*HuntVoice.TickVoice start.*/
            TickVoice: function (active, muted, gain) {
if ( TRACE ) { TRACE( "HuntVoice#TickVoice", this ); }

                if (!this.HasClip) {
                    return;
                }
                if (!active) {
                    if (UnityEngine.Component.op_Inequality(this.current, null)) {
                        this.current.Stop();
                    }
                    this.current = null;
                    this.lastBeat = -1;
                    return;
                }
                if (UnityEngine.Component.op_Inequality(this.current, null)) {
                    this.current.mute = muted;
                    this.current.volume = gain;
                }
                var beat = Math.floor(UnityEngine.Time.time / 2.4);
                if (this.lastBeat === beat) {
                    return;
                }
                this.lastBeat = beat;
                if (UnityEngine.Component.op_Inequality(this.current, null) && this.tick === MCGH.Imported.MusicTick.Ambient) {
                    return;
                }
                if (UnityEngine.Component.op_Inequality(this.current, null) && this.tick === MCGH.Imported.MusicTick.Full && beat % 2 !== 0) {
                    return;
                }
                if (UnityEngine.Component.op_Inequality(this.current, null)) {
                    this.current.Stop();
                }
                // Alternate variants on the global downbeat even when joining mid-song.
                var next = (this.tick === MCGH.Imported.MusicTick.Full ? ((Bridge.Int.div(beat, 2)) | 0) : beat) % this.sources.length;
                this.current = this.sources[next];
                this.current.mute = muted;
                this.current.spatialBlend = 0.0;
                this.current.volume = gain;
                this.current.Play();

            },
            /*HuntVoice.TickVoice end.*/


        }
    });
    /*HuntVoice end.*/

    /*HuntWorld start.*/
    Bridge.define("HuntWorld", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            zones: null,
            bots: null,
            signs: null,
            stage: null,
            lava: null,
            finish: null,
            course: null,
            speed: null,
            bonus: null,
            checkpoint: null,
            wall: null,
            wallText: null,
            prize: null,
            warning: null,
            monsterMusic: null,
            inParkour: false,
            game: null,
            locked: 0,
            nextSecond: 0,
            enemyVoices: null,
            reserved: null,
            burn: false
        },
        methods: {
            /*HuntWorld.Begin start.*/
            Begin: function (owner) {
if ( TRACE ) { TRACE( "HuntWorld#Begin", this ); }

                var $t, $t1;
                this.game = owner;
                this.warning.volume = 0.157;
                for (var i = 0; i < this.zones.length; i = (i + 1) | 0) {
                    var z = this.zones[i];
                    z.ready = System.Array.init(z.crystals.length, 0, System.Single);
                    if (UnityEngine.Component.op_Inequality(z.monster, null)) {
                        z.home = z.monster.position.$clone();
                        z.anim = z.monster.GetComponentInChildren(UnityEngine.Animator);
                        // The enemy mesh already has its horror appearance. The Horror state has no curves.
                        if (UnityEngine.Component.op_Inequality(z.anim, null)) {
                            z.anim.SetBool$1("Horror", false);
                        }
                    }
                }
                this.reserved = System.Array.init(this.stage.length, false, System.Boolean);
                $t = Bridge.getEnumerator(this.bots);
                try {
                    while ($t.moveNext()) {
                        var b = $t.Current;
                        b.start = b.body.position.$clone();
                        b.nextPerformance = UnityEngine.Time.time + UnityEngine.Random.Range$1(8.0, 28.0);
                        b.voice = new HuntVoice(b.voices);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.enemyVoices = System.Array.init(this.zones.length, null, HuntVoice);
                for (var i1 = 1; i1 < this.zones.length; i1 = (i1 + 1) | 0) {
                    var sources = new (System.Collections.Generic.List$1(UnityEngine.AudioSource)).ctor();
                    $t1 = Bridge.getEnumerator(this.monsterMusic);
                    try {
                        while ($t1.moveNext()) {
                            var source = $t1.Current;
                            if (UnityEngine.Component.op_Equality(source.transform, this.zones[i1].monster)) {
                                sources.add(source);
                            }
                        }
                    } finally {
                        if (Bridge.is($t1, System.IDisposable)) {
                            $t1.System$IDisposable$Dispose();
                        }
                    }
                    this.enemyVoices[i1] = new HuntVoice(sources.ToArray());
                }
                this.wall.gameObject.SetActive(false);
            },
            /*HuntWorld.Begin end.*/

            /*HuntWorld.TouchGround start.*/
            TouchGround: function (c) {
if ( TRACE ) { TRACE( "HuntWorld#TouchGround", this ); }

                if (!this.inParkour) {
                    return;
                }
                for (var i = 0; i < this.lava.length; i = (i + 1) | 0) {
                    if (UnityEngine.Component.op_Equality(this.lava[i], c)) {
                        this.burn = true;
                    }
                }
            },
            /*HuntWorld.TouchGround end.*/

            /*HuntWorld.FaceSigns start.*/
            FaceSigns: function () {
if ( TRACE ) { TRACE( "HuntWorld#FaceSigns", this ); }

                var $t;
                var turn = this.game.cameraRig.rotation.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0, 180, 0 ) );
                $t = Bridge.getEnumerator(this.signs);
                try {
                    while ($t.moveNext()) {
                        var t = $t.Current;
                        if (!Bridge.referenceEquals(t.name, "Level Info")) {
                            t.rotation = turn.$clone();
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*HuntWorld.FaceSigns end.*/

            /*HuntWorld.Tick start.*/
            Tick: function () {
if ( TRACE ) { TRACE( "HuntWorld#Tick", this ); }

                var $t;
                var p = this.game.player.position.$clone();
                var face = this.game.cameraRig.rotation.$clone();

                var area = this.game.Area;
                for (var i = 0; i < this.zones.length; i = (i + 1) | 0) {
                    var z = this.zones[i];
                    if (Math.abs(((area - i) | 0)) > 1) {
                        continue;
                    }
                    for (var j = 0; j < z.crystals.length; j = (j + 1) | 0) {
                        var c = z.crystals[j];
                        if (UnityEngine.Time.time < z.ready[j]) {
                            continue;
                        }
                        if (!c.gameObject.activeSelf) {
                            c.gameObject.SetActive(true);
                        }
                        var pos = c.position.$clone();
                        var delta = p.$clone().sub( pos );
                        if (delta.lengthSq() > 25000) {
                            continue;
                        }
                        c.rotation = face.$clone();
                        pos.y = -19.73 + 0.25 * (1 - Math.cos(UnityEngine.Time.time * 6.283));
                        c.position = pos.$clone();
                        if (!this.game.Dying && i === area && Math.abs(delta.x) < 3.15 && Math.abs(delta.z) < 3.15 && delta.y < 2.6 && delta.y > -5) {
                            this.Collect(z, j);
                            this.game.Earn(z.value);
                        }
                    }
                }
                var atMic = false;
                for (var i1 = 0; i1 < this.stage.length; i1 = (i1 + 1) | 0) {
                    var delta1 = p.$clone().sub( this.stage[i1].position );
                    this.reserved[i1] = delta1.lengthSq() < 12;
                    if (delta1.lengthSq() < 3.24) {
                        atMic = true;
                    }
                }
                this.game.SetStage(atMic);
                for (var i2 = 0; i2 < this.bots.length; i2 = (i2 + 1) | 0) {
                    this.Patrol(this.bots[i2], i2);
                }
                for (var i3 = 1; i3 < this.zones.length; i3 = (i3 + 1) | 0) {
                    var z1 = this.zones[i3];
                    var monster = z1.monster;
                    var target = z1.home.$clone();
                    var victim = null;
                    var playerHere = i3 === area && !this.inParkour && !this.game.Dying;
                    var nearest = playerHere ? (p.$clone().sub( monster.position )).lengthSq() : 3.40282347E+38;
                    if (playerHere) {
                        target = p.$clone();
                    }
                    $t = Bridge.getEnumerator(this.bots);
                    try {
                        while ($t.moveNext()) {
                            var b = $t.Current;
                            if (b.zone !== i3 || UnityEngine.Time.time < b.safety) {
                                continue;
                            }
                            var ds = (b.body.position.$clone().sub( monster.position )).lengthSq();
                            if (ds < nearest) {
                                victim = b;
                                target = b.body.position.$clone();
                                nearest = ds;
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    var previousPosition = monster.position.$clone();
                    this.Chase(monster, target.$clone(), ((9 + i3) | 0));
                    // Player contact is independent of which bot the boss is pursuing.
                    var separation = p.$clone().sub( monster.position );
                    if (playerHere && Math.abs(separation.y) < 8.0 && separation.x * separation.x + separation.z * separation.z <= z1.contactRadius * z1.contactRadius) {
                        this.game.Caught();
                    }
                    if (victim != null && nearest < 27) {
                        GameController.PlayBurst(victim.deathBurst, victim.body.position);
                        victim.body.position = victim.start.$clone();
                        victim.safety = UnityEngine.Time.time + 4;
                        victim.timeout = 0;
                        victim.movement.Stop$2(true, UnityEngine.ParticleSystemStopBehavior.StopEmittingAndClear);
                    }
                    if (UnityEngine.Component.op_Inequality(z1.anim, null)) {
                        var moved = (monster.position.$clone().sub( previousPosition )).lengthSq() > 1E-06;
                        z1.anim.SetFloat$1("Speed", moved ? (nearest < 3.40282347E+38 ? 1.0 : 0.5) : 0.0);
                    }
                }
                for (var i4 = 1; i4 < this.enemyVoices.length; i4 = (i4 + 1) | 0) {
                    this.enemyVoices[i4].TickAtDistance(true, this.game.muteOthers, this.game.cameraRig.position, this.zones[i4].monster.position, 6, 55, 0.22);
                }
                this.Course(p);
            },
            /*HuntWorld.Tick end.*/

            /*HuntWorld.Collect start.*/
            Collect: function (z, j) {
if ( TRACE ) { TRACE( "HuntWorld#Collect", this ); }

                z.ready[j] = UnityEngine.Time.time + 3;
                z.crystals[j].gameObject.SetActive(false);
            },
            /*HuntWorld.Collect end.*/

            /*HuntWorld.Chase start.*/
            Chase: function (t, point, speedValue, turnSpeed) {
if ( TRACE ) { TRACE( "HuntWorld#Chase", this ); }

                if (turnSpeed === void 0) { turnSpeed = 9.0; }
                var d = point.$clone().sub( t.position );
                d.y = 0;
                if (d.lengthSq() < 0.04) {
                    return;
                }
                var dir = d.clone().normalize().$clone();
                var hit = { v : new UnityEngine.RaycastHit() };
                if (UnityEngine.Physics.Raycast$3(t.position.$clone().add( pc.Vec3.UP.clone() ), dir, hit, 1.6, GameController.SolidMask)) {
                    dir = new pc.Vec3().cross( hit.v.normal, pc.Vec3.UP.clone() ).clone().normalize().$clone();
                }
                if (dir.lengthSq() < 0.1) {
                    return;
                }
                t.rotation = new pc.Quat().slerpUnclamped( t.rotation, new pc.Quat().lookRotation( dir, pc.Vec3.UP ), pc.math.clamp( UnityEngine.Time.deltaTime * turnSpeed, 0, 1 ) );
                t.position = t.position.$clone().add( dir.$clone().clone().scale( UnityEngine.Mathf.Min(speedValue * UnityEngine.Time.deltaTime, d.length()) ) );
            },
            /*HuntWorld.Chase end.*/

            /*HuntWorld.Patrol start.*/
            Patrol: function (b, index) {
if ( TRACE ) { TRACE( "HuntWorld#Patrol", this ); }

                var z = this.zones[b.zone];
                if (b.songEnd > 0 && UnityEngine.Time.time >= b.songEnd) {
                    b.nextPerformance = UnityEngine.Time.time + UnityEngine.Random.Range$1(8.0, 28.0);
                    b.songEnd = 0;
                }
                var perform = b.zone === 0 && UnityEngine.Time.time >= b.nextPerformance;
                if (!perform) {
                    b.slot = -1;
                } else {
                    if (b.slot < 0 || this.reserved[b.slot]) {
                        b.slot = -1;
                        for (var i = 0; i < this.stage.length; i = (i + 1) | 0) {
                            var candidate = (((index + i) | 0)) % this.stage.length;
                            if (!this.reserved[candidate]) {
                                b.slot = candidate;
                                break;
                            }
                        }
                    }
                    perform = b.slot >= 0;
                    if (perform) {
                        this.reserved[b.slot] = true;
                    }
                }
                if (!perform && UnityEngine.Time.time >= b.searchAt) {
                    b.searchAt = UnityEngine.Time.time + 1;
                    var closest = 3.40282347E+38;
                    var candidate1 = -1;
                    for (var i1 = 0; i1 < z.crystals.length; i1 = (i1 + 1) | 0) {
                        if (z.ready[i1] > UnityEngine.Time.time || (i1 === b.goal && UnityEngine.Time.time >= b.timeout)) {
                            continue;
                        }
                        var distance = (z.crystals[i1].position.$clone().sub( b.body.position )).lengthSq();
                        if (distance < closest) {
                            closest = distance;
                            candidate1 = i1;
                        }
                    }
                    if (candidate1 >= 0 && (candidate1 !== b.goal || b.timeout <= UnityEngine.Time.time)) {
                        b.goal = candidate1;
                        b.timeout = UnityEngine.Time.time + 6;
                    }
                }
                var target = perform ? this.stage[b.slot].position.$clone() : z.crystals[b.goal].position.$clone();
                var d = target.$clone().sub( b.body.position );
                d.y = 0;
                var moving = d.lengthSq() > 1;
                if (moving) {
                    this.Chase(b.body, target.$clone(), 15, 20);
                } else {
                    if (!perform) {
                        if (z.ready[b.goal] <= UnityEngine.Time.time) {
                            this.Collect(z, b.goal);
                            b.timeout = 0;
                        }
                    } else {
                        b.body.rotation = new pc.Quat().setFromEulerAngles_Unity( 0, 180, 0 );
                    }
                }
                var onStage = perform && d.lengthSq() <= 1;
                if (onStage && b.songEnd === 0) {
                    b.songEnd = UnityEngine.Time.time + 180;
                }
                if (moving && !b.movement.isPlaying) {
                    b.movement.Play();
                }
                if (!moving && b.movement.isPlaying) {
                    b.movement.Stop();
                }
                if (UnityEngine.Component.op_Inequality(b.animator, null)) {
                    b.animator.SetFloat$1("Speed", moving ? 1 : 0);
                    b.animator.SetFloat$1("Song", onStage ? 1 : 0);
                }
                if (onStage && !b.notes.isPlaying) {
                    b.notes.Play();
                }
                if (!onStage && b.notes.isPlaying) {
                    b.notes.Stop();
                }
                b.voice.TickAtDistance(onStage, this.game.muteOthers, this.game.cameraRig.position, b.body.position, 4, 40, 0.19);
            },
            /*HuntWorld.Patrol end.*/

            /*HuntWorld.Course start.*/
            Course: function (p) {
if ( TRACE ) { TRACE( "HuntWorld#Course", this ); }

                var $t;
                if (UnityEngine.Time.time >= this.nextSecond) {
                    this.nextSecond = UnityEngine.Time.time + 1;
                    this.wall.gameObject.SetActive(this.locked > UnityEngine.Time.time);
                    this.wallText.text = HuntHUD.Clock(this.locked - UnityEngine.Time.time);
                    this.prize.text = "3000";
                }
                var inside = this.course.bounds.containsPoint( p.$clone() );
                this.inParkour = inside || (this.inParkour && p.z < 20);
                if (this.inParkour) {
                    $t = Bridge.getEnumerator(this.lava);
                    try {
                        while ($t.moveNext()) {
                            var c = $t.Current;
                            if (!c.gameObject.activeInHierarchy) {
                                continue;
                            }
                            var bounds = c.bounds;
                            bounds.expand( new pc.Vec3( 0.4, 0.2, 0.4 ) );
                            if (bounds.containsPoint( p.$clone() )) {
                                this.burn = true;
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    if (this.burn || p.y < -30) {
                        this.burn = false;
                        this.game.Respawn(this.checkpoint.position);
                        this.game.Play(this.game.fail);
                        return;
                    }
                    var goal = this.finish.bounds;
                    goal.expand( new pc.Vec3( 2, 2, 2 ) );
                    if (goal.containsPoint( p.$clone() ) && UnityEngine.Time.time >= this.locked) {
                        this.locked = UnityEngine.Time.time + 240;
                        var prizeAmount = this.game.RewardFor(3000);
                        this.game.Credit(prizeAmount);
                        this.game.ReturnHome();
                        this.game.PlayEvent(this.game.win);
                        this.game.hud.Reward("Parkour  +" + (HuntHUD.Amount(prizeAmount) || ""));
                    }
                } else if (p.y < -32) {
                    this.game.RecoverFromFall();
                }
            },
            /*HuntWorld.Course end.*/


        }
    });
    /*HuntWorld end.*/

    /*HuntWorld+Bot start.*/
    Bridge.define("HuntWorld.Bot", {
        $kind: 1002,
        fields: {
            body: null,
            zone: 0,
            animator: null,
            voices: null,
            notes: null,
            movement: null,
            deathBurst: null,
            nextPerformance: 0,
            songEnd: 0,
            searchAt: 0,
            goal: 0,
            voice: null,
            slot: 0,
            timeout: 0,
            safety: 0,
            start: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "HuntWorld.Bot#init", this ); }

                this.start = new UnityEngine.Vector3();
                this.slot = -1;
            }
        }
    });
    /*HuntWorld+Bot end.*/

    /*HuntWorld+Zone start.*/
    Bridge.define("HuntWorld.Zone", {
        $kind: 1002,
        fields: {
            crystals: null,
            value: 0,
            monster: null,
            contactRadius: 0,
            cameraRadius: 0,
            ready: null,
            home: null,
            anim: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "HuntWorld.Zone#init", this ); }

                this.home = new UnityEngine.Vector3();
                this.cameraRadius = 5;
            }
        }
    });
    /*HuntWorld+Zone end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    Bridge.define("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", {
        inherits: [UnityEngine.MonoBehaviour]
    });
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*LayoutController start.*/
    Bridge.define("LayoutController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            scaler: null,
            popups: null,
            width: 0,
            height: 0
        },
        methods: {
            /*LayoutController.GetPopupScale start.*/
            GetPopupScale: function (panel) {
if ( TRACE ) { TRACE( "LayoutController#GetPopupScale", this ); }

                var ratio = UnityEngine.Mathf.Max(1, UnityEngine.Screen.width) / UnityEngine.Mathf.Max(1, UnityEngine.Screen.height);
                // With a 0.5 CanvasScaler match, reserve room for the overhanging close button.
                var reference = this.scaler.referenceResolution.$clone();
                var canvasWidth = Math.sqrt(reference.x * reference.y * ratio);
                var margin = panel.sizeDelta.x > reference.x ? 100.0 : 60.0;
                return UnityEngine.Mathf.Min(1.0, canvasWidth / (panel.sizeDelta.x + margin), Math.sqrt(2.7 / ratio));
            },
            /*LayoutController.GetPopupScale end.*/

            /*LayoutController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "LayoutController#Update", this ); }

                if (UnityEngine.Screen.width === this.width && UnityEngine.Screen.height === this.height) {
                    return;
                }
                this.width = UnityEngine.Screen.width;
                this.height = UnityEngine.Screen.height;
                this.scaler.matchWidthOrHeight = 0.5;
                for (var i = 0; i < this.popups.length; i = (i + 1) | 0) {
                    this.popups[i].localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( this.GetPopupScale(this.popups[i]) );
                }
            },
            /*LayoutController.Update end.*/


        }
    });
    /*LayoutController end.*/

    /*MCGH.Imported.MusicTick start.*/
    Bridge.define("MCGH.Imported.MusicTick", {
        $kind: 6,
        statics: {
            fields: {
                Half: 0,
                Full: 1,
                Ambient: 2
            }
        }
    });
    /*MCGH.Imported.MusicTick end.*/

    /*MCGH.Imported.SprunkiCharacterView start.*/
    Bridge.define("MCGH.Imported.SprunkiCharacterView", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            _audio: null,
            _audioTicks: null
        },
        props: {
            Tracks: {
                get: function () {
if ( TRACE ) { TRACE( "MCGH.Imported.SprunkiCharacterView#Tracks#get", this ); }

                    return this._audio;
                }
            }
        },
        methods: {
            /*MCGH.Imported.SprunkiCharacterView.TickFor start.*/
            TickFor: function (source) {
if ( TRACE ) { TRACE( "MCGH.Imported.SprunkiCharacterView#TickFor", this ); }

                if (this._audio != null && this._audioTicks != null) {
                    for (var i = 0; i < this._audio.length && i < this._audioTicks.Count; i = (i + 1) | 0) {
                        if (UnityEngine.Component.op_Equality(this._audio[i], source)) {
                            return this._audioTicks.getItem(i);
                        }
                    }
                }
                return MCGH.Imported.MusicTick.Full;
            },
            /*MCGH.Imported.SprunkiCharacterView.TickFor end.*/


        }
    });
    /*MCGH.Imported.SprunkiCharacterView end.*/

    /*MCGH.Imported.SprunkiStoreConfig start.*/
    Bridge.define("MCGH.Imported.SprunkiStoreConfig", {
        fields: {
            Id: 0,
            RuLabel: null,
            EnLabel: null,
            Multiplier: 0,
            Speed: 0,
            Price: 0,
            PriceRuLabel: null,
            PriceEnLabel: null,
            Morph: null
        }
    });
    /*MCGH.Imported.SprunkiStoreConfig end.*/

    /*MCGH.Imported.SprunkiStoreConfigs start.*/
    Bridge.define("MCGH.Imported.SprunkiStoreConfigs", {
        inherits: [UnityEngine.ScriptableObject],
        fields: {
            Sprunki: null
        }
    });
    /*MCGH.Imported.SprunkiStoreConfigs end.*/

    /*V01CardPopup start.*/
    Bridge.define("V01CardPopup", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                ClickTime: 0,
                DenyTime: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "V01CardPopup#init", this ); }

                    this.ClickTime = 0.45;
                    this.DenyTime = 0.4;
                }
            }
        },
        fields: {
            effect: null,
            title: null,
            cards: null,
            portraitSize: null,
            landscapeSize: null,
            portraitStep: null,
            landscapeStep: 0,
            titleHeight: 0,
            tallScale: 0,
            game: null,
            stats: null,
            expensive: null,
            affordable: null,
            chosen: 0,
            denied: 0,
            clicked: 0,
            deniedAt: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "V01CardPopup#init", this ); }

                this.portraitSize = new UnityEngine.Vector2();
                this.landscapeSize = new UnityEngine.Vector2();
                this.portraitStep = new UnityEngine.Vector2();
                this.expensive = new UnityEngine.Color();
                this.portraitSize = new pc.Vec2( 940, 1430 );
                this.landscapeSize = new pc.Vec2( 1800, 790 );
                this.portraitStep = new pc.Vec2( 460, 630 );
                this.landscapeStep = 450;
                this.titleHeight = 150;
                this.tallScale = 1.0;
                this.expensive = new pc.Color( 1.0, 0.2, 0.15, 1 );
                this.chosen = -1;
                this.denied = -1;
            }
        },
        methods: {
            /*V01CardPopup.Bind start.*/
            Bind: function (owner) {
if ( TRACE ) { TRACE( "V01CardPopup#Bind", this ); }

                var $t;
                this.game = owner;
                this.stats = System.Array.init(this.cards.length, function (){
                    return new V01CardStats();
                }, V01CardStats);
                this.affordable = System.Array.init(this.cards.length, false, System.Boolean);
                var any = false;
                for (var i = 0; i < this.cards.length; i = (i + 1) | 0) {
                    var card = this.cards[i];
                    var s = this.game.luna.CardStats(i);
                    this.stats[i] = s.$clone();
                    this.affordable[i] = System.Int64(s.price).lte(this.game.coins);
                    any = !!(any | this.affordable[i]);
                    card.icon.sprite = ($t = this.game.hud.icons)[s.id].GetComponent(UnityEngine.UI.Image).sprite;
                    this.EnlargeTall(card.icon, s.id === V01Sprunki.FunBot);
                    card.title.text = s.label;
                    card.coin.text = "x" + (System.Single.format(s.coin, "0.##") || "") + " COIN";
                    card.speed.text = "+" + (System.Single.format(s.speed, "0.##") || "") + " SPEED";
                    card.price.text = s.price > 0 ? "<sprite=0> " + (V01HuntHUD.Amount(System.Int64(s.price)) || "") : "FREE";
                    card.flash.color = new pc.Color( 1, 1, 1, 0 );
                    var index = { v : i };
                    card.button.onClick.AddListener((function ($me, index) {
                        return Bridge.fn.bind($me, function () {
                            this.Pick(index.v);
                        });
                    })(this, index));
                }
                // Never trap the player: with too little money for every card, all stay open.
                for (var i1 = 0; i1 < this.cards.length; i1 = (i1 + 1) | 0) {
                    if (!any) {
                        this.affordable[i1] = true;
                    }
                    if (!this.affordable[i1]) {
                        this.cards[i1].price.color = this.expensive.$clone();
                    }
                }
            },
            /*V01CardPopup.Bind end.*/

            /*V01CardPopup.EnlargeTall start.*/
            EnlargeTall: function (icon, tall) {
if ( TRACE ) { TRACE( "V01CardPopup#EnlargeTall", this ); }

                if (!tall) {
                    return;
                }
                var area = icon.rectTransform;
                var extra = area.sizeDelta.y * (this.tallScale - 1);
                area.sizeDelta = area.sizeDelta.$clone().scale( this.tallScale );
                area.anchoredPosition = area.anchoredPosition.$clone().add( pc.Vec2.UP.clone().scale( (extra * 0.5) ) );
            },
            /*V01CardPopup.EnlargeTall end.*/

            /*V01CardPopup.Arrange start.*/
            Arrange: function (landscape) {
if ( TRACE ) { TRACE( "V01CardPopup#Arrange", this ); }

                var panel = Bridge.cast(this.transform, UnityEngine.RectTransform);
                panel.sizeDelta = landscape ? this.landscapeSize.$clone() : this.portraitSize.$clone();
                this.title.anchoredPosition = new pc.Vec2( 0, (panel.sizeDelta.y - this.titleHeight) * 0.5 );
                for (var i = 0; i < this.cards.length; i = (i + 1) | 0) {
                    var point = landscape ? new pc.Vec2( (i - (((this.cards.length - 1) | 0)) * 0.5) * this.landscapeStep, 0 ) : new pc.Vec2( (i % 2 - 0.5) * this.portraitStep.x, (0.5 - ((Bridge.Int.div(i, 2)) | 0)) * this.portraitStep.y );
                    this.cards[i].root.anchoredPosition = point.$clone().add( new pc.Vec2( pc.Vec2.UP.x, -pc.Vec2.UP.y ).scale( (this.titleHeight * 0.5) ) );
                }
            },
            /*V01CardPopup.Arrange end.*/

            /*V01CardPopup.Pick start.*/
            Pick: function (index) {
if ( TRACE ) { TRACE( "V01CardPopup#Pick", this ); }

                if (this.chosen >= 0) {
                    return;
                }
                if (!this.affordable[index]) {
                    if (this.denied >= 0) {
                        this.cards[this.denied].root.localRotation = pc.Quat.IDENTITY.clone();
                    }
                    this.denied = index;
                    this.deniedAt = UnityEngine.Time.time;
                    if (!this.game.muted) {
                        this.game.world.warning.Play();
                    }
                    return;
                }
                this.chosen = index;
                this.clicked = UnityEngine.Time.time;
                // Only the cards stay for the click animation.
                this.effect.ShowBackdrop(false);
                this.title.gameObject.SetActive(false);
                this.cards[index].root.SetAsLastSibling();
                this.game.Play(this.game.hud.popupSound);
                this.game.Pay(this.stats[index].price);
            },
            /*V01CardPopup.Pick end.*/

            /*V01CardPopup.ShakeDenied start.*/
            ShakeDenied: function () {
if ( TRACE ) { TRACE( "V01CardPopup#ShakeDenied", this ); }

                if (this.denied < 0) {
                    return;
                }
                var t = (UnityEngine.Time.time - this.deniedAt) / V01CardPopup.DenyTime;
                var angle = t < 1 ? 5.0 * (1 - t) * Math.sin(t * 30.0) : 0;
                this.cards[this.denied].root.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, angle );
                if (t >= 1) {
                    this.denied = -1;
                }
            },
            /*V01CardPopup.ShakeDenied end.*/

            /*V01CardPopup.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "V01CardPopup#Update", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.game, null)) {
                    return;
                }
                this.ShakeDenied();
                if (this.chosen < 0) {
                    // A small wave across the cards invites the first tap.
                    for (var i = 0; i < this.cards.length; i = (i + 1) | 0) {
                        this.cards[i].root.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (1 + 0.025 * Math.sin(UnityEngine.Time.time * 4 - i * 0.9)) );
                    }
                    return;
                }
                var t = Math.max(0, Math.min(1, (UnityEngine.Time.time - this.clicked) / V01CardPopup.ClickTime));
                for (var i1 = 0; i1 < this.cards.length; i1 = (i1 + 1) | 0) {
                    if (i1 !== this.chosen) {
                        this.cards[i1].root.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (1 - pc.math.smoothstep(0, 1, t * 1.6)) );
                        continue;
                    }
                    // Press in, then punch out.
                    var scale = t < 0.25 ? pc.math.lerp(1, 0.86, t / 0.25) : pc.math.lerp(0.86, 1.15, pc.math.smoothstep(0, 1, (t - 0.25) / 0.45));
                    this.cards[i1].root.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( scale );
                    var flash = t < 0.25 ? t / 0.25 : 1 - (t - 0.25) / 0.75;
                    this.cards[i1].flash.color = new pc.Color( 1, 1, 1, 0.85 * flash );
                }
                if (t < 1 || !this.game.Choosing) {
                    return;
                }
                this.effect.Close();
                this.game.ChooseCard(this.stats[this.chosen]);
            },
            /*V01CardPopup.Update end.*/


        }
    });
    /*V01CardPopup end.*/

    /*V01CardPopup+Card start.*/
    Bridge.define("V01CardPopup.Card", {
        $kind: 1002,
        fields: {
            root: null,
            button: null,
            icon: null,
            flash: null,
            title: null,
            coin: null,
            speed: null,
            price: null
        }
    });
    /*V01CardPopup+Card end.*/

    /*V01CardStats start.*/
    Bridge.define("V01CardStats", {
        $kind: 4,
        statics: {
            methods: {
                getDefaultValue: function () {
if ( TRACE ) { TRACE( "V01CardStats#getDefaultValue", this ); }
 return new V01CardStats(); }
            }
        },
        fields: {
            id: 0,
            label: null,
            coin: 0,
            speed: 0,
            price: 0
        },
        ctors: {
            ctor: function () {
if ( TRACE ) { TRACE( "V01CardStats#ctor", this ); }

                this.$initialize();
            }
        },
        methods: {
            getHashCode: function () {
if ( TRACE ) { TRACE( "V01CardStats#getHashCode", this ); }

                var h = Bridge.addHash([4463395883, this.id, this.label, this.coin, this.speed, this.price]);
                return h;
            },
            equals: function (o) {
if ( TRACE ) { TRACE( "V01CardStats#equals", this ); }

                if (!Bridge.is(o, V01CardStats)) {
                    return false;
                }
                return Bridge.equals(this.id, o.id) && Bridge.equals(this.label, o.label) && Bridge.equals(this.coin, o.coin) && Bridge.equals(this.speed, o.speed) && Bridge.equals(this.price, o.price);
            },
            $clone: function (to) {
if ( TRACE ) { TRACE( "V01CardStats#$clone", this ); }

                var s = to || new V01CardStats();
                s.id = this.id;
                s.label = this.label;
                s.coin = this.coin;
                s.speed = this.speed;
                s.price = this.price;
                return s;
            }
        }
    });
    /*V01CardStats end.*/

    /*V01Confetti start.*/
    Bridge.define("V01Confetti", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Drag: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "V01Confetti#init", this ); }

                    this.Drag = 2.4;
                }
            }
        },
        fields: {
            colors: null,
            piecesPerShot: 0,
            pieces: null,
            next: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "V01Confetti#init", this ); }

                this.piecesPerShot = 80;
            }
        },
        methods: {
            /*V01Confetti.Fire start.*/
            Fire: function () {
if ( TRACE ) { TRACE( "V01Confetti#Fire", this ); }

                if (this.pieces == null) {
                    this.Build();
                }
                this.gameObject.SetActive(true);
                // The parent canvas is always active, so its size is valid on the first frame.
                var size = Bridge.cast(this.transform.parent, UnityEngine.RectTransform).rect.size.$clone();
                for (var i = 0; i < this.piecesPerShot; i = (i + 1) | 0) {
                    var p = this.pieces[this.next];
                    this.next = (((this.next + 1) | 0)) % this.pieces.length;
                    var side = i % 2 === 0 ? -1 : 1;
                    p.from = new pc.Vec2( side * size.x * 0.52, -size.y * 0.42 );
                    p.reach = new pc.Vec2( -side * size.x * UnityEngine.Random.Range$1(0.05, 0.95), size.y * UnityEngine.Random.Range$1(0.55, 1.15) );
                    p.start = UnityEngine.Time.time + UnityEngine.Random.Range$1(0.0, 0.12);
                    p.life = UnityEngine.Random.Range$1(2.4, 3.6);
                    p.spin = UnityEngine.Random.Range$1(-260.0, 260.0);
                    p.flip = UnityEngine.Random.Range$1(5.0, 11.0);
                    p.sway = UnityEngine.Random.Range$1(0.0, 6.28);
                    p.body.sizeDelta = new pc.Vec2( UnityEngine.Random.Range$1(22.0, 36.0), UnityEngine.Random.Range$1(36.0, 56.0) );
                    p.image.color = this.colors[UnityEngine.Random.Range(0, this.colors.length)].$clone();
                }
            },
            /*V01Confetti.Fire end.*/

            /*V01Confetti.Build start.*/
            Build: function () {
if ( TRACE ) { TRACE( "V01Confetti#Build", this ); }

                var $t, $t1;
                // Room for two overlapping shots.
                this.pieces = System.Array.init(Bridge.Int.mul(this.piecesPerShot, 2), null, V01Confetti.Piece);
                for (var i = 0; i < this.pieces.length; i = (i + 1) | 0) {
                    var item = new UnityEngine.GameObject.$ctor3("Paper", UnityEngine.RectTransform);
                    item.layer = this.gameObject.layer;
                    item.transform.SetParent(this.transform, false);
                    var p = new V01Confetti.Piece();
                    p.body = Bridge.cast(item.transform, UnityEngine.RectTransform);
                    // Luna creates runtime RectTransforms anchored to the bottom left corner, Unity to the centre.
                    p.body.anchorMin = ($t = ($t1 = new pc.Vec2( 0.5, 0.5 ), p.body.pivot = $t1.$clone(), $t1), p.body.anchorMax = $t.$clone(), $t);
                    p.body.anchoredPosition = pc.Vec2.ZERO.clone();
                    p.image = item.AddComponent(UnityEngine.UI.Image);
                    p.image.raycastTarget = false;
                    p.image.enabled = false;
                    this.pieces[i] = p;
                }
            },
            /*V01Confetti.Build end.*/

            /*V01Confetti.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "V01Confetti#Update", this ); }

                var $t;
                if (this.pieces == null) {
                    return;
                }
                var fall = Bridge.cast(this.transform.parent, UnityEngine.RectTransform).rect.height * 0.42;
                var alive = false;
                $t = Bridge.getEnumerator(this.pieces);
                try {
                    while ($t.moveNext()) {
                        var p = $t.Current;
                        if (p.start < 0) {
                            continue;
                        }
                        alive = true;
                        var t = UnityEngine.Time.time - p.start;
                        if (t < 0) {
                            continue;
                        }
                        if (t >= p.life) {
                            p.start = -1;
                            p.image.enabled = false;
                            continue;
                        }
                        // Fast launch slowed by air, then a steady flutter down.
                        var launch = 1 - UnityEngine.Mathf.Exp(-2.4 * t);
                        var drop = fall * (t - launch / V01Confetti.Drag);
                        var point = p.from.$clone().add( p.reach.$clone().scale( launch ) ).add( new pc.Vec2( pc.Vec2.UP.x, -pc.Vec2.UP.y ).scale( drop ) );
                        point.x += 26 * Math.sin(t * 3 + p.sway) * launch;
                        p.body.anchoredPosition = point.$clone();
                        p.body.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, p.sway * 57 + p.spin * t );
                        p.body.localScale = new pc.Vec3( 1, Math.cos(t * p.flip + p.sway), 1 );
                        var c = p.image.color.$clone();
                        c.a = Math.max(0, Math.min(1, (p.life - t) / 0.5));
                        p.image.color = c.$clone();
                        if (!p.image.enabled) {
                            p.image.enabled = true;
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                if (!alive) {
                    this.gameObject.SetActive(false);
                }
            },
            /*V01Confetti.Update end.*/


        }
    });
    /*V01Confetti end.*/

    /*V01Confetti+Piece start.*/
    Bridge.define("V01Confetti.Piece", {
        $kind: 1002,
        fields: {
            body: null,
            image: null,
            from: null,
            reach: null,
            start: 0,
            life: 0,
            spin: 0,
            flip: 0,
            sway: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "V01Confetti.Piece#init", this ); }

                this.from = new UnityEngine.Vector2();
                this.reach = new UnityEngine.Vector2();
                this.start = -1;
            }
        }
    });
    /*V01Confetti+Piece end.*/

    /*V01GameController start.*/
    Bridge.define("V01GameController", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                GroundMask: 0,
                SolidMask: 0,
                Radius: 0,
                MorphOut: 0,
                MorphIn: 0,
                WinDelay: 0,
                TutorialOrbitDegrees: 0,
                OrenPad: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "V01GameController#init", this ); }

                    this.GroundMask = 1;
                    this.SolidMask = 257;
                    this.Radius = 0.62;
                    this.MorphOut = 0.35;
                    this.MorphIn = 0.5;
                    this.WinDelay = 0.6;
                    this.TutorialOrbitDegrees = 8.0;
                    this.OrenPad = 1;
                }
            },
            methods: {
                /*V01GameController.PlayBurst:static start.*/
                PlayBurst: function (burst, position) {
if ( TRACE ) { TRACE( "V01GameController#PlayBurst", this ); }

                    burst.Stop$2(true, UnityEngine.ParticleSystemStopBehavior.StopEmittingAndClear);
                    burst.transform.position = position.$clone().add( pc.Vec3.UP.clone().clone().scale( 2.13 ) );
                    burst.Play$1(true);
                },
                /*V01GameController.PlayBurst:static end.*/


            }
        },
        fields: {
            player: null,
            cameraRig: null,
            human: null,
            follow: null,
            nickname: null,
            playerName: null,
            shopWall: null,
            westWall: null,
            eastWall: null,
            northWall: null,
            zoneWall: null,
            groundHeight: 0,
            shopEdge: null,
            zoneEdge: null,
            parkourEdge: null,
            west: 0,
            east: 0,
            north: 0,
            safePosition: null,
            stick: null,
            hud: null,
            world: null,
            store: null,
            pads: null,
            gates: null,
            costs: null,
            zones: null,
            sound: null,
            steps: null,
            pickupSource: null,
            jumpSource: null,
            eventSource: null,
            pickup: null,
            morph: null,
            jump: null,
            home: null,
            open: null,
            death: null,
            rebirth: null,
            win: null,
            fail: null,
            dust: null,
            song: null,
            poof: null,
            morphDust: null,
            checkpointSmoke: null,
            guide: null,
            deathPoints: null,
            worldCamera: null,
            deathDisplayCamera: null,
            deathView: null,
            deathFrame: null,
            deathStart: 0,
            fallDelay: 0,
            respawnZoomStart: 0,
            leftArm: null,
            rightArm: null,
            leftForearm: null,
            rightForearm: null,
            leftRest: null,
            rightRest: null,
            leftElbowRest: null,
            rightElbowRest: null,
            posingArms: false,
            caughtAirborne: false,
            deathDrop: 0,
            standingPosition: null,
            upright: null,
            Dying: false,
            coins: System.Int64(0),
            prestige: 0,
            unlocked: 0,
            equipped: 0,
            owned: null,
            singing: false,
            muteOthers: false,
            muted: false,
            start: null,
            velocity: null,
            yaw: 0,
            pitch: 0,
            vertical: 0,
            groundTime: 0,
            jumpTime: 0,
            distance: 0,
            safety: 0,
            homeYaw: 0,
            homePitch: 0,
            homeDistance: 0,
            homePlayerRotation: null,
            lastPad: 0,
            animator: null,
            model: null,
            voice: null,
            manualSong: false,
            atMic: false,
            grounded: false,
            cameraLength: 0,
            luna: null,
            downloadPad: null,
            parkourDownloadPad: null,
            insideDownloadPad: false,
            WaitingForRetry: false,
            TutorialStep: 0,
            Choosing: false,
            Won: false,
            QuestShown: false,
            questOpen: false,
            card: null,
            cardChosen: false,
            morphSwapped: false,
            morphStart: 0,
            winAt: 0,
            morphScale: null,
            morphRotation: null,
            tutorialOrbit: null,
            guideTarget: null
        },
        props: {
            Goal: {
                get: function () {
if ( TRACE ) { TRACE( "V01GameController#Goal#get", this ); }

                    return System.Int64(100).shl(UnityEngine.Mathf.Min(24, this.prestige));
                }
            },
            Bonus: {
                get: function () {
if ( TRACE ) { TRACE( "V01GameController#Bonus#get", this ); }

                    return 1 + 0.5 * this.prestige;
                }
            },
            Area: {
                get: function () {
if ( TRACE ) { TRACE( "V01GameController#Area#get", this ); }

                    var a = 0;
                    while (a < this.unlocked && this.player.position.x > this.gates[a].position.x) {
                        a = (a + 1) | 0;
                    }
                    return a;
                }
            },
            CanCollectCoins: {
                get: function () {
if ( TRACE ) { TRACE( "V01GameController#CanCollectCoins#get", this ); }

                    return !this.Dying && !this.Locked && (this.cardChosen || this.TutorialStep === V01Tutorial.Collect || this.TutorialStep === V01Tutorial.Complete);
                }
            },
            Locked: {
                get: function () {
if ( TRACE ) { TRACE( "V01GameController#Locked#get", this ); }

                    return this.Choosing || this.Won || this.questOpen || this.morphStart >= 0;
                }
            },
            MusicEnabled: {
                get: function () {
if ( TRACE ) { TRACE( "V01GameController#MusicEnabled#get", this ); }

                    return this.manualSong || this.singing;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "V01GameController#init", this ); }

                this.shopEdge = new UnityEngine.Bounds();
                this.zoneEdge = new UnityEngine.Bounds();
                this.parkourEdge = new UnityEngine.Bounds();
                this.safePosition = new UnityEngine.Vector3();
                this.leftRest = new UnityEngine.Quaternion();
                this.rightRest = new UnityEngine.Quaternion();
                this.leftElbowRest = new UnityEngine.Quaternion();
                this.rightElbowRest = new UnityEngine.Quaternion();
                this.standingPosition = new UnityEngine.Vector3();
                this.upright = new UnityEngine.Quaternion();
                this.start = new UnityEngine.Vector3();
                this.velocity = new UnityEngine.Vector3();
                this.homePlayerRotation = new UnityEngine.Quaternion();
                this.card = new V01CardStats();
                this.morphScale = new UnityEngine.Vector3();
                this.morphRotation = new UnityEngine.Quaternion();
                this.tutorialOrbit = new UnityEngine.Vector2();
                this.groundHeight = -21.13;
                this.respawnZoomStart = -1.0;
                this.owned = System.Array.init(21, false, System.Boolean);
                this.lastPad = -1;
                this.morphStart = -1;
                this.winAt = -1;
            }
        },
        methods: {
            /*V01GameController.Skin start.*/
            Skin: function (id) {
if ( TRACE ) { TRACE( "V01GameController#Skin", this ); }

                return this.store.Sprunki.getItem(((id + 1) | 0));
            },
            /*V01GameController.Skin end.*/

            /*V01GameController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "V01GameController#Start", this ); }

                var $t, $t1;
                this.start = this.player.position.$clone();
                this.homePlayerRotation = this.player.rotation.$clone();
                // Capture the scene camera in world space before orbit or collision changes it.
                var view = this.cameraRig.forward.$clone();
                this.homeYaw = Math.atan2(view.x, view.z) * UnityEngine.Mathf.Rad2Deg;
                this.homePitch = Math.max(-35.0, Math.min(Math.asin(Math.max(-1.0, Math.min(-view.y, 1.0))) * UnityEngine.Mathf.Rad2Deg, 78.0));
                this.homeDistance = Math.max(2.0, Math.min(pc.Vec3.distance( this.cameraRig.position, this.follow.position ), 15.0));
                this.shopEdge = this.shopWall.bounds;
                this.zoneEdge = this.zoneWall.bounds;
                this.parkourEdge = this.world.wall.GetComponent(UnityEngine.BoxCollider).bounds;
                this.west = this.westWall.bounds.max.x + V01GameController.Radius;
                this.east = this.eastWall.bounds.min.x - V01GameController.Radius;
                this.north = this.northWall.bounds.min.z - V01GameController.Radius;
                this.playerName.text = "Player" + UnityEngine.Random.Range(1000, 10000);
                // Free skins start unlocked. ChooseCard unlocks the picked one.
                for (var i = 0; i < this.owned.length; i = (i + 1) | 0) {
                    this.owned[i] = this.Skin(i).Price <= 0;
                }
                this.unlocked = 1;
                this.coins = System.Int64(this.luna.StartCoin);
                this.jumpTime = -2;
                this.sound.volume = ($t = ($t1 = (this.eventSource.volume = 1.0, 1.0), this.jumpSource.volume = $t1, $t1), this.pickupSource.volume = $t, $t);
                this.hud.Bind(this);
                this.world.Begin(this);
                this.Equip(-1);
                this.ReturnHome();
                this.hud.Refresh();
                this.UpdateCamera();
                this.Choosing = true;
                this.hud.ShowCards();
            },
            /*V01GameController.Start end.*/

            /*V01GameController.SpeedOf start.*/
            SpeedOf: function (id) {
if ( TRACE ) { TRACE( "V01GameController#SpeedOf", this ); }

                return this.cardChosen && id === this.card.id ? this.Skin(-1).Speed + this.card.speed : this.Skin(id).Speed;
            },
            /*V01GameController.SpeedOf end.*/

            /*V01GameController.MultiplierOf start.*/
            MultiplierOf: function (id) {
if ( TRACE ) { TRACE( "V01GameController#MultiplierOf", this ); }

                return this.cardChosen && id === this.card.id ? this.card.coin : this.Skin(id).Multiplier;
            },
            /*V01GameController.MultiplierOf end.*/

            /*V01GameController.Pay start.*/
            Pay: function (price) {
if ( TRACE ) { TRACE( "V01GameController#Pay", this ); }

                var before = this.coins;
                this.coins = System.Int64.max(System.Int64(0), this.coins.sub(System.Int64(price)));
                this.hud.Refresh();
                this.hud.CountDown(before);
            },
            /*V01GameController.Pay end.*/

            /*V01GameController.ChooseCard start.*/
            ChooseCard: function (stats) {
if ( TRACE ) { TRACE( "V01GameController#ChooseCard", this ); }

                if (!this.Choosing) {
                    return;
                }
                this.Choosing = false;
                this.card = stats.$clone();
                this.cardChosen = true;
                this.owned[this.card.id] = true;
                this.morphSwapped = false;
                this.morphStart = UnityEngine.Time.time;
                this.morphScale = this.model.transform.localScale.$clone();
                this.morphRotation = this.model.transform.localRotation.$clone();
                this.Play(this.morph);
            },
            /*V01GameController.ChooseCard end.*/

            /*V01GameController.TickMorph start.*/
            TickMorph: function () {
if ( TRACE ) { TRACE( "V01GameController#TickMorph", this ); }

                if (this.morphStart < 0) {
                    return;
                }
                var age = UnityEngine.Time.time - this.morphStart;
                if (!this.morphSwapped) {
                    var t = Math.max(0, Math.min(1, age / V01GameController.MorphOut));
                    this.model.transform.localScale = this.morphScale.$clone().clone().scale( UnityEngine.Mathf.Max(0.05, 1 - t * t) );
                    this.model.transform.localRotation = this.morphRotation.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0, 540 * t * t, 0 ) );
                    if (t < 1) {
                        return;
                    }
                    this.model.transform.localScale = this.morphScale.$clone();
                    this.model.transform.localRotation = this.morphRotation.$clone();
                    this.Equip(this.card.id);
                    this.morphSwapped = true;
                    this.morphScale = this.model.transform.localScale.$clone();
                    this.morphRotation = this.model.transform.localRotation.$clone();
                    V01GameController.PlayBurst(this.poof, this.player.position);
                    this.PlayBurstAtFeet();
                    this.hud.OnMorph();
                    this.hud.Refresh();
                }
                var grow = Math.max(0, Math.min(1, (age - V01GameController.MorphOut) / V01GameController.MorphIn));
                var back = grow - 1;
                var size = 1 + 2.7 * back * back * back + 1.7 * back * back;
                this.model.transform.localScale = this.morphScale.$clone().clone().scale( UnityEngine.Mathf.Max(0.05, size) );
                this.model.transform.localRotation = this.morphRotation.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0, -360 * (1 - grow) * (1 - grow), 0 ) );
                if (grow < 1) {
                    return;
                }
                this.model.transform.localScale = this.morphScale.$clone();
                this.model.transform.localRotation = this.morphRotation.$clone();
                this.morphStart = -1;
                this.QuestShown = true;
                this.questOpen = this.luna.TargetCoin > 0;
                this.hud.Refresh();
                if (this.questOpen) {
                    this.hud.ShowQuest();
                }
            },
            /*V01GameController.TickMorph end.*/

            /*V01GameController.StartQuest start.*/
            StartQuest: function () {
if ( TRACE ) { TRACE( "V01GameController#StartQuest", this ); }

                this.questOpen = false;
                this.hud.HideQuest();
            },
            /*V01GameController.StartQuest end.*/

            /*V01GameController.CheckWin start.*/
            CheckWin: function () {
if ( TRACE ) { TRACE( "V01GameController#CheckWin", this ); }

                if (this.Won || this.luna.TargetCoin <= 0 || this.coins.lt(System.Int64(this.luna.TargetCoin))) {
                    return;
                }
                this.Won = true;
                this.winAt = UnityEngine.Time.time + V01GameController.WinDelay;
                this.velocity = pc.Vec3.ZERO.clone();
                // The win clip is recorded much quieter than the other events.
                this.PlayOn(this.eventSource, this.win, 0.9);
                this.hud.confetti.Fire();
            },
            /*V01GameController.CheckWin end.*/

            /*V01GameController.TickWin start.*/
            TickWin: function () {
if ( TRACE ) { TRACE( "V01GameController#TickWin", this ); }

                if (this.winAt < 0 || UnityEngine.Time.time < this.winAt) {
                    return;
                }
                this.winAt = -1;
                this.hud.ShowWin();
                this.hud.confetti.Fire();
                this.luna.EndGame();
            },
            /*V01GameController.TickWin end.*/

            /*V01GameController.PlayOn start.*/
            PlayOn: function (source, clip, gain) {
if ( TRACE ) { TRACE( "V01GameController#PlayOn", this ); }

                if (!this.muted && clip != null) {
                    source.PlayOneShot$1(clip, gain);
                }
            },
            /*V01GameController.PlayOn end.*/

            /*V01GameController.Play start.*/
            Play: function (clip) {
if ( TRACE ) { TRACE( "V01GameController#Play", this ); }

                this.PlayOn(this.sound, clip, 0.095);
            },
            /*V01GameController.Play end.*/

            /*V01GameController.PlayEvent start.*/
            PlayEvent: function (clip) {
if ( TRACE ) { TRACE( "V01GameController#PlayEvent", this ); }

                this.PlayOn(this.eventSource, clip, 0.3);
            },
            /*V01GameController.PlayEvent end.*/

            /*V01GameController.ReturnHome start.*/
            ReturnHome: function () {
if ( TRACE ) { TRACE( "V01GameController#ReturnHome", this ); }

                this.EndDeath();
                this.MoveHome();
            },
            /*V01GameController.ReturnHome end.*/

            /*V01GameController.MoveHome start.*/
            MoveHome: function () {
if ( TRACE ) { TRACE( "V01GameController#MoveHome", this ); }

                this.ResetRespawnZoom();
                this.SetStage(false);
                this.safePosition = this.start.$clone();
                this.player.position = this.start.$clone();
                this.yaw = this.homeYaw;
                this.pitch = this.homePitch;
                this.distance = (this.cameraLength = this.homeDistance);
                this.player.rotation = this.homePlayerRotation.$clone();
                this.velocity = pc.Vec3.ZERO.clone();
                this.vertical = 0;
                this.safety = UnityEngine.Time.time + 2;
                this.world.inParkour = false;
                this.lastPad = -1;
            },
            /*V01GameController.MoveHome end.*/

            /*V01GameController.Respawn start.*/
            Respawn: function (position) {
if ( TRACE ) { TRACE( "V01GameController#Respawn", this ); }

                this.player.position = position.$clone();
                this.vertical = 0;
                this.velocity = pc.Vec3.ZERO.clone();
                this.safety = UnityEngine.Time.time + 2;
                V01GameController.PlayBurst(this.checkpointSmoke, position);
            },
            /*V01GameController.Respawn end.*/

            /*V01GameController.RecoverFromFall start.*/
            RecoverFromFall: function () {
if ( TRACE ) { TRACE( "V01GameController#RecoverFromFall", this ); }

                if (this.Dying || UnityEngine.Time.time < this.safety) {
                    return;
                }
                this.PlayEvent(this.death);
                this.ReturnHome();
                V01GameController.PlayBurst(this.poof, this.player.position);
                this.hud.Notice("Back to safety!");
            },
            /*V01GameController.RecoverFromFall end.*/

            /*V01GameController.Caught start.*/
            Caught: function () {
if ( TRACE ) { TRACE( "V01GameController#Caught", this ); }

                var $t;
                if (this.Dying || this.Locked || UnityEngine.Time.time < this.safety) {
                    return;
                }
                this.ResetRespawnZoom();
                this.Dying = true;
                this.deathStart = UnityEngine.Time.time;
                this.upright = this.model.transform.localRotation.$clone();
                this.standingPosition = this.model.transform.localPosition.$clone();
                // Original Movement -> Death transition exits at 0.79094 of the cycle.
                var phase = UnityEngine.Component.op_Inequality(this.animator, null) ? this.animator.GetCurrentAnimatorStateInfo(0).normalizedTime : 0;
                this.caughtAirborne = !this.grounded;
                var running = this.velocity.lengthSq() > 1;
                var cycle = running ? 0.566667 : 2.0;
                var latestFall = this.equipped < 0 ? 1.0 : 0.68;
                this.fallDelay = UnityEngine.Mathf.Min(latestFall, ($t = 0.790940762 - phase, $t - Math.floor($t / 1.0) * 1.0) * cycle);
                // Running stops before the human starts to sink (about 0.8 s in the capture).
                if (this.equipped < 0 && running) {
                    this.fallDelay = 0.81;
                }
                this.velocity = pc.Vec3.ZERO.clone();
                this.jumpTime = -2;
                this.dust.Stop();
                if (UnityEngine.Component.op_Inequality(this.animator, null)) {
                    this.animator.SetFloat$1("Speed", 0);
                    this.animator.SetBool$1("Jump", this.caughtAirborne);
                }
                this.PlayEvent(this.death);
                this.ShowDeath(0);
            },
            /*V01GameController.Caught end.*/

            /*V01GameController.ShowDeath start.*/
            ShowDeath: function (elapsed) {
if ( TRACE ) { TRACE( "V01GameController#ShowDeath", this ); }

                if (this.deathFrame == null || this.deathFrame.width !== UnityEngine.Screen.width || this.deathFrame.height !== UnityEngine.Screen.height) {
                    this.ReleaseDeathFrame();
                    this.deathFrame = new UnityEngine.RenderTexture.$ctor1(UnityEngine.Screen.width, UnityEngine.Screen.height, 24);
                    this.deathFrame.Create();
                    // Keep Display 1 active while the world feeds the grayscale HUD layer.
                    this.deathDisplayCamera.gameObject.SetActive(true);
                    this.worldCamera.targetTexture = this.deathFrame;
                    this.deathView.texture = this.deathFrame;
                    this.deathView.gameObject.SetActive(true);
                }
                this.deathView.material.SetFloat$1("_Amount", Math.max(0, Math.min(1, elapsed)));
                var age = elapsed - this.fallDelay;
                if (this.equipped < 0) {
                    // A mid-jump catch lands upright and stays there until respawn.
                    if (this.caughtAirborne) {
                        return;
                    }
                    this.deathDrop = pc.math.smoothstep(0, 1, Math.max(0, Math.min(1, age / 0.3)));
                    this.model.transform.localPosition = this.standingPosition.$clone().add( pc.Vec3.DOWN.clone().clone().scale( (1.82 * this.deathDrop) ) );
                } else {
                    var t = pc.math.smoothstep(0, 1, Math.max(0, Math.min(1, age / 0.4166667)));
                    this.model.transform.localRotation = this.upright.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 73.823 * t, -42.531 * t, -49.422 * t ) );
                }
            },
            /*V01GameController.ShowDeath end.*/

            /*V01GameController.PoseDeathArms start.*/
            PoseDeathArms: function () {
if ( TRACE ) { TRACE( "V01GameController#PoseDeathArms", this ); }

                if (!this.posingArms) {
                    if (UnityEngine.Component.op_Equality(this.leftArm, null) || UnityEngine.Component.op_Equality(this.rightArm, null) || UnityEngine.Component.op_Equality(this.leftForearm, null) || UnityEngine.Component.op_Equality(this.rightForearm, null)) {
                        return;
                    }
                    this.leftRest = this.leftArm.localRotation.$clone();
                    this.rightRest = this.rightArm.localRotation.$clone();
                    this.leftElbowRest = this.leftForearm.localRotation.$clone();
                    this.rightElbowRest = this.rightForearm.localRotation.$clone();
                    this.posingArms = true;
                }
                var axis = this.human.forward.$clone();
                this.leftArm.localRotation = this.leftRest.$clone();
                this.rightArm.localRotation = this.rightRest.$clone();
                this.leftArm.rotation = new pc.Quat().setFromAxisAngle( axis, -49.0 * this.deathDrop ).clone().mul( this.leftArm.rotation );
                this.rightArm.rotation = new pc.Quat().setFromAxisAngle( axis, 49.0 * this.deathDrop ).clone().mul( this.rightArm.rotation );
                this.leftForearm.localRotation = this.leftElbowRest.$clone();
                this.rightForearm.localRotation = this.rightElbowRest.$clone();
                this.leftForearm.rotation = new pc.Quat().setFromAxisAngle( this.human.up, 78.0 * this.deathDrop ).clone().mul( this.leftForearm.rotation );
                this.rightForearm.rotation = new pc.Quat().setFromAxisAngle( this.human.up, -78.0 * this.deathDrop ).clone().mul( this.rightForearm.rotation );
            },
            /*V01GameController.PoseDeathArms end.*/

            /*V01GameController.ReleaseDeathFrame start.*/
            ReleaseDeathFrame: function () {
if ( TRACE ) { TRACE( "V01GameController#ReleaseDeathFrame", this ); }

                if (this.deathFrame == null) {
                    return;
                }
                this.worldCamera.targetTexture = null;
                this.deathDisplayCamera.gameObject.SetActive(false);
                this.worldCamera.ResetAspect();
                this.deathView.texture = null;
                this.deathView.gameObject.SetActive(false);
                this.deathFrame.Release();
                UnityEngine.Object.Destroy(this.deathFrame);
                this.deathFrame = null;
            },
            /*V01GameController.ReleaseDeathFrame end.*/

            /*V01GameController.EndDeath start.*/
            EndDeath: function () {
if ( TRACE ) { TRACE( "V01GameController#EndDeath", this ); }

                if (!this.Dying) {
                    return;
                }
                this.Dying = false;
                if (this.caughtAirborne && UnityEngine.Component.op_Inequality(this.animator, null)) {
                    this.animator.SetBool$1("Jump", false);
                }
                this.caughtAirborne = false;
                this.vertical = 0;
                this.deathDrop = 0;
                if (this.posingArms) {
                    this.leftArm.localRotation = this.leftRest.$clone();
                    this.rightArm.localRotation = this.rightRest.$clone();
                    this.leftForearm.localRotation = this.leftElbowRest.$clone();
                    this.rightForearm.localRotation = this.rightElbowRest.$clone();
                    this.posingArms = false;
                }
                this.model.transform.localRotation = this.upright.$clone();
                this.model.transform.localPosition = this.standingPosition.$clone();
                this.ReleaseDeathFrame();
            },
            /*V01GameController.EndDeath end.*/

            /*V01GameController.ResetRespawnZoom start.*/
            ResetRespawnZoom: function () {
if ( TRACE ) { TRACE( "V01GameController#ResetRespawnZoom", this ); }

                this.respawnZoomStart = -1;
            },
            /*V01GameController.ResetRespawnZoom end.*/

            /*V01GameController.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "V01GameController#OnDisable", this ); }

                this.EndDeath();
                this.ResetRespawnZoom();
            },
            /*V01GameController.OnDisable end.*/

            /*V01GameController.TickDeath start.*/
            TickDeath: function () {
if ( TRACE ) { TRACE( "V01GameController#TickDeath", this ); }

                var elapsed = UnityEngine.Time.time - this.deathStart;
                if (!this.grounded) {
                    // Keep gravity and floor contact, without movement, gates or pad triggers.
                    var dt = UnityEngine.Mathf.Min(0.1, UnityEngine.Time.deltaTime);
                    var stepsCount = UnityEngine.Mathf.Max(1, Math.ceil(dt / 0.016));
                    var pos = this.player.position.$clone();
                    for (var i = 0; i < stepsCount && !this.grounded; i = (i + 1) | 0) {
                        pos = this.IntegrateVertical(pos.$clone(), dt / stepsCount);
                    }
                    this.player.position = pos.$clone();
                    if (this.grounded && UnityEngine.Component.op_Inequality(this.animator, null)) {
                        this.animator.SetBool$1("Jump", false);
                    }
                }
                if (elapsed < 1.5) {
                    this.ShowDeath(elapsed);
                    return;
                }
                this.ShowDeath(1.5);
                this.WaitingForRetry = true;
                this.hud.ShowLoss();
            },
            /*V01GameController.TickDeath end.*/

            /*V01GameController.Retry start.*/
            Retry: function () {
if ( TRACE ) { TRACE( "V01GameController#Retry", this ); }

                if (!this.WaitingForRetry) {
                    return;
                }
                this.WaitingForRetry = false;
                this.hud.HideLoss();
                this.EndDeath();
                if (this.equipped >= 0) {
                    this.SetMusic(false);
                    this.hud.HideMusicHint();
                    this.hud.Refresh();
                }
                this.safePosition = this.deathPoints[UnityEngine.Random.Range(0, this.deathPoints.length)].position.$clone();
                this.player.position = this.safePosition.$clone();
                this.grounded = true;
                this.lastPad = -1;
                this.safety = UnityEngine.Time.time + 2;
                this.respawnZoomStart = UnityEngine.Time.time;
                V01GameController.PlayBurst(this.poof, this.player.position);
            },
            /*V01GameController.Retry end.*/

            /*V01GameController.Jump start.*/
            Jump: function () {
if ( TRACE ) { TRACE( "V01GameController#Jump", this ); }

                if (!this.Dying && !this.Locked) {
                    this.jumpTime = UnityEngine.Time.time;
                }
            },
            /*V01GameController.Jump end.*/

            /*V01GameController.Orbit start.*/
            Orbit: function (delta) {
if ( TRACE ) { TRACE( "V01GameController#Orbit", this ); }

                var scale = 75.0 / UnityEngine.Mathf.Max(400, UnityEngine.Screen.height);
                var oldPitch = this.pitch;
                this.yaw += delta.x * scale;
                this.pitch = Math.max(-35, Math.min(this.pitch - delta.y * scale, 78));
                if (this.TutorialStep === V01Tutorial.RotateCamera && !this.Dying && this.hud.tutorialCaption.gameObject.activeInHierarchy) {
                    this.tutorialOrbit = this.tutorialOrbit.$clone().add( new pc.Vec2( delta.x * scale, this.pitch - oldPitch ) );
                    if (this.tutorialOrbit.lengthSq() >= 64.0) {
                        this.TutorialStep = V01Tutorial.Move;
                    }
                }
            },
            /*V01GameController.Orbit end.*/

            /*V01GameController.Move start.*/
            Move: function (dt) {
if ( TRACE ) { TRACE( "V01GameController#Move", this ); }

                var input = this.stick.Move.$clone();
                if (this.TutorialStep === V01Tutorial.Move && this.stick.HasMoved) {
                    this.TutorialStep = this.cardChosen ? V01Tutorial.Collect : V01Tutorial.Skin;
                }
                if (UnityEngine.Input.GetKey(UnityEngine.KeyCode.W) || UnityEngine.Input.GetKey(UnityEngine.KeyCode.UpArrow)) {
                    input.y++;
                }
                if (UnityEngine.Input.GetKey(UnityEngine.KeyCode.S) || UnityEngine.Input.GetKey(UnityEngine.KeyCode.DownArrow)) {
                    input.y--;
                }
                if (UnityEngine.Input.GetKey(UnityEngine.KeyCode.A) || UnityEngine.Input.GetKey(UnityEngine.KeyCode.LeftArrow)) {
                    input.x--;
                }
                if (UnityEngine.Input.GetKey(UnityEngine.KeyCode.D) || UnityEngine.Input.GetKey(UnityEngine.KeyCode.RightArrow)) {
                    input.x++;
                }
                if (UnityEngine.Input.GetKeyDown(UnityEngine.KeyCode.Space)) {
                    this.Jump();
                }
                this.distance = Math.max(2, Math.min(this.distance - UnityEngine.Input.GetAxis("Mouse ScrollWheel") * 5, 15));
                if (this.Locked) {
                    input = pc.Vec2.ZERO.clone();
                }
                input = pc.Vec2.lengthClamp( input, 1 );
                var direction = new pc.Quat().setFromEulerAngles_Unity( 0, this.yaw, 0 ).transformVector( new pc.Vec3( input.x, 0, input.y ) );
                var speed = this.world.inParkour ? 15 : this.SpeedOf(this.equipped);
                this.velocity = new pc.Vec3().lerp( this.velocity, direction.$clone().clone().scale( speed ), 1 - UnityEngine.Mathf.Exp(-15 * dt) );
                if (input.lengthSq() > 0.01) {
                    this.player.rotation = new pc.Quat().slerpUnclamped( this.player.rotation, new pc.Quat().lookRotation( direction, pc.Vec3.UP ), pc.math.clamp( 1 - UnityEngine.Mathf.Exp(-12 * dt), 0, 1 ) );

                }
                if (UnityEngine.Time.time - this.jumpTime < 0.15 && (this.grounded || UnityEngine.Time.time - this.groundTime < 0.12)) {
                    this.vertical = 20;
                    this.jumpTime = -2;
                    this.groundTime = -2;
                    this.grounded = false;
                    this.PlayOn(this.jumpSource, this.jump, 0.6);
                }
                var stepsCount = UnityEngine.Mathf.Max(1, Math.ceil(UnityEngine.Mathf.Max(this.velocity.length(), Math.abs(this.vertical)) * dt / 0.45));
                for (var i = 0; i < stepsCount; i = (i + 1) | 0) {
                    this.Integrate(dt / stepsCount);
                }
                var running = this.velocity.lengthSq() > 1 && this.grounded;
                if (running && !this.dust.isPlaying) {
                    this.dust.Play();
                }
                if (!running && this.dust.isPlaying) {
                    this.dust.Stop();
                }
                if (UnityEngine.Component.op_Inequality(this.animator, null)) {
                    this.animator.SetFloat$1("Speed", Math.max(0, Math.min(1, this.velocity.length() / speed)));
                    this.animator.SetBool$1("Jump", !this.grounded);
                    this.animator.SetFloat$1("Song", this.singing ? 1 : 0);
                }
            },
            /*V01GameController.Move end.*/

            /*V01GameController.BlockingNormal start.*/
            BlockingNormal: function (pos, delta) {
if ( TRACE ) { TRACE( "V01GameController#BlockingNormal", this ); }

                var length = delta.length();
                if (length < 0.0001) {
                    return pc.Vec3.ZERO.clone();
                }
                var dir = delta.$clone().scale( 1.0 / ( length ) );
                var side = new pc.Vec3( dir.z, 0, -dir.x ).clone().scale( 0.44 );
                var feet = pos.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.85 ) );
                for (var i = 0; i < 4; i = (i + 1) | 0) {
                    var origin = i === 0 ? feet.$clone() : i === 1 ? pos.$clone().add( pc.Vec3.UP.clone().clone().scale( 1.85 ) ) : i === 2 ? feet.$clone().add( side ) : feet.$clone().sub( side );
                    var hit = { v : new UnityEngine.RaycastHit() };
                    if (!UnityEngine.Physics.Raycast$3(origin, dir, hit, length + (i < 2 ? V01GameController.Radius : 0.43), V01GameController.SolidMask)) {
                        continue;
                    }
                    var n = hit.v.normal.$clone();
                    n.y = 0;
                    if (n.lengthSq() > 0.1 && n.dot( dir ) < -0.001) {
                        return n.clone().normalize().$clone();
                    }
                }
                return pc.Vec3.ZERO.clone();
            },
            /*V01GameController.BlockingNormal end.*/

            /*V01GameController.KeepOutside start.*/
            KeepOutside: function (from, to, edge) {
if ( TRACE ) { TRACE( "V01GameController#KeepOutside", this ); }

                var left = edge.min.x - V01GameController.Radius, right = edge.max.x + V01GameController.Radius;
                var front = edge.max.z + V01GameController.Radius, back = edge.min.z - V01GameController.Radius;
                if (to.x <= left || to.x >= right || to.z >= front || to.z <= back) {
                    return to.$clone();
                }
                // Transform roundoff can put a sliding player just inside the edge.
                // Push out locally instead of returning to a distant takeoff point.
                var nearest = UnityEngine.Mathf.Min(UnityEngine.Mathf.Min(front - from.z, from.z - back), UnityEngine.Mathf.Min(from.x - left, right - from.x));
                if (front - from.z <= nearest + 0.001) {
                    to.z = front + 0.002;
                } else {
                    if (from.x - left <= nearest + 0.001) {
                        to.x = left - 0.002;
                    } else {
                        if (right - from.x <= nearest + 0.001) {
                            to.x = right + 0.002;
                        } else {
                            to.z = back - 0.002;
                        }
                    }
                }
                return to.$clone();
            },
            /*V01GameController.KeepOutside end.*/

            /*V01GameController.Integrate start.*/
            Integrate: function (dt) {
if ( TRACE ) { TRACE( "V01GameController#Integrate", this ); }

                var pos = this.player.position.$clone();
                var delta = this.velocity.$clone().clone().scale( dt );
                var normal = this.BlockingNormal(pos.$clone(), delta.$clone());
                if (normal.lengthSq() > 0.1) {
                    delta = pc.Vec3.projectOnPlane( delta, normal );
                    if (this.BlockingNormal(pos.$clone(), delta.$clone()).lengthSq() > 0.1) {
                        delta = pc.Vec3.ZERO.clone();
                    }
                }
                var from = pos.$clone();
                pos = this.KeepOutside(from.$clone(), from.$clone().add( delta ), this.shopEdge);
                pos = this.KeepOutside(from.$clone(), pos.$clone(), this.zoneEdge);
                pos = this.KeepOutside(from.$clone(), pos.$clone(), this.parkourEdge);
                pos.x = Math.max(this.west, Math.min(pos.x, this.east));
                // Close the route behind the left end of the Parkour wall.
                pos.z = Math.max(this.shopEdge.max.z + V01GameController.Radius, Math.min(pos.z, this.north));
                // The second gate is a permanent boundary, including while jumping.
                pos.x = UnityEngine.Mathf.Min(pos.x, this.gates[1].position.x - 3.85);
                pos = this.IntegrateVertical(pos.$clone(), dt);
                if (!this.world.inParkour && pos.z > 20 && pos.y < this.groundHeight - 1.0) {
                    pos = this.safePosition.$clone();
                    this.vertical = 0;
                    this.velocity = pc.Vec3.ZERO.clone();
                }
                this.player.position = pos.$clone();
                // Check each movement substep so fast skins cannot skip the pad.
                var onDownload = this.downloadPad.bounds.containsPoint( pos.$clone() ) || this.parkourDownloadPad.bounds.containsPoint( pos.$clone() );
                if (onDownload && !this.insideDownloadPad) {
                    this.insideDownloadPad = true;
                    this.luna.EnterDownloadPad();
                } else if (!onDownload) {
                    this.insideDownloadPad = false;
                }
                this.CheckPad();
            },
            /*V01GameController.Integrate end.*/

            /*V01GameController.IntegrateVertical start.*/
            IntegrateVertical: function (pos, dt) {
if ( TRACE ) { TRACE( "V01GameController#IntegrateVertical", this ); }

                var hit = { v : new UnityEngine.RaycastHit() };
                this.vertical = UnityEngine.Mathf.Max(-80, this.vertical - 45 * dt);
                var dy = this.vertical * dt;
                if (this.vertical <= 0 && UnityEngine.Physics.Raycast$3(pos.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.75 ) ), pc.Vec3.DOWN.clone(), hit, 0.79 - dy, V01GameController.GroundMask) && hit.v.normal.y > 0.45) {
                    pos.y = hit.v.point.y;
                    this.vertical = 0;
                    this.grounded = true;
                    this.groundTime = UnityEngine.Time.time;
                    if (!this.Dying) {
                        this.world.TouchGround(hit.v.collider);
                        if (!this.world.inParkour && pos.z > 20 && pos.y >= this.groundHeight - 0.2) {
                            this.safePosition = pos.$clone();
                        }
                    }
                } else {
                    pos.y += dy;
                    this.grounded = false;
                }
                return pos.$clone();
            },
            /*V01GameController.IntegrateVertical end.*/

            /*V01GameController.UpdateCamera start.*/
            UpdateCamera: function () {
if ( TRACE ) { TRACE( "V01GameController#UpdateCamera", this ); }

                var zoomDistance = this.distance;
                if (this.respawnZoomStart >= 0) {
                    var age = UnityEngine.Time.time - this.respawnZoomStart;
                    if (age >= 1.4) {
                        this.ResetRespawnZoom();
                    } else {
                        var approach = age < 1.0 ? age : UnityEngine.Mathf.Exp(-12.0 * (age - 1.0));
                        zoomDistance = this.distance * (1.0 - 0.415 * approach);
                    }
                }
                var rot = new pc.Quat().setFromEulerAngles_Unity( this.pitch, this.yaw, 0 );
                var pivot = this.follow.position.$clone();
                var hit = { v : new UnityEngine.RaycastHit() };
                var back = rot.transformVector( new pc.Vec3( 0, 0, -1 ) );
                var length = this.distance;
                // Check both sides of the near plane when orbiting by a wall.
                var side = rot.transformVector( pc.Vec3.RIGHT.clone() ).clone().scale( 0.32 );
                for (var i = -1; i <= 1; i = (i + 1) | 0) {
                    if (UnityEngine.Physics.Raycast$3(pivot.$clone().add( side.$clone().clone().scale( i ) ), back, hit, this.distance, V01GameController.SolidMask)) {
                        length = UnityEngine.Mathf.Min(length, UnityEngine.Mathf.Max(0.45, hit.v.distance - 0.4));
                    }
                }
                // Bosses can pass through the view. Only solid terrain shortens the boom.
                this.cameraLength = UnityEngine.Mathf.Min(length, UnityEngine.Mathf.MoveTowards(this.cameraLength, length, UnityEngine.Time.deltaTime * 15));
                if (this.nickname.activeSelf !== (this.cameraLength > 9.0)) {
                    this.nickname.SetActive(this.cameraLength > 9.0);
                }
                this.cameraRig.position = pivot.$clone().add( back.$clone().clone().scale( UnityEngine.Mathf.Min(this.cameraLength, zoomDistance) ) );
                this.cameraRig.rotation = rot.$clone();
            },
            /*V01GameController.UpdateCamera end.*/

            /*V01GameController.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "V01GameController#LateUpdate", this ); }

                if (this.Dying && this.deathDrop > 0) {
                    this.PoseDeathArms();
                }
                this.TickMorph();
                this.UpdateCamera();
                this.world.FaceSigns();
                this.hud.UpdateHints();
            },
            /*V01GameController.LateUpdate end.*/

            /*V01GameController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "V01GameController#Update", this ); }

                if (this.Dying) {
                    if (!this.WaitingForRetry) {
                        this.TickDeath();
                    }
                } else {
                    this.Move(UnityEngine.Mathf.Min(0.1, UnityEngine.Time.deltaTime));
                }
                this.world.Tick();
                if (!this.Dying) {
                    this.CheckPad();
                }
                this.TickWin();
                this.UpdateGuide();
                this.voice.Tick(this.singing, false);
            },
            /*V01GameController.Update end.*/

            /*V01GameController.CheckPad start.*/
            CheckPad: function () {
if ( TRACE ) { TRACE( "V01GameController#CheckPad", this ); }

                var near = -1;
                for (var i = 0; i < this.pads.length; i = (i + 1) | 0) {
                    var d = this.player.position.$clone().sub( this.pads[i].position );
                    if (Math.abs(d.x) < 1.92 && Math.abs(d.z) < 1.97 && Math.abs(d.y) < 1.6) {
                        near = i;
                        break;
                    }
                }
                if (near >= 0 && near !== this.lastPad) {
                    this.UsePad(near);
                }
                this.lastPad = near;
            },
            /*V01GameController.CheckPad end.*/

            /*V01GameController.UpdateGuide start.*/
            UpdateGuide: function () {
if ( TRACE ) { TRACE( "V01GameController#UpdateGuide", this ); }

                var $t, $t1;
                this.guideTarget = null;
                if (!this.Dying && !this.Locked && !this.world.inParkour) {
                    if (this.TutorialStep === V01Tutorial.Skin) {
                        this.guideTarget = this.pads[V01GameController.OrenPad];
                    } else {
                        if (this.TutorialStep === V01Tutorial.Collect) {
                            var nearest = 3.40282347E+38;
                            $t = Bridge.getEnumerator(($t1 = this.world.zones)[this.Area].crystals);
                            try {
                                while ($t.moveNext()) {
                                    var coin = $t.Current;
                                    if (!coin.gameObject.activeInHierarchy) {
                                        continue;
                                    }
                                    var distanceSquared = (coin.position.$clone().sub( this.player.position )).lengthSq();
                                    if (distanceSquared >= nearest) {
                                        continue;
                                    }
                                    nearest = distanceSquared;
                                    this.guideTarget = coin;
                                }
                            } finally {
                                if (Bridge.is($t, System.IDisposable)) {
                                    $t.System$IDisposable$Dispose();
                                }
                            }
                        }
                    }
                }
                this.guide.enabled = UnityEngine.Component.op_Inequality(this.guideTarget, null);
                if (!this.guide.enabled) {
                    return;
                }
                var end = this.guideTarget.position.$clone();
                end.y = this.player.position.y + 0.55;
                var origin = this.player.position.$clone().add( pc.Vec3.UP.clone().clone().scale( 0.52 ) );
                // Luna culls the renderer by its transform even with world-space endpoints.
                this.guide.transform.position = origin.$clone();
                this.guide.SetPosition(0, origin);
                this.guide.SetPosition(1, end);
            },
            /*V01GameController.UpdateGuide end.*/

            /*V01GameController.RewardFor start.*/
            RewardFor: function (value) {
if ( TRACE ) { TRACE( "V01GameController#RewardFor", this ); }

                return Bridge.Int.clip64(UnityEngine.Mathf.Max(1, Math.round(value * this.MultiplierOf(this.equipped) * this.Bonus)));
            },
            /*V01GameController.RewardFor end.*/

            /*V01GameController.Credit start.*/
            Credit: function (add) {
if ( TRACE ) { TRACE( "V01GameController#Credit", this ); }

                this.coins = this.coins.add(add);
                this.hud.Refresh();
                this.CheckWin();
            },
            /*V01GameController.Credit end.*/

            /*V01GameController.Earn start.*/
            Earn: function (value) {
if ( TRACE ) { TRACE( "V01GameController#Earn", this ); }

                var add = this.RewardFor(value);
                // Collecting early also finishes the camera and move hints.
                if (this.TutorialStep !== V01Tutorial.Complete) {
                    this.TutorialStep = V01Tutorial.Complete;
                    this.hud.ShowMusicHint();
                }
                this.luna.CoinCollected();
                this.Credit(add);
                this.PlayOn(this.pickupSource, this.pickup, 0.084);
                this.hud.Gain(add);
            },
            /*V01GameController.Earn end.*/

            /*V01GameController.UsePad start.*/
            UsePad: function (id) {
if ( TRACE ) { TRACE( "V01GameController#UsePad", this ); }

                if (!this.owned[id]) {
                    // Paid skins only unlock from the cards, coins are never spent.
                    this.hud.ShowLocked();
                    return;
                }
                if (id !== this.equipped) {
                    this.Equip(id);
                    if (this.TutorialStep !== V01Tutorial.Complete) {
                        this.TutorialStep = V01Tutorial.Collect;
                    }
                    this.Play(this.morph);
                    this.PlayBurstAtFeet();
                    this.hud.OnMorph();
                }
                this.hud.Refresh();
            },
            /*V01GameController.UsePad end.*/

            /*V01GameController.PlayBurstAtFeet start.*/
            PlayBurstAtFeet: function () {
if ( TRACE ) { TRACE( "V01GameController#PlayBurstAtFeet", this ); }

                if (this.morphDust.isPlaying) {
                    this.morphDust.Stop$2(true, UnityEngine.ParticleSystemStopBehavior.StopEmittingAndClear);
                }
                this.morphDust.Play$1(true);
            },
            /*V01GameController.PlayBurstAtFeet end.*/

            /*V01GameController.Equip start.*/
            Equip: function (id) {
if ( TRACE ) { TRACE( "V01GameController#Equip", this ); }

                if (this.voice != null) {
                    this.voice.Tick(false, false);
                }
                if (UnityEngine.GameObject.op_Inequality(this.model, null) && UnityEngine.GameObject.op_Inequality(this.model, this.human.gameObject)) {
                    UnityEngine.MonoBehaviour.Destroy(this.model);
                }
                this.equipped = id;
                this.human.gameObject.SetActive(id < 0);
                this.model = this.human.gameObject;
                if (id >= 0) {
                    this.model = UnityEngine.Object.Instantiate(UnityEngine.GameObject, this.Skin(id).Morph, this.player);
                    this.model.transform.localPosition = pc.Vec3.ZERO.clone();
                    this.model.transform.localRotation = pc.Quat.IDENTITY.clone();
                    this.model.transform.localScale = new pc.Vec3( 1, 1, 1 );
                    this.model.SetActive(true);
                }
                this.animator = this.model.GetComponentInChildren(UnityEngine.Animator);
                this.voice = new V01HuntVoice(id < 0 ? System.Array.init(0, null, UnityEngine.AudioSource) : this.model.GetComponentsInChildren(UnityEngine.AudioSource));
                this.ApplySong(this.manualSong && this.voice.HasClip);
            },
            /*V01GameController.Equip end.*/

            /*V01GameController.SetStage start.*/
            SetStage: function (active) {
if ( TRACE ) { TRACE( "V01GameController#SetStage", this ); }

                if (active === this.atMic) {
                    return;
                }
                this.atMic = active;

                this.ApplySong(this.manualSong || (active && this.voice.HasClip));
            },
            /*V01GameController.SetStage end.*/

            /*V01GameController.SetMusic start.*/
            SetMusic: function (on) {
if ( TRACE ) { TRACE( "V01GameController#SetMusic", this ); }

                this.manualSong = on;
                this.ApplySong(on && this.voice.HasClip);
            },
            /*V01GameController.SetMusic end.*/

            /*V01GameController.ApplySong start.*/
            ApplySong: function (on) {
if ( TRACE ) { TRACE( "V01GameController#ApplySong", this ); }

                this.singing = on;
                this.hud.ShowSong(this.MusicEnabled);
                if (on) {
                    this.song.Play();
                } else {
                    this.song.Stop$2(true, UnityEngine.ParticleSystemStopBehavior.StopEmittingAndClear);
                    this.voice.Tick(false, false);
                }
            },
            /*V01GameController.ApplySong end.*/


        }
    });
    /*V01GameController end.*/

    /*V01GameplayPointer start.*/
    Bridge.define("V01GameplayPointer", {
        inherits: [UnityEngine.MonoBehaviour,UnityEngine.EventSystems.IPointerDownHandler,UnityEngine.EventSystems.IPointerUpHandler,UnityEngine.EventSystems.IDragHandler],
        fields: {
            game: null,
            pad: null,
            thumb: null,
            jump: false,
            finger: 0,
            Move: null,
            HasMoved: false
        },
        alias: [
            "OnPointerDown", "UnityEngine$EventSystems$IPointerDownHandler$OnPointerDown",
            "OnDrag", "UnityEngine$EventSystems$IDragHandler$OnDrag",
            "OnPointerUp", "UnityEngine$EventSystems$IPointerUpHandler$OnPointerUp"
        ],
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "V01GameplayPointer#init", this ); }

                this.Move = new UnityEngine.Vector2();
                this.finger = -999;
            }
        },
        methods: {
            /*V01GameplayPointer.OnPointerDown start.*/
            OnPointerDown: function (e) {
if ( TRACE ) { TRACE( "V01GameplayPointer#OnPointerDown", this ); }

                if (this.finger !== -999) {
                    return;
                }
                this.finger = e.pointerId;
                if (this.jump) {
                    this.game.Jump();
                    return;
                }
                if (UnityEngine.Component.op_Inequality(this.pad, null)) {
                    this.UpdateStick(e);
                }
            },
            /*V01GameplayPointer.OnPointerDown end.*/

            /*V01GameplayPointer.OnDrag start.*/
            OnDrag: function (e) {
if ( TRACE ) { TRACE( "V01GameplayPointer#OnDrag", this ); }

                if (e.pointerId !== this.finger || this.jump) {
                    return;
                }
                if (UnityEngine.Component.op_Equality(this.pad, null)) {
                    this.game.Orbit(e.delta);
                    return;
                }
                this.UpdateStick(e);
            },
            /*V01GameplayPointer.OnDrag end.*/

            /*V01GameplayPointer.UpdateStick start.*/
            UpdateStick: function (e) {
if ( TRACE ) { TRACE( "V01GameplayPointer#UpdateStick", this ); }

                var p = { v : new UnityEngine.Vector2() };
                if (!UnityEngine.RectTransformUtility.ScreenPointToLocalPointInRectangle(this.pad, e.position, null, p)) {
                    return;
                }
                var radius = this.pad.rect.width * 0.5;
                if (radius <= 0) {
                    return;
                }
                this.Move = pc.Vec2.lengthClamp( p.v.$clone().scale( 1.0 / ( radius ) ), 1 );
                if (this.Move.lengthSq() > 0.01) {
                    this.HasMoved = true;
                }
                this.thumb.anchoredPosition = this.Move.$clone().scale( radius );
            },
            /*V01GameplayPointer.UpdateStick end.*/

            /*V01GameplayPointer.OnPointerUp start.*/
            OnPointerUp: function (e) {
if ( TRACE ) { TRACE( "V01GameplayPointer#OnPointerUp", this ); }

                if (this.finger === e.pointerId) {
                    this.Release();
                }
            },
            /*V01GameplayPointer.OnPointerUp end.*/

            /*V01GameplayPointer.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "V01GameplayPointer#OnDisable", this ); }

                this.Release();
            },
            /*V01GameplayPointer.OnDisable end.*/

            /*V01GameplayPointer.Release start.*/
            Release: function () {
if ( TRACE ) { TRACE( "V01GameplayPointer#Release", this ); }

                this.finger = -999;
                this.Move = pc.Vec2.ZERO.clone();
                if (UnityEngine.Component.op_Inequality(this.thumb, null)) {
                    this.thumb.anchoredPosition = pc.Vec2.ZERO.clone();
                }
            },
            /*V01GameplayPointer.Release end.*/


        }
    });
    /*V01GameplayPointer end.*/

    /*V01HuntHUD start.*/
    Bridge.define("V01HuntHUD", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                CountTime: 0,
                PickupHold: 0,
                PickupFade: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#init", this ); }

                    this.CountTime = 0.45;
                    this.PickupHold = 0.5;
                    this.PickupFade = 0.3;
                }
            },
            methods: {
                /*V01HuntHUD.Amount:static start.*/
                Amount: function (n) {
if ( TRACE ) { TRACE( "V01HuntHUD#Amount", this ); }

                    if (n.gte(System.Int64(1000000000))) {
                        return (System.Single.format((n / 1E+09), "0.##") || "") + "B";
                    }
                    if (n.gte(System.Int64(1000000))) {
                        return (System.Single.format((n / 1000000.0), "0.##") || "") + "M";
                    }
                    if (n.gte(System.Int64(1000))) {
                        return (System.Single.format((n / 1000.0), "0.##") || "") + "K";
                    }
                    return Bridge.toString(n);
                },
                /*V01HuntHUD.Amount:static end.*/

                /*V01HuntHUD.Clock:static start.*/
                Clock: function (time) {
if ( TRACE ) { TRACE( "V01HuntHUD#Clock", this ); }

                    var s = UnityEngine.Mathf.Max(0, Math.ceil(time));
                    return (((Bridge.Int.div(s, 60)) | 0)) + ":" + ((s % 60 < 10 ? "0" : "") || "") + (s % 60);
                },
                /*V01HuntHUD.Clock:static end.*/


            }
        },
        fields: {
            wallet: null,
            message: null,
            spinTime: null,
            progress: null,
            icons: null,
            red: null,
            gray: null,
            yellow: null,
            prices: null,
            wheelWindow: null,
            spinReady: null,
            home: null,
            reset: null,
            spin: null,
            closeSpin: null,
            music: null,
            others: null,
            mute: null,
            offIcons: null,
            onIcons: null,
            game: null,
            multipliers: null,
            speeds: null,
            countFrom: System.Int64(0),
            countStart: 0,
            reward: null,
            popupSound: null,
            closeSound: null,
            spinnerIcon: null,
            musicHint: null,
            shortage: null,
            layout: null,
            openFrames: null,
            closeFrames: null,
            pressFrames: null,
            hintSeen: false,
            hintStart: 0,
            shortageEnd: 0,
            hintBase: null,
            rewardUntil: 0,
            pendingRewards: null,
            pickups: null,
            crystalRange: 0,
            nextPickup: 0,
            until: 0,
            lossPanel: null,
            winPanel: null,
            cardPopup: null,
            quest: null,
            confetti: null,
            hand: null,
            wallOffer: null,
            canvasRect: null,
            tutorialCaption: null,
            instruction: null,
            view: null,
            joystick: null,
            hints: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#init", this ); }

                this.hintBase = new UnityEngine.Vector2();
                this.countStart = -1;
                this.pendingRewards = new (System.Collections.Generic.Queue$1(System.String)).ctor();
                this.crystalRange = 300;
            }
        },
        methods: {
            /*V01HuntHUD.OpenDownload start.*/
            OpenDownload: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#OpenDownload", this ); }

                if (this.game.Dying) {
                    return;
                }
                this.message.text = "";
                this.game.Play(this.popupSound);
                this.ShowPanel(this.wheelWindow);
            },
            /*V01HuntHUD.OpenDownload end.*/

            /*V01HuntHUD.ShowLoss start.*/
            ShowLoss: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#ShowLoss", this ); }

                this.wheelWindow.SetActive(false);
                this.HideMusicHint();
                this.ShowPanel(this.lossPanel);
            },
            /*V01HuntHUD.ShowLoss end.*/

            /*V01HuntHUD.ShowCards start.*/
            ShowCards: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#ShowCards", this ); }

                this.cardPopup.Bind(this.game);
                this.ShowPanel(this.cardPopup.gameObject);
            },
            /*V01HuntHUD.ShowCards end.*/

            /*V01HuntHUD.ShowQuest start.*/
            ShowQuest: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#ShowQuest", this ); }

                this.ShowSideButtons(false);
                this.game.Play(this.popupSound);
                this.quest.Open(this.game);
            },
            /*V01HuntHUD.ShowQuest end.*/

            /*V01HuntHUD.HideQuest start.*/
            HideQuest: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#HideQuest", this ); }

                this.ShowSideButtons(true);
            },
            /*V01HuntHUD.HideQuest end.*/

            /*V01HuntHUD.ShowSideButtons start.*/
            ShowSideButtons: function (visible) {
if ( TRACE ) { TRACE( "V01HuntHUD#ShowSideButtons", this ); }

                this.home.gameObject.SetActive(visible);
                this.reset.gameObject.SetActive(visible);
                this.spin.gameObject.SetActive(visible);
            },
            /*V01HuntHUD.ShowSideButtons end.*/

            /*V01HuntHUD.ShowWin start.*/
            ShowWin: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#ShowWin", this ); }

                this.wheelWindow.SetActive(false);
                this.HideMusicHint();
                this.ShowPanel(this.winPanel);
            },
            /*V01HuntHUD.ShowWin end.*/

            /*V01HuntHUD.HideLoss start.*/
            HideLoss: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#HideLoss", this ); }

                this.lossPanel.SetActive(false);
            },
            /*V01HuntHUD.HideLoss end.*/

            /*V01HuntHUD.UpdateHints start.*/
            UpdateHints: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#UpdateHints", this ); }

                var $t, $t1;
                var show = !this.game.Dying && !this.game.Locked && !this.wheelWindow.activeSelf;
                var point = this.view.WorldToViewportPoint(this.wallOffer.position);
                var atWall = this.game.Area === 1 && point.z > 0 && point.z < 75 && point.x > 0 && point.x < 1 && point.y > 0 && point.y < 1;
                var step = this.game.TutorialStep;
                var visible = show && !atWall && !this.game.world.inParkour && step !== V01Tutorial.Complete;
                var showHand = step === V01Tutorial.RotateCamera || step === V01Tutorial.Move;
                this.hand.gameObject.SetActive(visible && showHand);
                this.tutorialCaption.gameObject.SetActive(visible);
                if (!visible) {
                    return;
                }
                if (!Bridge.referenceEquals(this.instruction.text, this.hints[step])) {
                    this.instruction.text = this.hints[step];
                }
                if (!showHand) {
                    return;
                }
                var wave = 0.5 - 0.5 * Math.cos(UnityEngine.Time.time * 5.0);
                if (step === V01Tutorial.RotateCamera) {
                    this.hand.anchorMin = ($t = new pc.Vec2( 0.61 + 0.18 * wave, 0.43 ), this.hand.anchorMax = $t.$clone(), $t);
                    this.hand.anchoredPosition = pc.Vec2.ZERO.clone();
                    this.hand.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( 1.15 );
                    return;
                }
                var target = this.joystick;
                var offset = target.anchoredPosition.$clone().add( new pc.Vec2( (0.5 - target.pivot.x) * target.sizeDelta.x, (0.5 - target.pivot.y) * target.sizeDelta.y ) );
                offset = offset.$clone().add( new pc.Vec2( 46, 100 ).scale( wave ) );
                this.hand.anchorMin = ($t1 = target.anchorMin.$clone(), this.hand.anchorMax = $t1.$clone(), $t1);
                this.hand.anchoredPosition = offset.$clone().add( new pc.Vec2( 24, -52 ) );
                this.hand.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( 1.15 );
            },
            /*V01HuntHUD.UpdateHints end.*/

            /*V01HuntHUD.Bind start.*/
            Bind: function (owner) {
if ( TRACE ) { TRACE( "V01HuntHUD#Bind", this ); }

                this.game = owner;
                // Each pad sign keeps its Multiplier and Speed labels next to the price.
                this.multipliers = System.Array.init(this.prices.length, null, TMPro.TMP_Text);
                this.speeds = System.Array.init(this.prices.length, null, TMPro.TMP_Text);
                for (var i = 0; i < this.prices.length; i = (i + 1) | 0) {
                    var sign = this.prices[i].transform$1.parent;
                    this.multipliers[i] = sign.Find("Multiplier").GetComponent(TMPro.TMP_Text);
                    this.speeds[i] = sign.Find("Speed").GetComponent(TMPro.TMP_Text);
                }
                // Skins cannot be bought, so the next skin widget stays hidden.
                this.progress.transform.parent.gameObject.SetActive(false);
                this.hintBase = this.musicHint.anchoredPosition.$clone();
                this.home.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.game.Play(this.game.home);
                    this.Notice("Download game to play full version");
                }));
                this.reset.onClick.AddListener(Bridge.fn.cacheBind(this, this.OpenDownload));
                this.spin.onClick.AddListener(Bridge.fn.cacheBind(this, this.OpenDownload));
                this.closeSpin.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.game.Play(this.closeSound);
                    this.ClosePanel(this.wheelWindow);
                }));
                this.music.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.HideMusicHint();
                    this.game.SetMusic(!this.game.MusicEnabled);
                }));
                this.others.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.game.muteOthers = !this.game.muteOthers;
                    this.Toggle(1, !this.game.muteOthers);
                }));
                this.mute.onClick.AddListener(Bridge.fn.bind(this, function () {
                    this.game.muted = !this.game.muted;
                    UnityEngine.AudioListener.volume = this.game.muted ? 0 : 1;
                    this.Toggle(2, !this.game.muted);
                }));
                this.Toggle(1, !this.game.muteOthers);
                this.Toggle(2, !this.game.muted);
                this.spinReady.SetActive(true);
                this.spinTime.text = "Ready";
            },
            /*V01HuntHUD.Bind end.*/

            /*V01HuntHUD.ShowSong start.*/
            ShowSong: function (on) {
if ( TRACE ) { TRACE( "V01HuntHUD#ShowSong", this ); }

                this.Toggle(0, on);
                if (on) {
                    this.HideMusicHint();
                }
            },
            /*V01HuntHUD.ShowSong end.*/

            /*V01HuntHUD.ClearShortage start.*/
            ClearShortage: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#ClearShortage", this ); }

                this.shortageEnd = 0;
                this.shortage.text = "";
            },
            /*V01HuntHUD.ClearShortage end.*/

            /*V01HuntHUD.OnMorph start.*/
            OnMorph: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#OnMorph", this ); }

                this.ClearShortage();
                this.ShowMusicHint();
            },
            /*V01HuntHUD.OnMorph end.*/

            /*V01HuntHUD.ShowMusicHint start.*/
            ShowMusicHint: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#ShowMusicHint", this ); }

                if (this.hintSeen || this.game.MusicEnabled || this.game.TutorialStep !== V01Tutorial.Complete) {
                    return;
                }
                this.hintSeen = true;
                this.hintStart = UnityEngine.Time.time;
                this.musicHint.gameObject.SetActive(true);
            },
            /*V01HuntHUD.ShowMusicHint end.*/

            /*V01HuntHUD.HideMusicHint start.*/
            HideMusicHint: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#HideMusicHint", this ); }

                this.musicHint.gameObject.SetActive(false);
            },
            /*V01HuntHUD.HideMusicHint end.*/

            /*V01HuntHUD.ShowLocked start.*/
            ShowLocked: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#ShowLocked", this ); }

                if (Bridge.referenceEquals(this.shortage.text, "") && !this.game.muted) {
                    this.game.world.warning.Play();
                }
                this.shortageEnd = UnityEngine.Time.time + 2.3;
                this.Show(this.shortage, "LOCKED");
            },
            /*V01HuntHUD.ShowLocked end.*/

            /*V01HuntHUD.ShowPanel start.*/
            ShowPanel: function (panel) {
if ( TRACE ) { TRACE( "V01HuntHUD#ShowPanel", this ); }

                panel.SetActive(true);
                panel.GetComponent(V01HuntUIEffect).Open();
            },
            /*V01HuntHUD.ShowPanel end.*/

            /*V01HuntHUD.ClosePanel start.*/
            ClosePanel: function (panel) {
if ( TRACE ) { TRACE( "V01HuntHUD#ClosePanel", this ); }

                if (panel.activeSelf) {
                    panel.GetComponent(V01HuntUIEffect).Close();
                }
            },
            /*V01HuntHUD.ClosePanel end.*/

            /*V01HuntHUD.Toggle start.*/
            Toggle: function (i, flag) {
if ( TRACE ) { TRACE( "V01HuntHUD#Toggle", this ); }

                this.offIcons[i].SetActive(!flag);
                this.onIcons[i].SetActive(flag);
            },
            /*V01HuntHUD.Toggle end.*/

            /*V01HuntHUD.Notice start.*/
            Notice: function (text) {
if ( TRACE ) { TRACE( "V01HuntHUD#Notice", this ); }

                this.message.color = new pc.Color( 1, 1, 1, 1 );
                this.Show(this.message, text);
                this.until = UnityEngine.Time.time + 2;
            },
            /*V01HuntHUD.Notice end.*/

            /*V01HuntHUD.Reward start.*/
            Reward: function (text) {
if ( TRACE ) { TRACE( "V01HuntHUD#Reward", this ); }

                if (UnityEngine.Time.time < this.rewardUntil) {
                    this.pendingRewards.Enqueue(text);
                    return;
                }
                this.Show(this.reward, text);
                this.rewardUntil = UnityEngine.Time.time + 2;
            },
            /*V01HuntHUD.Reward end.*/

            /*V01HuntHUD.Gain start.*/
            Gain: function (n) {
if ( TRACE ) { TRACE( "V01HuntHUD#Gain", this ); }

                var $t;
                // Each crystal has its own position and lifetime, even on the same frame.
                var item = this.pickups[this.nextPickup];
                this.nextPickup = (((this.nextPickup + 1) | 0)) % this.pickups.length;
                var point = pc.Vec2.ZERO.clone();
                for (var attempt = 0; attempt < 12; attempt = (attempt + 1) | 0) {
                    point = new pc.Vec2( UnityEngine.Random.Range$1(-this.crystalRange, this.crystalRange), UnityEngine.Random.Range$1(0.0, this.crystalRange) );
                    var clear = true;
                    $t = Bridge.getEnumerator(this.pickups);
                    try {
                        while ($t.moveNext()) {
                            var other = $t.Current;
                            if (Bridge.referenceEquals(other, item) || other.end <= UnityEngine.Time.time) {
                                continue;
                            }
                            if (Math.abs(point.x - other.origin.x) < 180 && Math.abs(point.y - other.origin.y) < 80) {
                                clear = false;
                                break;
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    if (clear) {
                        break;
                    }
                }
                item.origin = point.$clone();
                item.end = UnityEngine.Time.time + V01HuntHUD.PickupHold + V01HuntHUD.PickupFade;
                item.label.gameObject.SetActive(true);
                item.label.text = "+" + (V01HuntHUD.Amount(n) || "");
                this.DrawPickup(item, 0);
            },
            /*V01HuntHUD.Gain end.*/

            /*V01HuntHUD.DrawPickup start.*/
            DrawPickup: function (item, age) {
if ( TRACE ) { TRACE( "V01HuntHUD#DrawPickup", this ); }

                var opacity = Math.max(0, Math.min(1, (0.8 - age) / V01HuntHUD.PickupFade));
                item.label.rectTransform$1.anchoredPosition = item.origin.$clone().add( pc.Vec2.UP.clone().scale( (150 * (1 - UnityEngine.Mathf.Exp(-10 * age))) ) );
                item.label.alpha = opacity;
                item.icon.color = new pc.Color( 1, 1, 1, opacity );
            },
            /*V01HuntHUD.DrawPickup end.*/

            /*V01HuntHUD.UpdatePickups start.*/
            UpdatePickups: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#UpdatePickups", this ); }

                var $t;
                $t = Bridge.getEnumerator(this.pickups);
                try {
                    while ($t.moveNext()) {
                        var item = $t.Current;
                        if (item.end === 0) {
                            continue;
                        }
                        if (UnityEngine.Time.time >= item.end) {
                            item.label.gameObject.SetActive(false);
                            item.end = 0;
                        } else {
                            this.DrawPickup(item, 0.8 - (item.end - UnityEngine.Time.time));
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*V01HuntHUD.UpdatePickups end.*/

            /*V01HuntHUD.Show start.*/
            Show: function (label, text) {
if ( TRACE ) { TRACE( "V01HuntHUD#Show", this ); }

                label.text = text;
                label.alpha = 1;
                label.rectTransform$1.localScale = new pc.Vec3( 1, 1, 1 );
            },
            /*V01HuntHUD.Show end.*/

            /*V01HuntHUD.Animate start.*/
            Animate: function (label, end, duration) {
if ( TRACE ) { TRACE( "V01HuntHUD#Animate", this ); }

                if (Bridge.referenceEquals(label.text, "")) {
                    return;
                }
                var left = end - UnityEngine.Time.time;
                if (left <= 0) {
                    label.text = "";
                    return;
                }
                var t = duration - left;
                label.alpha = Math.max(0, Math.min(1, left / 0.3));
                var travel = System.String.startsWith(label.text, "Lucky Wheel") ? 60 : 30;
                label.rectTransform$1.anchoredPosition = new pc.Vec2( 0, -travel * UnityEngine.Mathf.Exp(-10 * t) );
            },
            /*V01HuntHUD.Animate end.*/

            /*V01HuntHUD.ShowWallet start.*/
            ShowWallet: function (value) {
if ( TRACE ) { TRACE( "V01HuntHUD#ShowWallet", this ); }

                var target = System.Int64(this.game.luna.TargetCoin);
                this.wallet.text = target.gt(System.Int64(0)) && this.game.QuestShown ? (V01HuntHUD.Amount(value) || "") + "/" + (V01HuntHUD.Amount(target) || "") : V01HuntHUD.Amount(value);
            },
            /*V01HuntHUD.ShowWallet end.*/

            /*V01HuntHUD.CountDown start.*/
            CountDown: function (from) {
if ( TRACE ) { TRACE( "V01HuntHUD#CountDown", this ); }

                if (from.lte(this.game.coins)) {
                    return;
                }
                this.countFrom = from;
                this.countStart = UnityEngine.Time.time;
                this.ShowWallet(from);
            },
            /*V01HuntHUD.CountDown end.*/

            /*V01HuntHUD.UpdateWallet start.*/
            UpdateWallet: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#UpdateWallet", this ); }

                if (this.countStart < 0) {
                    return;
                }
                var t = Math.max(0, Math.min(1, (UnityEngine.Time.time - this.countStart) / V01HuntHUD.CountTime));
                this.ShowWallet(this.game.coins.add(Bridge.Int.clip64((System.Int64.toNumber((this.countFrom.sub(this.game.coins))) * (1 - t)))));
                if (t >= 1) {
                    this.countStart = -1;
                }
            },
            /*V01HuntHUD.UpdateWallet end.*/

            /*V01HuntHUD.Refresh start.*/
            Refresh: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#Refresh", this ); }

                var $t;
                this.countStart = -1;
                this.ShowWallet(this.game.coins);
                for (var i = 0; i < this.prices.length; i = (i + 1) | 0) {
                    var bought = ($t = this.game.owned)[i];
                    this.red[i].SetActive(!bought);
                    this.gray[i].SetActive(bought && i !== this.game.equipped);
                    this.yellow[i].SetActive(i === this.game.equipped);
                    // Paid skins hide their stats until they are unlocked.
                    this.prices[i].text = bought ? (i === this.game.equipped ? "Equipped" : "Free") : "<sprite=0>LOCK";
                    this.multipliers[i].text = bought ? "X" + (System.Single.format(this.game.MultiplierOf(i), "0.##") || "") : "X???";
                    this.speeds[i].text = bought ? (System.Single.format(this.game.SpeedOf(i), "0.##") || "") + " speed" : "??? speed";
                }
            },
            /*V01HuntHUD.Refresh end.*/

            /*V01HuntHUD.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "V01HuntHUD#Update", this ); }


                if (this.spinReady.activeSelf) {
                    this.spinnerIcon.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, -90 * UnityEngine.Time.time );
                }
                if (this.musicHint.gameObject.activeSelf) {
                    this.musicHint.anchoredPosition = this.hintBase.$clone().add( pc.Vec2.RIGHT.clone().scale( (15 * Math.cos((UnityEngine.Time.time - this.hintStart) * 7)) ) );
                }
                if (!Bridge.referenceEquals(this.shortage.text, "")) {
                    var left = this.shortageEnd - UnityEngine.Time.time;
                    if (left <= 0) {
                        this.shortage.text = "";
                    } else {
                        this.shortage.alpha = Math.max(0, Math.min(1, left / 0.3));
                        this.shortage.rectTransform$1.anchoredPosition = new pc.Vec2( 0, -300 * UnityEngine.Mathf.Exp(-10 * (2.3 - left)) );
                    }
                }
                this.Animate(this.message, this.until, 2);
                if (UnityEngine.Time.time >= this.rewardUntil && this.pendingRewards.Count > 0) {
                    this.Reward(this.pendingRewards.Dequeue());
                }
                this.Animate(this.reward, this.rewardUntil, 2);
                this.UpdatePickups();
                this.UpdateWallet();

            },
            /*V01HuntHUD.Update end.*/


        }
    });
    /*V01HuntHUD end.*/

    /*V01HuntHUD+CrystalPopup start.*/
    Bridge.define("V01HuntHUD.CrystalPopup", {
        $kind: 1002,
        fields: {
            label: null,
            icon: null,
            origin: null,
            end: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "V01HuntHUD.CrystalPopup#init", this ); }

                this.origin = new UnityEngine.Vector2();
            }
        }
    });
    /*V01HuntHUD+CrystalPopup end.*/

    /*V01HuntUIEffect start.*/
    Bridge.define("V01HuntUIEffect", {
        inherits: [UnityEngine.MonoBehaviour,UnityEngine.EventSystems.IPointerDownHandler],
        fields: {
            hud: null,
            button: null,
            baseScale: null,
            frames: null,
            started: 0,
            closing: false
        },
        alias: ["OnPointerDown", "UnityEngine$EventSystems$IPointerDownHandler$OnPointerDown"],
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "V01HuntUIEffect#init", this ); }

                this.baseScale = new UnityEngine.Vector3();
                this.baseScale = new pc.Vec3( 1, 1, 1 );
            }
        },
        methods: {
            /*V01HuntUIEffect.OnPointerDown start.*/
            OnPointerDown: function (data) {
if ( TRACE ) { TRACE( "V01HuntUIEffect#OnPointerDown", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.button, null) && this.button.IsInteractable()) {
                    this.Begin(this.hud.pressFrames);
                }
            },
            /*V01HuntUIEffect.OnPointerDown end.*/

            /*V01HuntUIEffect.Open start.*/
            Open: function () {
if ( TRACE ) { TRACE( "V01HuntUIEffect#Open", this ); }

                this.closing = false;
                this.ShowBackdrop(true);
                this.Begin(this.hud.openFrames);
            },
            /*V01HuntUIEffect.Open end.*/

            /*V01HuntUIEffect.Close start.*/
            Close: function () {
if ( TRACE ) { TRACE( "V01HuntUIEffect#Close", this ); }

                if (this.closing) {
                    return;
                }
                this.closing = true;
                this.ShowBackdrop(false);
                this.Begin(this.hud.closeFrames);
            },
            /*V01HuntUIEffect.Close end.*/

            /*V01HuntUIEffect.ShowBackdrop start.*/
            ShowBackdrop: function (visible) {
if ( TRACE ) { TRACE( "V01HuntUIEffect#ShowBackdrop", this ); }

                var backdrop = this.transform.Find("Backdrop");
                if (UnityEngine.Component.op_Inequality(backdrop, null)) {
                    backdrop.gameObject.SetActive(visible);
                }
            },
            /*V01HuntUIEffect.ShowBackdrop end.*/

            /*V01HuntUIEffect.Begin start.*/
            Begin: function (samples) {
if ( TRACE ) { TRACE( "V01HuntUIEffect#Begin", this ); }

                this.frames = samples;
                this.started = UnityEngine.Time.time;
            },
            /*V01HuntUIEffect.Begin end.*/

            /*V01HuntUIEffect.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "V01HuntUIEffect#LateUpdate", this ); }

                if (this.frames == null) {
                    return;
                }
                var frame = (UnityEngine.Time.time - this.started) * 60;
                var i = Math.floor(frame);
                var basis = UnityEngine.MonoBehaviour.op_Equality(this.button, null) ? new pc.Vec3( 1, 1, 1 ).clone().scale( this.hud.layout.GetPopupScale(Bridge.cast(this.transform, UnityEngine.RectTransform)) ) : this.baseScale.$clone();
                if (i >= ((this.frames.length - 1) | 0)) {
                    this.frames = null;
                    this.transform.localScale = basis.$clone();
                    if (this.closing) {
                        this.gameObject.SetActive(false);
                    }
                    return;
                }
                var scale = new pc.Vec2().lerp( this.frames[i], this.frames[((i + 1) | 0)], frame - i );
                this.transform.localScale = new pc.Vec3( basis.x * scale.x, basis.y * scale.y, basis.z );
            },
            /*V01HuntUIEffect.LateUpdate end.*/

            /*V01HuntUIEffect.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "V01HuntUIEffect#OnDisable", this ); }

                this.frames = null;
                this.closing = false;
                if (UnityEngine.MonoBehaviour.op_Inequality(this.button, null)) {
                    this.transform.localScale = this.baseScale.$clone();
                }
            },
            /*V01HuntUIEffect.OnDisable end.*/


        }
    });
    /*V01HuntUIEffect end.*/

    /*V01HuntVoice start.*/
    Bridge.define("V01HuntVoice", {
        fields: {
            sources: null,
            tick: 0,
            current: null,
            lastBeat: 0
        },
        props: {
            HasClip: {
                get: function () {
if ( TRACE ) { TRACE( "V01HuntVoice#HasClip#get", this ); }

                    return this.sources.length > 0;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "V01HuntVoice#init", this ); }

                this.lastBeat = -1;
            },
            ctor: function (audio) {
if ( TRACE ) { TRACE( "V01HuntVoice#ctor", this ); }

                var $t;
                this.$initialize();
                var clips = new (System.Collections.Generic.List$1(UnityEngine.AudioSource)).ctor();
                // Some models carry unused sources (Fun Bot 2, for example).
                var owner = audio.length > 0 && UnityEngine.Component.op_Inequality(audio[0], null) ? audio[0].GetComponentInParent(MCGH.Imported.SprunkiCharacterView) : null;
                if (UnityEngine.MonoBehaviour.op_Inequality(owner, null) && owner.Tracks != null && owner.Tracks.length > 0) {
                    audio = owner.Tracks;
                }
                $t = Bridge.getEnumerator(audio);
                try {
                    while ($t.moveNext()) {
                        var a = $t.Current;
                        if (UnityEngine.Component.op_Inequality(a, null) && a.clip != null) {
                            a.Stop();
                            clips.add(a);
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.sources = clips.ToArray();
                if (!this.HasClip) {
                    return;
                }
                this.tick = UnityEngine.MonoBehaviour.op_Inequality(owner, null) ? owner.TickFor(this.sources[0]) : MCGH.Imported.MusicTick.Full;
                if (UnityEngine.MonoBehaviour.op_Equality(owner, null) && (Bridge.referenceEquals(this.sources[0].clip.name, "Black") || Bridge.referenceEquals(this.sources[0].clip.name, "MrSunHorror"))) {
                    this.tick = MCGH.Imported.MusicTick.Ambient;
                }
                for (var i = 0; i < this.sources.length; i = (i + 1) | 0) {
                    var a1 = this.sources[i];
                    a1.loop = this.tick === MCGH.Imported.MusicTick.Ambient;
                }
            }
        },
        methods: {
            /*V01HuntVoice.TickAtDistance start.*/
            TickAtDistance: function (active, muted, listener, emitter, near, far, peak) {
if ( TRACE ) { TRACE( "V01HuntVoice#TickAtDistance", this ); }

                var gain = active ? Math.max(0, Math.min(1, (far - pc.Vec3.distance( listener, emitter )) / (far - near))) * peak : 0.0;
                this.TickVoice(gain > 0.0, muted, gain);
            },
            /*V01HuntVoice.TickAtDistance end.*/

            /*V01HuntVoice.Tick start.*/
            Tick: function (active, muted) {
if ( TRACE ) { TRACE( "V01HuntVoice#Tick", this ); }

                this.TickVoice(active, muted, 0.3);
            },
            /*V01HuntVoice.Tick end.*/

            /*V01HuntVoice.TickVoice start.*/
            TickVoice: function (active, muted, gain) {
if ( TRACE ) { TRACE( "V01HuntVoice#TickVoice", this ); }

                if (!this.HasClip) {
                    return;
                }
                if (!active) {
                    if (UnityEngine.Component.op_Inequality(this.current, null)) {
                        this.current.Stop();
                    }
                    this.current = null;
                    this.lastBeat = -1;
                    return;
                }
                if (UnityEngine.Component.op_Inequality(this.current, null)) {
                    this.current.mute = muted;
                    this.current.volume = gain;
                }
                var beat = Math.floor(UnityEngine.Time.time / 2.4);
                if (this.lastBeat === beat) {
                    return;
                }
                this.lastBeat = beat;
                if (UnityEngine.Component.op_Inequality(this.current, null) && this.tick === MCGH.Imported.MusicTick.Ambient) {
                    return;
                }
                if (UnityEngine.Component.op_Inequality(this.current, null) && this.tick === MCGH.Imported.MusicTick.Full && beat % 2 !== 0) {
                    return;
                }
                if (UnityEngine.Component.op_Inequality(this.current, null)) {
                    this.current.Stop();
                }
                // Alternate variants on the global downbeat even when joining mid-song.
                var next = (this.tick === MCGH.Imported.MusicTick.Full ? ((Bridge.Int.div(beat, 2)) | 0) : beat) % this.sources.length;
                this.current = this.sources[next];
                this.current.mute = muted;
                this.current.spatialBlend = 0.0;
                this.current.volume = gain;
                this.current.Play();

            },
            /*V01HuntVoice.TickVoice end.*/


        }
    });
    /*V01HuntVoice end.*/

    /*V01HuntWorld start.*/
    Bridge.define("V01HuntWorld", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            zones: null,
            bots: null,
            signs: null,
            stage: null,
            lava: null,
            finish: null,
            course: null,
            speed: null,
            bonus: null,
            checkpoint: null,
            wall: null,
            warning: null,
            monsterMusic: null,
            inParkour: false,
            game: null,
            enemyVoices: null,
            reserved: null,
            burn: false
        },
        methods: {
            /*V01HuntWorld.Begin start.*/
            Begin: function (owner) {
if ( TRACE ) { TRACE( "V01HuntWorld#Begin", this ); }

                var $t, $t1;
                this.game = owner;
                this.warning.volume = 0.157;
                for (var i = 0; i < this.zones.length; i = (i + 1) | 0) {
                    var z = this.zones[i];
                    z.ready = System.Array.init(z.crystals.length, 0, System.Single);
                    if (UnityEngine.Component.op_Inequality(z.monster, null)) {
                        z.home = z.monster.position.$clone();
                        z.anim = z.monster.GetComponentInChildren(UnityEngine.Animator);
                        // The enemy mesh already has its horror appearance. The Horror state has no curves.
                        if (UnityEngine.Component.op_Inequality(z.anim, null)) {
                            z.anim.SetBool$1("Horror", false);
                        }
                    }
                }
                this.reserved = System.Array.init(this.stage.length, false, System.Boolean);
                $t = Bridge.getEnumerator(this.bots);
                try {
                    while ($t.moveNext()) {
                        var b = $t.Current;
                        b.start = b.body.position.$clone();
                        b.nextPerformance = UnityEngine.Time.time + UnityEngine.Random.Range$1(8.0, 28.0);
                        b.voice = new V01HuntVoice(b.voices);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                this.enemyVoices = System.Array.init(this.zones.length, null, V01HuntVoice);
                for (var i1 = 1; i1 < this.zones.length; i1 = (i1 + 1) | 0) {
                    var sources = new (System.Collections.Generic.List$1(UnityEngine.AudioSource)).ctor();
                    $t1 = Bridge.getEnumerator(this.monsterMusic);
                    try {
                        while ($t1.moveNext()) {
                            var source = $t1.Current;
                            if (UnityEngine.Component.op_Equality(source.transform, this.zones[i1].monster)) {
                                sources.add(source);
                            }
                        }
                    } finally {
                        if (Bridge.is($t1, System.IDisposable)) {
                            $t1.System$IDisposable$Dispose();
                        }
                    }
                    this.enemyVoices[i1] = new V01HuntVoice(sources.ToArray());
                }
            },
            /*V01HuntWorld.Begin end.*/

            /*V01HuntWorld.TouchGround start.*/
            TouchGround: function (c) {
if ( TRACE ) { TRACE( "V01HuntWorld#TouchGround", this ); }

                if (!this.inParkour) {
                    return;
                }
                for (var i = 0; i < this.lava.length; i = (i + 1) | 0) {
                    if (UnityEngine.Component.op_Equality(this.lava[i], c)) {
                        this.burn = true;
                    }
                }
            },
            /*V01HuntWorld.TouchGround end.*/

            /*V01HuntWorld.FaceSigns start.*/
            FaceSigns: function () {
if ( TRACE ) { TRACE( "V01HuntWorld#FaceSigns", this ); }

                var $t;
                var turn = this.game.cameraRig.rotation.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0, 180, 0 ) );
                $t = Bridge.getEnumerator(this.signs);
                try {
                    while ($t.moveNext()) {
                        var t = $t.Current;
                        if (!Bridge.referenceEquals(t.name, "Level Info")) {
                            t.rotation = turn.$clone();
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*V01HuntWorld.FaceSigns end.*/

            /*V01HuntWorld.Tick start.*/
            Tick: function () {
if ( TRACE ) { TRACE( "V01HuntWorld#Tick", this ); }

                var $t;
                var p = this.game.player.position.$clone();
                var face = this.game.cameraRig.rotation.$clone();

                var area = this.game.Area;
                for (var i = 0; i < this.zones.length; i = (i + 1) | 0) {
                    var z = this.zones[i];
                    if (Math.abs(((area - i) | 0)) > 1) {
                        continue;
                    }
                    for (var j = 0; j < z.crystals.length; j = (j + 1) | 0) {
                        var c = z.crystals[j];
                        if (UnityEngine.Time.time < z.ready[j]) {
                            continue;
                        }
                        if (!c.gameObject.activeSelf) {
                            c.gameObject.SetActive(true);
                        }
                        var pos = c.position.$clone();
                        var delta = p.$clone().sub( pos );
                        if (delta.lengthSq() > 25000) {
                            continue;
                        }
                        c.rotation = face.$clone();
                        pos.y = -19.73 + 0.25 * (1 - Math.cos(UnityEngine.Time.time * 6.283));
                        c.position = pos.$clone();
                        if (this.game.CanCollectCoins && i === area && Math.abs(delta.x) < 3.15 && Math.abs(delta.z) < 3.15 && delta.y < 2.6 && delta.y > -5) {
                            this.Collect(z, j);
                            this.game.Earn(z.value);
                        }
                    }
                }
                var atMic = false;
                for (var i1 = 0; i1 < this.stage.length; i1 = (i1 + 1) | 0) {
                    var delta1 = p.$clone().sub( this.stage[i1].position );
                    this.reserved[i1] = delta1.lengthSq() < 12;
                    if (delta1.lengthSq() < 3.24) {
                        atMic = true;
                    }
                }
                this.game.SetStage(atMic);
                for (var i2 = 0; i2 < this.bots.length; i2 = (i2 + 1) | 0) {
                    this.Patrol(this.bots[i2], i2);
                }
                for (var i3 = 1; i3 < this.zones.length; i3 = (i3 + 1) | 0) {
                    var z1 = this.zones[i3];
                    var monster = z1.monster;
                    var target = z1.home.$clone();
                    var victim = null;
                    var playerHere = i3 === area && !this.inParkour && !this.game.Dying;
                    var nearest = playerHere ? (p.$clone().sub( monster.position )).lengthSq() : 3.40282347E+38;
                    if (playerHere) {
                        target = p.$clone();
                    }
                    $t = Bridge.getEnumerator(this.bots);
                    try {
                        while ($t.moveNext()) {
                            var b = $t.Current;
                            if (b.zone !== i3 || UnityEngine.Time.time < b.safety) {
                                continue;
                            }
                            var ds = (b.body.position.$clone().sub( monster.position )).lengthSq();
                            if (ds < nearest) {
                                victim = b;
                                target = b.body.position.$clone();
                                nearest = ds;
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    var previousPosition = monster.position.$clone();
                    this.Chase(monster, target.$clone(), ((9 + i3) | 0));
                    // Player contact is independent of which bot the boss is pursuing.
                    var separation = p.$clone().sub( monster.position );
                    if (playerHere && Math.abs(separation.y) < 8.0 && separation.x * separation.x + separation.z * separation.z <= z1.contactRadius * z1.contactRadius) {
                        this.game.Caught();
                    }
                    if (victim != null && nearest < 27) {
                        V01GameController.PlayBurst(victim.deathBurst, victim.body.position);
                        victim.body.position = victim.start.$clone();
                        victim.safety = UnityEngine.Time.time + 4;
                        victim.timeout = 0;
                        victim.movement.Stop$2(true, UnityEngine.ParticleSystemStopBehavior.StopEmittingAndClear);
                    }
                    if (UnityEngine.Component.op_Inequality(z1.anim, null)) {
                        var moved = (monster.position.$clone().sub( previousPosition )).lengthSq() > 1E-06;
                        z1.anim.SetFloat$1("Speed", moved ? (nearest < 3.40282347E+38 ? 1.0 : 0.5) : 0.0);
                    }
                }
                for (var i4 = 1; i4 < this.enemyVoices.length; i4 = (i4 + 1) | 0) {
                    this.enemyVoices[i4].TickAtDistance(true, this.game.muteOthers, this.game.cameraRig.position, this.zones[i4].monster.position, 6, 55, 0.22);
                }
                this.Course(p);
            },
            /*V01HuntWorld.Tick end.*/

            /*V01HuntWorld.Collect start.*/
            Collect: function (z, j) {
if ( TRACE ) { TRACE( "V01HuntWorld#Collect", this ); }

                z.ready[j] = UnityEngine.Time.time + 3;
                z.crystals[j].gameObject.SetActive(false);
            },
            /*V01HuntWorld.Collect end.*/

            /*V01HuntWorld.Chase start.*/
            Chase: function (t, point, speedValue, turnSpeed) {
if ( TRACE ) { TRACE( "V01HuntWorld#Chase", this ); }

                if (turnSpeed === void 0) { turnSpeed = 9.0; }
                var d = point.$clone().sub( t.position );
                d.y = 0;
                if (d.lengthSq() < 0.04) {
                    return;
                }
                var dir = d.clone().normalize().$clone();
                var hit = { v : new UnityEngine.RaycastHit() };
                if (UnityEngine.Physics.Raycast$3(t.position.$clone().add( pc.Vec3.UP.clone() ), dir, hit, 1.6, V01GameController.SolidMask)) {
                    dir = new pc.Vec3().cross( hit.v.normal, pc.Vec3.UP.clone() ).clone().normalize().$clone();
                }
                if (dir.lengthSq() < 0.1) {
                    return;
                }
                t.rotation = new pc.Quat().slerpUnclamped( t.rotation, new pc.Quat().lookRotation( dir, pc.Vec3.UP ), pc.math.clamp( UnityEngine.Time.deltaTime * turnSpeed, 0, 1 ) );
                t.position = t.position.$clone().add( dir.$clone().clone().scale( UnityEngine.Mathf.Min(speedValue * UnityEngine.Time.deltaTime, d.length()) ) );
            },
            /*V01HuntWorld.Chase end.*/

            /*V01HuntWorld.Patrol start.*/
            Patrol: function (b, index) {
if ( TRACE ) { TRACE( "V01HuntWorld#Patrol", this ); }

                var z = this.zones[b.zone];
                if (b.songEnd > 0 && UnityEngine.Time.time >= b.songEnd) {
                    b.nextPerformance = UnityEngine.Time.time + UnityEngine.Random.Range$1(8.0, 28.0);
                    b.songEnd = 0;
                }
                var perform = b.zone === 0 && UnityEngine.Time.time >= b.nextPerformance;
                if (!perform) {
                    b.slot = -1;
                } else {
                    if (b.slot < 0 || this.reserved[b.slot]) {
                        b.slot = -1;
                        for (var i = 0; i < this.stage.length; i = (i + 1) | 0) {
                            var candidate = (((index + i) | 0)) % this.stage.length;
                            if (!this.reserved[candidate]) {
                                b.slot = candidate;
                                break;
                            }
                        }
                    }
                    perform = b.slot >= 0;
                    if (perform) {
                        this.reserved[b.slot] = true;
                    }
                }
                if (!perform && UnityEngine.Time.time >= b.searchAt) {
                    b.searchAt = UnityEngine.Time.time + 1;
                    var closest = 3.40282347E+38;
                    var candidate1 = -1;
                    for (var i1 = 0; i1 < z.crystals.length; i1 = (i1 + 1) | 0) {
                        if (z.ready[i1] > UnityEngine.Time.time || (i1 === b.goal && UnityEngine.Time.time >= b.timeout)) {
                            continue;
                        }
                        var distance = (z.crystals[i1].position.$clone().sub( b.body.position )).lengthSq();
                        if (distance < closest) {
                            closest = distance;
                            candidate1 = i1;
                        }
                    }
                    if (candidate1 >= 0 && (candidate1 !== b.goal || b.timeout <= UnityEngine.Time.time)) {
                        b.goal = candidate1;
                        b.timeout = UnityEngine.Time.time + 6;
                    }
                }
                var target = perform ? this.stage[b.slot].position.$clone() : z.crystals[b.goal].position.$clone();
                var d = target.$clone().sub( b.body.position );
                d.y = 0;
                var moving = d.lengthSq() > 1;
                if (moving) {
                    this.Chase(b.body, target.$clone(), 15, 20);
                } else {
                    if (!perform) {
                        if (z.ready[b.goal] <= UnityEngine.Time.time) {
                            this.Collect(z, b.goal);
                            b.timeout = 0;
                        }
                    } else {
                        b.body.rotation = new pc.Quat().setFromEulerAngles_Unity( 0, 180, 0 );
                    }
                }
                var onStage = perform && d.lengthSq() <= 1;
                if (onStage && b.songEnd === 0) {
                    b.songEnd = UnityEngine.Time.time + 180;
                }
                if (moving && !b.movement.isPlaying) {
                    b.movement.Play();
                }
                if (!moving && b.movement.isPlaying) {
                    b.movement.Stop();
                }
                if (UnityEngine.Component.op_Inequality(b.animator, null)) {
                    b.animator.SetFloat$1("Speed", moving ? 1 : 0);
                    b.animator.SetFloat$1("Song", onStage ? 1 : 0);
                }
                if (onStage && !b.notes.isPlaying) {
                    b.notes.Play();
                }
                if (!onStage && b.notes.isPlaying) {
                    b.notes.Stop();
                }
                b.voice.TickAtDistance(onStage, this.game.muteOthers, this.game.cameraRig.position, b.body.position, 4, 40, 0.19);
            },
            /*V01HuntWorld.Patrol end.*/

            /*V01HuntWorld.Course start.*/
            Course: function (p) {
if ( TRACE ) { TRACE( "V01HuntWorld#Course", this ); }

                var $t;
                if (this.wall.gameObject.activeInHierarchy) {
                    if (p.y < -32) {
                        this.game.RecoverFromFall();
                    }
                    return;
                }
                var inside = this.course.bounds.containsPoint( p.$clone() );
                this.inParkour = inside || (this.inParkour && p.z < 20);
                if (this.inParkour) {
                    $t = Bridge.getEnumerator(this.lava);
                    try {
                        while ($t.moveNext()) {
                            var c = $t.Current;
                            if (!c.gameObject.activeInHierarchy) {
                                continue;
                            }
                            var bounds = c.bounds;
                            bounds.expand( new pc.Vec3( 0.4, 0.2, 0.4 ) );
                            if (bounds.containsPoint( p.$clone() )) {
                                this.burn = true;
                            }
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                    if (this.burn || p.y < -30) {
                        this.burn = false;
                        this.game.Respawn(this.checkpoint.position);
                        this.game.Play(this.game.fail);
                        return;
                    }
                    var goal = this.finish.bounds;
                    goal.expand( new pc.Vec3( 2, 2, 2 ) );
                    if (goal.containsPoint( p.$clone() )) {
                        var prizeAmount = this.game.RewardFor(3000);
                        this.game.Credit(prizeAmount);
                        this.game.ReturnHome();
                        this.game.PlayEvent(this.game.win);
                        this.game.hud.Reward("Parkour  +" + (V01HuntHUD.Amount(prizeAmount) || ""));
                    }
                } else if (p.y < -32) {
                    this.game.RecoverFromFall();
                }
            },
            /*V01HuntWorld.Course end.*/


        }
    });
    /*V01HuntWorld end.*/

    /*V01HuntWorld+Bot start.*/
    Bridge.define("V01HuntWorld.Bot", {
        $kind: 1002,
        fields: {
            body: null,
            zone: 0,
            animator: null,
            voices: null,
            notes: null,
            movement: null,
            deathBurst: null,
            nextPerformance: 0,
            songEnd: 0,
            searchAt: 0,
            goal: 0,
            voice: null,
            slot: 0,
            timeout: 0,
            safety: 0,
            start: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "V01HuntWorld.Bot#init", this ); }

                this.start = new UnityEngine.Vector3();
                this.slot = -1;
            }
        }
    });
    /*V01HuntWorld+Bot end.*/

    /*V01HuntWorld+Zone start.*/
    Bridge.define("V01HuntWorld.Zone", {
        $kind: 1002,
        fields: {
            crystals: null,
            value: 0,
            monster: null,
            contactRadius: 0,
            cameraRadius: 0,
            ready: null,
            home: null,
            anim: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "V01HuntWorld.Zone#init", this ); }

                this.home = new UnityEngine.Vector3();
                this.cameraRadius = 5;
            }
        }
    });
    /*V01HuntWorld+Zone end.*/

    /*V01LayoutController start.*/
    Bridge.define("V01LayoutController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            scaler: null,
            popups: null,
            cardPopup: null,
            width: 0,
            height: 0
        },
        methods: {
            /*V01LayoutController.GetPopupScale start.*/
            GetPopupScale: function (panel) {
if ( TRACE ) { TRACE( "V01LayoutController#GetPopupScale", this ); }

                var ratio = UnityEngine.Mathf.Max(1, UnityEngine.Screen.width) / UnityEngine.Mathf.Max(1, UnityEngine.Screen.height);
                // With a 0.5 CanvasScaler match, reserve room for the overhanging close button.
                var reference = this.scaler.referenceResolution.$clone();
                var canvasWidth = Math.sqrt(reference.x * reference.y * ratio);
                var margin = panel.sizeDelta.x > reference.x ? 100.0 : 60.0;
                var fitHeight = canvasWidth / ratio / (panel.sizeDelta.y + 60.0);
                return UnityEngine.Mathf.Min(1.0, canvasWidth / (panel.sizeDelta.x + margin), UnityEngine.Mathf.Min(fitHeight, Math.sqrt(2.7 / ratio)));
            },
            /*V01LayoutController.GetPopupScale end.*/

            /*V01LayoutController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "V01LayoutController#Update", this ); }

                if (UnityEngine.Screen.width === this.width && UnityEngine.Screen.height === this.height) {
                    return;
                }
                this.width = UnityEngine.Screen.width;
                this.height = UnityEngine.Screen.height;
                this.scaler.matchWidthOrHeight = 0.5;
                this.cardPopup.Arrange(this.width > this.height);
                for (var i = 0; i < this.popups.length; i = (i + 1) | 0) {
                    this.popups[i].localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( this.GetPopupScale(this.popups[i]) );
                }
            },
            /*V01LayoutController.Update end.*/


        }
    });
    /*V01LayoutController end.*/

    /*V01LunaController start.*/
    Bridge.define("V01LunaController", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            TargetCoin: 0,
            StartCoin: 0,
            FakeClick: false,
            LimitCoin: 0,
            LimitTimePlay: false,
            TimePlay: 0,
            LimitTryAgain: 0,
            Card1Sprunki: 0,
            Card1Coin: 0,
            Card1Speed: 0,
            Card1Price: 0,
            Card2Sprunki: 0,
            Card2Coin: 0,
            Card2Speed: 0,
            Card2Price: 0,
            Card3Sprunki: 0,
            Card3Coin: 0,
            Card3Speed: 0,
            Card3Price: 0,
            Card4Sprunki: 0,
            Card4Coin: 0,
            Card4Speed: 0,
            Card4Price: 0,
            game: null,
            CTA: null,
            tryAgain: null,
            endCard: null,
            collected: System.Int64(0),
            retries: 0,
            elapsed: 0,
            expired: false,
            ended: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "V01LunaController#init", this ); }

                this.TargetCoin = 50;
                this.StartCoin = 120;
                this.FakeClick = false;
                this.LimitCoin = 0;
                this.LimitTimePlay = false;
                this.TimePlay = 30;
                this.LimitTryAgain = 2;
                this.Card1Sprunki = V01Sprunki.Oren;
                this.Card1Coin = 0;
                this.Card1Speed = -1;
                this.Card1Price = -1;
                this.Card2Sprunki = V01Sprunki.Raddy;
                this.Card2Coin = 0;
                this.Card2Speed = -1;
                this.Card2Price = -1;
                this.Card3Sprunki = V01Sprunki.FunBot;
                this.Card3Coin = 0;
                this.Card3Speed = -1;
                this.Card3Price = -1;
                this.Card4Sprunki = V01Sprunki.Vineria;
                this.Card4Coin = 0;
                this.Card4Speed = -1;
                this.Card4Price = -1;
            }
        },
        methods: {
            /*V01LunaController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "V01LunaController#Awake", this ); }

                var $t;
                // The end card is an invisible full screen store button above the running game.
                this.endCard.SetActive(this.FakeClick);
                $t = Bridge.getEnumerator(this.CTA);
                try {
                    while ($t.moveNext()) {
                        var button = $t.Current;
                        if (UnityEngine.MonoBehaviour.op_Equality(button, this.tryAgain)) {
                            button.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnRetry));
                        } else {
                            button.onClick.AddListener(Bridge.fn.cacheBind(this, this.Install));
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*V01LunaController.Awake end.*/

            /*V01LunaController.OnRetry start.*/
            OnRetry: function () {
if ( TRACE ) { TRACE( "V01LunaController#OnRetry", this ); }

                if (!this.game.WaitingForRetry) {
                    return;
                }
                if (this.retries >= this.LimitTryAgain) {
                    this.Install();
                    return;
                }
                this.retries = (this.retries + 1) | 0;
                this.game.Retry();
            },
            /*V01LunaController.OnRetry end.*/

            /*V01LunaController.CoinCollected start.*/
            CoinCollected: function () {
if ( TRACE ) { TRACE( "V01LunaController#CoinCollected", this ); }

                this.collected = this.collected.inc();
                if (this.LimitCoin <= 0 || this.collected.ne(System.Int64(this.LimitCoin)) || this.endCard.activeSelf) {
                    return;
                }
                this.endCard.SetActive(true);
                this.Install();
            },
            /*V01LunaController.CoinCollected end.*/

            /*V01LunaController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "V01LunaController#Update", this ); }

                if (this.expired) {
                    return;
                }
                this.elapsed += UnityEngine.Time.deltaTime;
                if (this.elapsed < this.TimePlay) {
                    return;
                }
                this.expired = true;
                this.EndGame();
                if (this.LimitTimePlay) {
                    this.endCard.SetActive(true);
                }
            },
            /*V01LunaController.Update end.*/

            /*V01LunaController.EndGame start.*/
            EndGame: function () {
if ( TRACE ) { TRACE( "V01LunaController#EndGame", this ); }

                if (this.ended) {
                    return;
                }
                this.ended = true;
                Luna.Unity.LifeCycle.GameEnded();
            },
            /*V01LunaController.EndGame end.*/

            /*V01LunaController.CardStats start.*/
            CardStats: function (card) {
if ( TRACE ) { TRACE( "V01LunaController#CardStats", this ); }

                switch (card) {
                    case 0: 
                        return this.Stats(this.Card1Sprunki, this.Card1Coin, this.Card1Speed, this.Card1Price);
                    case 1: 
                        return this.Stats(this.Card2Sprunki, this.Card2Coin, this.Card2Speed, this.Card2Price);
                    case 2: 
                        return this.Stats(this.Card3Sprunki, this.Card3Coin, this.Card3Speed, this.Card3Price);
                    default: 
                        return this.Stats(this.Card4Sprunki, this.Card4Coin, this.Card4Speed, this.Card4Price);
                }
            },
            /*V01LunaController.CardStats end.*/

            /*V01LunaController.Stats start.*/
            Stats: function (sprunki, coin, speed, price) {
if ( TRACE ) { TRACE( "V01LunaController#Stats", this ); }

                var s = new V01CardStats();
                s.id = sprunki;
                var skin = this.game.Skin(s.id);
                s.label = skin.EnLabel;
                s.coin = coin > 0 ? coin : skin.Multiplier;
                // The buff is added to the speed of the default Player skin.
                s.speed = speed >= 0 ? speed : ((skin.Speed - this.game.Skin(-1).Speed) | 0);
                s.price = price >= 0 ? price : skin.Price;
                return s.$clone();
            },
            /*V01LunaController.Stats end.*/

            /*V01LunaController.EnterDownloadPad start.*/
            EnterDownloadPad: function () {
if ( TRACE ) { TRACE( "V01LunaController#EnterDownloadPad", this ); }

                if (!this.endCard.activeSelf && !this.game.Dying) {
                    this.Install();
                }
            },
            /*V01LunaController.EnterDownloadPad end.*/

            /*V01LunaController.Install start.*/
            Install: function () {
if ( TRACE ) { TRACE( "V01LunaController#Install", this ); }

                Luna.Unity.Playable.InstallFullGame();
            },
            /*V01LunaController.Install end.*/


        }
    });
    /*V01LunaController end.*/

    /*V01QuestIntro start.*/
    Bridge.define("V01QuestIntro", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                FocusTime: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "V01QuestIntro#init", this ); }

                    this.FocusTime = 0.45;
                }
            }
        },
        fields: {
            shade: null,
            button: null,
            title: null,
            tap: null,
            padding: 0,
            game: null,
            material: null,
            opened: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "V01QuestIntro#init", this ); }

                this.padding = 34;
            }
        },
        methods: {
            /*V01QuestIntro.Open start.*/
            Open: function (owner) {
if ( TRACE ) { TRACE( "V01QuestIntro#Open", this ); }

                this.game = owner;
                this.opened = UnityEngine.Time.time;
                if (this.material == null) {
                    this.material = new UnityEngine.Material.$ctor1(this.shade.material);
                    this.shade.material = this.material;
                    this.button.onClick.AddListener(Bridge.fn.cacheBind(this, this.Continue));
                }
                this.gameObject.SetActive(true);
                this.Draw();
            },
            /*V01QuestIntro.Open end.*/

            /*V01QuestIntro.Continue start.*/
            Continue: function () {
if ( TRACE ) { TRACE( "V01QuestIntro#Continue", this ); }

                // Ignore a tap left over from choosing the card.
                if (UnityEngine.Time.time - this.opened < V01QuestIntro.FocusTime) {
                    return;
                }
                this.gameObject.SetActive(false);
                this.game.StartQuest();
            },
            /*V01QuestIntro.Continue end.*/

            /*V01QuestIntro.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "V01QuestIntro#LateUpdate", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.game, null)) {
                    this.Draw();
                }
            },
            /*V01QuestIntro.LateUpdate end.*/

            /*V01QuestIntro.Draw start.*/
            Draw: function () {
if ( TRACE ) { TRACE( "V01QuestIntro#Draw", this ); }

                var age = UnityEngine.Time.time - this.opened;
                var area = Bridge.cast(this.transform, UnityEngine.RectTransform);
                var size = area.rect.size.$clone();
                if (size.y <= 0) {
                    return;
                }
                // Fit the circle around the coin icon and the current text.
                var wallet = this.game.hud.wallet;
                var box = wallet.rectTransform$1.rect.$clone();
                var left = box.xMin - 42, right = box.xMin + wallet.margin.x + wallet.preferredWidth;
                var middle = wallet.rectTransform$1.TransformPoint$1(new pc.Vec3( (left + right) * 0.5, box.center.y, 0 ));
                var center = UnityEngine.Vector2.FromVector3(area.InverseTransformPoint(middle));
                var radius = (right - left) * 0.5 + this.padding;
                var focus = 1 - Math.max(0, Math.min(1, age / V01QuestIntro.FocusTime));
                var drawn = radius * (1 + 0.03 * Math.sin(age * 5)) + size.y * focus * focus * focus;
                this.material.SetFloat$1("_Aspect", size.x / size.y);
                this.material.SetVector$1("_Hole", new pc.Vec4( center.x / size.y, center.y / size.y, drawn / size.y, 0 ));
                var pop = Math.max(0, Math.min(1, age / 0.35)) - 1;
                this.title.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( UnityEngine.Mathf.Max(0, 1 + 2.7 * pop * pop * pop + 1.7 * pop * pop) );
                this.tap.alpha = age < V01QuestIntro.FocusTime ? 0 : 0.45 + 0.55 * Math.abs(Math.cos((age - V01QuestIntro.FocusTime) * 2.5));
            },
            /*V01QuestIntro.Draw end.*/

            /*V01QuestIntro.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "V01QuestIntro#OnDestroy", this ); }

                if (this.material != null) {
                    UnityEngine.Object.Destroy(this.material);
                }
            },
            /*V01QuestIntro.OnDestroy end.*/


        }
    });
    /*V01QuestIntro end.*/

    /*V01Sprunki start.*/
    Bridge.define("V01Sprunki", {
        $kind: 6,
        statics: {
            fields: {
                Sprunki: 0,
                Oren: 1,
                Raddy: 2,
                Clukr: 3,
                FunBot: 4,
                Vineria: 5,
                Gray: 6,
                Brud: 7,
                Garnold: 8,
                Lime: 9,
                Sky: 10,
                MrSun: 11,
                Durple: 12,
                MrTree: 13,
                Simon: 14,
                Tunner: 15,
                MrFunComputer: 16,
                Wenda: 17,
                Pinki: 18,
                Jevin: 19,
                Black: 20
            }
        }
    });
    /*V01Sprunki end.*/

    /*V01Tutorial start.*/
    Bridge.define("V01Tutorial", {
        $kind: 6,
        statics: {
            fields: {
                RotateCamera: 0,
                Move: 1,
                Skin: 2,
                Collect: 3,
                Complete: 4
            }
        }
    });
    /*V01Tutorial end.*/

    if ( MODULE_reflection ) {
    var $m = Bridge.setMetadata,
        $n = ["System","UnityEngine","MCGH.Imported","UnityEngine.UI","TMPro","UnityEngine.EventSystems","System.Collections.Generic"];

    /*GameController start.*/
    $m("GameController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"ApplySong","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"ApplySong","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"BlockingNormal","t":8,"pi":[{"n":"pos","pt":$n[1].Vector3,"ps":0},{"n":"delta","pt":$n[1].Vector3,"ps":1}],"sn":"BlockingNormal","rt":$n[1].Vector3,"p":[$n[1].Vector3,$n[1].Vector3]},{"a":2,"n":"Buy","t":8,"pi":[{"n":"id","pt":$n[0].Int32,"ps":0}],"sn":"Buy","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":2,"n":"Caught","t":8,"sn":"Caught","rt":$n[0].Void},{"a":1,"n":"CheckPad","t":8,"sn":"CheckPad","rt":$n[0].Void},{"a":2,"n":"Credit","t":8,"pi":[{"n":"add","pt":$n[0].Int64,"ps":0}],"sn":"Credit","rt":$n[0].Void,"p":[$n[0].Int64]},{"a":2,"n":"Earn","t":8,"pi":[{"n":"value","pt":$n[0].Int32,"ps":0}],"sn":"Earn","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"EndDeath","t":8,"sn":"EndDeath","rt":$n[0].Void},{"a":1,"n":"Equip","t":8,"pi":[{"n":"id","pt":$n[0].Int32,"ps":0}],"sn":"Equip","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":2,"n":"GoHome","t":8,"sn":"GoHome","rt":$n[0].Void},{"a":1,"n":"Integrate","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"Integrate","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"IntegrateVertical","t":8,"pi":[{"n":"pos","pt":$n[1].Vector3,"ps":0},{"n":"dt","pt":$n[0].Single,"ps":1}],"sn":"IntegrateVertical","rt":$n[1].Vector3,"p":[$n[1].Vector3,$n[0].Single]},{"a":2,"n":"Jump","t":8,"sn":"Jump","rt":$n[0].Void},{"a":1,"n":"KeepOutside","t":8,"pi":[{"n":"from","pt":$n[1].Vector3,"ps":0},{"n":"to","pt":$n[1].Vector3,"ps":1},{"n":"edge","pt":$n[1].Bounds,"ps":2}],"sn":"KeepOutside","rt":$n[1].Vector3,"p":[$n[1].Vector3,$n[1].Vector3,$n[1].Bounds]},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"Move","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"Move","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"MoveHome","t":8,"sn":"MoveHome","rt":$n[0].Void},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":2,"n":"Orbit","t":8,"pi":[{"n":"delta","pt":$n[1].Vector2,"ps":0}],"sn":"Orbit","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"Play","t":8,"pi":[{"n":"clip","pt":$n[1].AudioClip,"ps":0}],"sn":"Play","rt":$n[0].Void,"p":[$n[1].AudioClip]},{"a":2,"n":"PlayBurst","is":true,"t":8,"pi":[{"n":"burst","pt":$n[1].ParticleSystem,"ps":0},{"n":"position","pt":$n[1].Vector3,"ps":1}],"sn":"PlayBurst","rt":$n[0].Void,"p":[$n[1].ParticleSystem,$n[1].Vector3]},{"a":1,"n":"PlayBurstAtFeet","t":8,"sn":"PlayBurstAtFeet","rt":$n[0].Void},{"a":2,"n":"PlayEvent","t":8,"pi":[{"n":"clip","pt":$n[1].AudioClip,"ps":0}],"sn":"PlayEvent","rt":$n[0].Void,"p":[$n[1].AudioClip]},{"a":1,"n":"PlayOn","t":8,"pi":[{"n":"source","pt":$n[1].AudioSource,"ps":0},{"n":"clip","pt":$n[1].AudioClip,"ps":1},{"n":"gain","pt":$n[0].Single,"ps":2}],"sn":"PlayOn","rt":$n[0].Void,"p":[$n[1].AudioSource,$n[1].AudioClip,$n[0].Single]},{"a":1,"n":"PoseDeathArms","t":8,"sn":"PoseDeathArms","rt":$n[0].Void},{"a":2,"n":"Rebirth","t":8,"sn":"Rebirth","rt":$n[0].Void},{"a":2,"n":"RecoverFromFall","t":8,"sn":"RecoverFromFall","rt":$n[0].Void},{"a":1,"n":"ReleaseDeathFrame","t":8,"sn":"ReleaseDeathFrame","rt":$n[0].Void},{"a":1,"n":"ResetRespawnZoom","t":8,"sn":"ResetRespawnZoom","rt":$n[0].Void},{"a":2,"n":"Respawn","t":8,"pi":[{"n":"position","pt":$n[1].Vector3,"ps":0}],"sn":"Respawn","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":2,"n":"ReturnHome","t":8,"sn":"ReturnHome","rt":$n[0].Void},{"a":2,"n":"RewardFor","t":8,"pi":[{"n":"value","pt":$n[0].Int32,"ps":0}],"sn":"RewardFor","rt":$n[0].Int64,"p":[$n[0].Int32]},{"a":2,"n":"SetMusic","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"SetMusic","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":2,"n":"SetStage","t":8,"pi":[{"n":"active","pt":$n[0].Boolean,"ps":0}],"sn":"SetStage","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"ShowDeath","t":8,"pi":[{"n":"elapsed","pt":$n[0].Single,"ps":0}],"sn":"ShowDeath","rt":$n[0].Void,"p":[$n[0].Single]},{"a":2,"n":"Skin","t":8,"pi":[{"n":"id","pt":$n[0].Int32,"ps":0}],"sn":"Skin","rt":$n[2].SprunkiStoreConfig,"p":[$n[0].Int32]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"TickDeath","t":8,"sn":"TickDeath","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"UpdateCamera","t":8,"sn":"UpdateCamera","rt":$n[0].Void},{"a":1,"n":"UpdateGuide","t":8,"sn":"UpdateGuide","rt":$n[0].Void},{"a":2,"n":"Area","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_Area","t":8,"rt":$n[0].Int32,"fg":"Area","box":function ($v) { return Bridge.box($v, System.Int32);}},"fn":"Area"},{"a":2,"n":"Bonus","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_Bonus","t":8,"rt":$n[0].Single,"fg":"Bonus","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"Bonus"},{"a":2,"n":"Dying","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Dying","t":8,"rt":$n[0].Boolean,"fg":"Dying","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_Dying","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"Dying"},"fn":"Dying"},{"a":2,"n":"Goal","t":16,"rt":$n[0].Int64,"g":{"a":2,"n":"get_Goal","t":8,"rt":$n[0].Int64,"fg":"Goal"},"fn":"Goal"},{"a":2,"n":"MusicEnabled","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_MusicEnabled","t":8,"rt":$n[0].Boolean,"fg":"MusicEnabled","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"MusicEnabled"},{"a":2,"n":"Next","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_Next","t":8,"rt":$n[0].Int32,"fg":"Next","box":function ($v) { return Bridge.box($v, System.Int32);}},"fn":"Next"},{"a":2,"n":"coins","t":16,"rt":$n[0].Int64,"g":{"a":2,"n":"get_coins","t":8,"rt":$n[0].Int64,"fg":"coins"},"s":{"a":1,"n":"set_coins","t":8,"p":[$n[0].Int64],"rt":$n[0].Void,"fs":"coins"},"fn":"coins"},{"a":2,"n":"equipped","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_equipped","t":8,"rt":$n[0].Int32,"fg":"equipped","box":function ($v) { return Bridge.box($v, System.Int32);}},"s":{"a":1,"n":"set_equipped","t":8,"p":[$n[0].Int32],"rt":$n[0].Void,"fs":"equipped"},"fn":"equipped"},{"a":2,"n":"prestige","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_prestige","t":8,"rt":$n[0].Int32,"fg":"prestige","box":function ($v) { return Bridge.box($v, System.Int32);}},"s":{"a":1,"n":"set_prestige","t":8,"p":[$n[0].Int32],"rt":$n[0].Void,"fs":"prestige"},"fn":"prestige"},{"a":2,"n":"unlocked","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_unlocked","t":8,"rt":$n[0].Int32,"fg":"unlocked","box":function ($v) { return Bridge.box($v, System.Int32);}},"s":{"a":1,"n":"set_unlocked","t":8,"p":[$n[0].Int32],"rt":$n[0].Void,"fs":"unlocked"},"fn":"unlocked"},{"a":1,"n":"GroundMask","is":true,"t":4,"rt":$n[0].Int32,"sn":"GroundMask","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"Radius","is":true,"t":4,"rt":$n[0].Single,"sn":"Radius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"SolidMask","is":true,"t":4,"rt":$n[0].Int32,"sn":"SolidMask","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"animator","t":4,"rt":$n[1].Animator,"sn":"animator"},{"a":1,"n":"atMic","t":4,"rt":$n[0].Boolean,"sn":"atMic","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"cameraLength","t":4,"rt":$n[0].Single,"sn":"cameraLength","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"cameraRig","t":4,"rt":$n[1].Transform,"sn":"cameraRig"},{"a":1,"n":"caughtAirborne","t":4,"rt":$n[0].Boolean,"sn":"caughtAirborne","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"checkpointSmoke","t":4,"rt":$n[1].ParticleSystem,"sn":"checkpointSmoke"},{"a":2,"n":"coinsUntil","t":4,"rt":$n[0].Single,"sn":"coinsUntil","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"controlsTutorial","t":4,"rt":$n[1].GameObject,"sn":"controlsTutorial"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"costs","t":4,"rt":$n[0].Array.type(System.Int32),"sn":"costs"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"death","t":4,"rt":$n[1].AudioClip,"sn":"death"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"deathDisplayCamera","t":4,"rt":$n[1].Camera,"sn":"deathDisplayCamera"},{"a":1,"n":"deathDrop","t":4,"rt":$n[0].Single,"sn":"deathDrop","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"deathFrame","t":4,"rt":$n[1].RenderTexture,"sn":"deathFrame"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"deathPoints","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"deathPoints"},{"a":1,"n":"deathStart","t":4,"rt":$n[0].Single,"sn":"deathStart","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"deathView","t":4,"rt":$n[3].RawImage,"sn":"deathView"},{"a":1,"n":"distance","t":4,"rt":$n[0].Single,"sn":"distance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"dust","t":4,"rt":$n[1].ParticleSystem,"sn":"dust"},{"a":1,"n":"east","t":4,"rt":$n[0].Single,"sn":"east","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"eastWall","t":4,"rt":$n[1].BoxCollider,"sn":"eastWall"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"eventSource","t":4,"rt":$n[1].AudioSource,"sn":"eventSource"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"fail","t":4,"rt":$n[1].AudioClip,"sn":"fail"},{"a":1,"n":"fallDelay","t":4,"rt":$n[0].Single,"sn":"fallDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"follow","t":4,"rt":$n[1].Transform,"sn":"follow"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"gates","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"gates"},{"a":1,"n":"groundTime","t":4,"rt":$n[0].Single,"sn":"groundTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"grounded","t":4,"rt":$n[0].Boolean,"sn":"grounded","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"guide","t":4,"rt":$n[1].LineRenderer,"sn":"guide"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"home","t":4,"rt":$n[1].AudioClip,"sn":"home"},{"a":1,"n":"homeDistance","t":4,"rt":$n[0].Single,"sn":"homeDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"homePitch","t":4,"rt":$n[0].Single,"sn":"homePitch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"homeYaw","t":4,"rt":$n[0].Single,"sn":"homeYaw","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"hud","t":4,"rt":HuntHUD,"sn":"hud"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"human","t":4,"rt":$n[1].Transform,"sn":"human"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"jump","t":4,"rt":$n[1].AudioClip,"sn":"jump"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"jumpSource","t":4,"rt":$n[1].AudioSource,"sn":"jumpSource"},{"a":1,"n":"jumpTime","t":4,"rt":$n[0].Single,"sn":"jumpTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"lastGate","t":4,"rt":$n[0].Single,"sn":"lastGate","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"lastPad","t":4,"rt":$n[0].Int32,"sn":"lastPad","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"leftArm","t":4,"rt":$n[1].Transform,"sn":"leftArm"},{"a":1,"n":"leftElbowRest","t":4,"rt":$n[1].Quaternion,"sn":"leftElbowRest"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"leftForearm","t":4,"rt":$n[1].Transform,"sn":"leftForearm"},{"a":1,"n":"leftRest","t":4,"rt":$n[1].Quaternion,"sn":"leftRest"},{"a":1,"n":"manualSong","t":4,"rt":$n[0].Boolean,"sn":"manualSong","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"model","t":4,"rt":$n[1].GameObject,"sn":"model"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"morph","t":4,"rt":$n[1].AudioClip,"sn":"morph"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"morphDust","t":4,"rt":$n[1].ParticleSystem,"sn":"morphDust"},{"a":2,"n":"muteOthers","t":4,"rt":$n[0].Boolean,"sn":"muteOthers","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"muted","t":4,"rt":$n[0].Boolean,"sn":"muted","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"nickname","t":4,"rt":$n[1].GameObject,"sn":"nickname"},{"a":1,"n":"north","t":4,"rt":$n[0].Single,"sn":"north","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"northWall","t":4,"rt":$n[1].BoxCollider,"sn":"northWall"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"open","t":4,"rt":$n[1].AudioClip,"sn":"open"},{"a":2,"n":"owned","t":4,"rt":$n[0].Array.type(System.Boolean),"sn":"owned"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"pads","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"pads"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"pickup","t":4,"rt":$n[1].AudioClip,"sn":"pickup"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pickupSource","t":4,"rt":$n[1].AudioSource,"sn":"pickupSource"},{"a":1,"n":"pitch","t":4,"rt":$n[0].Single,"sn":"pitch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"player","t":4,"rt":$n[1].Transform,"sn":"player"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"playerName","t":4,"rt":$n[4].TMP_Text,"sn":"playerName"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"poof","t":4,"rt":$n[1].ParticleSystem,"sn":"poof"},{"a":1,"n":"posingArms","t":4,"rt":$n[0].Boolean,"sn":"posingArms","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"rebirth","t":4,"rt":$n[1].AudioClip,"sn":"rebirth"},{"a":1,"n":"respawnZoomStart","t":4,"rt":$n[0].Single,"sn":"respawnZoomStart","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rightArm","t":4,"rt":$n[1].Transform,"sn":"rightArm"},{"a":1,"n":"rightElbowRest","t":4,"rt":$n[1].Quaternion,"sn":"rightElbowRest"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rightForearm","t":4,"rt":$n[1].Transform,"sn":"rightForearm"},{"a":1,"n":"rightRest","t":4,"rt":$n[1].Quaternion,"sn":"rightRest"},{"a":1,"n":"safePosition","t":4,"rt":$n[1].Vector3,"sn":"safePosition"},{"a":1,"n":"safety","t":4,"rt":$n[0].Single,"sn":"safety","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"shopEdge","t":4,"rt":$n[1].Bounds,"sn":"shopEdge"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"shopWall","t":4,"rt":$n[1].BoxCollider,"sn":"shopWall"},{"a":2,"n":"singing","t":4,"rt":$n[0].Boolean,"sn":"singing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"song","t":4,"rt":$n[1].ParticleSystem,"sn":"song"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"sound","t":4,"rt":$n[1].AudioSource,"sn":"sound"},{"a":2,"n":"speedUntil","t":4,"rt":$n[0].Single,"sn":"speedUntil","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"standingPosition","t":4,"rt":$n[1].Vector3,"sn":"standingPosition"},{"a":1,"n":"start","t":4,"rt":$n[1].Vector3,"sn":"start"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"steps","t":4,"rt":$n[1].AudioSource,"sn":"steps"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"stick","t":4,"rt":GameplayPointer,"sn":"stick"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"store","t":4,"rt":$n[2].SprunkiStoreConfigs,"sn":"store"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"tutorial","t":4,"rt":$n[1].GameObject,"sn":"tutorial"},{"a":1,"n":"upright","t":4,"rt":$n[1].Quaternion,"sn":"upright"},{"a":1,"n":"velocity","t":4,"rt":$n[1].Vector3,"sn":"velocity"},{"a":1,"n":"vertical","t":4,"rt":$n[0].Single,"sn":"vertical","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"voice","t":4,"rt":HuntVoice,"sn":"voice"},{"a":1,"n":"west","t":4,"rt":$n[0].Single,"sn":"west","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"westWall","t":4,"rt":$n[1].BoxCollider,"sn":"westWall"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"win","t":4,"rt":$n[1].AudioClip,"sn":"win"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"world","t":4,"rt":HuntWorld,"sn":"world"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"worldCamera","t":4,"rt":$n[1].Camera,"sn":"worldCamera"},{"a":1,"n":"yaw","t":4,"rt":$n[0].Single,"sn":"yaw","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"zoneEdge","t":4,"rt":$n[1].Bounds,"sn":"zoneEdge"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"zoneWall","t":4,"rt":$n[1].BoxCollider,"sn":"zoneWall"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"zones","t":4,"rt":$n[0].Array.type(System.String),"sn":"zones"},{"a":1,"backing":true,"n":"<Dying>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"Dying","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"backing":true,"n":"<coins>k__BackingField","t":4,"rt":$n[0].Int64,"sn":"coins"},{"a":1,"backing":true,"n":"<equipped>k__BackingField","t":4,"rt":$n[0].Int32,"sn":"equipped","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"backing":true,"n":"<prestige>k__BackingField","t":4,"rt":$n[0].Int32,"sn":"prestige","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"backing":true,"n":"<unlocked>k__BackingField","t":4,"rt":$n[0].Int32,"sn":"unlocked","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*GameController end.*/

    /*GameplayPointer start.*/
    $m("GameplayPointer", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":2,"n":"OnDrag","t":8,"pi":[{"n":"e","pt":$n[5].PointerEventData,"ps":0}],"sn":"OnDrag","rt":$n[0].Void,"p":[$n[5].PointerEventData]},{"a":2,"n":"OnPointerDown","t":8,"pi":[{"n":"e","pt":$n[5].PointerEventData,"ps":0}],"sn":"OnPointerDown","rt":$n[0].Void,"p":[$n[5].PointerEventData]},{"a":2,"n":"OnPointerUp","t":8,"pi":[{"n":"e","pt":$n[5].PointerEventData,"ps":0}],"sn":"OnPointerUp","rt":$n[0].Void,"p":[$n[5].PointerEventData]},{"a":1,"n":"Release","t":8,"sn":"Release","rt":$n[0].Void},{"a":1,"n":"UpdateStick","t":8,"pi":[{"n":"e","pt":$n[5].PointerEventData,"ps":0}],"sn":"UpdateStick","rt":$n[0].Void,"p":[$n[5].PointerEventData]},{"a":2,"n":"Move","t":16,"rt":$n[1].Vector2,"g":{"a":2,"n":"get_Move","t":8,"rt":$n[1].Vector2,"fg":"Move"},"s":{"a":1,"n":"set_Move","t":8,"p":[$n[1].Vector2],"rt":$n[0].Void,"fs":"Move"},"fn":"Move"},{"a":1,"n":"finger","t":4,"rt":$n[0].Int32,"sn":"finger","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"game","t":4,"rt":GameController,"sn":"game"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"jump","t":4,"rt":$n[0].Boolean,"sn":"jump","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"pad","t":4,"rt":$n[1].RectTransform,"sn":"pad"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"thumb","t":4,"rt":$n[1].RectTransform,"sn":"thumb"},{"a":1,"backing":true,"n":"<Move>k__BackingField","t":4,"rt":$n[1].Vector2,"sn":"Move"}]}; }, $n);
    /*GameplayPointer end.*/

    /*HuntHUD start.*/
    $m("HuntHUD", function () { return {"nested":[HuntHUD.CrystalPopup],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Amount","is":true,"t":8,"pi":[{"n":"n","pt":$n[0].Int64,"ps":0}],"sn":"Amount","rt":$n[0].String,"p":[$n[0].Int64]},{"a":1,"n":"Animate","t":8,"pi":[{"n":"label","pt":$n[4].TMP_Text,"ps":0},{"n":"end","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"Animate","rt":$n[0].Void,"p":[$n[4].TMP_Text,$n[0].Single,$n[0].Single]},{"a":1,"n":"AnimateRays","t":8,"sn":"AnimateRays","rt":$n[0].Void},{"a":1,"n":"AnimateRebirth","t":8,"sn":"AnimateRebirth","rt":$n[0].Void},{"a":2,"n":"Bind","t":8,"pi":[{"n":"owner","pt":GameController,"ps":0}],"sn":"Bind","rt":$n[0].Void,"p":[GameController]},{"a":2,"n":"Boost","t":8,"pi":[{"n":"speed","pt":$n[0].Boolean,"ps":0}],"sn":"Boost","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":2,"n":"ClearShortage","t":8,"sn":"ClearShortage","rt":$n[0].Void},{"a":2,"n":"Clock","is":true,"t":8,"pi":[{"n":"time","pt":$n[0].Single,"ps":0}],"sn":"Clock","rt":$n[0].String,"p":[$n[0].Single]},{"a":1,"n":"ClosePanel","t":8,"pi":[{"n":"panel","pt":$n[1].GameObject,"ps":0}],"sn":"ClosePanel","rt":$n[0].Void,"p":[$n[1].GameObject]},{"a":1,"n":"DrawPickup","t":8,"pi":[{"n":"item","pt":HuntHUD.CrystalPopup,"ps":0},{"n":"age","pt":$n[0].Single,"ps":1}],"sn":"DrawPickup","rt":$n[0].Void,"p":[HuntHUD.CrystalPopup,$n[0].Single]},{"a":2,"n":"Gain","t":8,"pi":[{"n":"n","pt":$n[0].Int64,"ps":0}],"sn":"Gain","rt":$n[0].Void,"p":[$n[0].Int64]},{"a":2,"n":"HideMusicHint","t":8,"sn":"HideMusicHint","rt":$n[0].Void},{"a":2,"n":"NotEnough","t":8,"sn":"NotEnough","rt":$n[0].Void},{"a":2,"n":"Notice","t":8,"pi":[{"n":"text","pt":$n[0].String,"ps":0}],"sn":"Notice","rt":$n[0].Void,"p":[$n[0].String]},{"a":2,"n":"OnMorph","t":8,"sn":"OnMorph","rt":$n[0].Void},{"a":2,"n":"Refresh","t":8,"sn":"Refresh","rt":$n[0].Void},{"a":1,"n":"RefreshClock","t":8,"sn":"RefreshClock","rt":$n[0].Void},{"a":2,"n":"Reward","t":8,"pi":[{"n":"text","pt":$n[0].String,"ps":0}],"sn":"Reward","rt":$n[0].Void,"p":[$n[0].String]},{"a":1,"n":"Roll","t":8,"sn":"Roll","rt":$n[0].Void},{"a":1,"n":"Show","t":8,"pi":[{"n":"label","pt":$n[4].TMP_Text,"ps":0},{"n":"text","pt":$n[0].String,"ps":1}],"sn":"Show","rt":$n[0].Void,"p":[$n[4].TMP_Text,$n[0].String]},{"a":1,"n":"ShowPanel","t":8,"pi":[{"n":"panel","pt":$n[1].GameObject,"ps":0}],"sn":"ShowPanel","rt":$n[0].Void,"p":[$n[1].GameObject]},{"a":2,"n":"ShowRebirth","t":8,"sn":"ShowRebirth","rt":$n[0].Void},{"a":2,"n":"ShowSong","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"ShowSong","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"Toggle","t":8,"pi":[{"n":"i","pt":$n[0].Int32,"ps":0},{"n":"flag","pt":$n[0].Boolean,"ps":1}],"sn":"Toggle","rt":$n[0].Void,"p":[$n[0].Int32,$n[0].Boolean]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"UpdateBoost","t":8,"pi":[{"n":"icon","pt":$n[3].Image,"ps":0},{"n":"label","pt":$n[4].TMP_Text,"ps":1},{"n":"remaining","pt":$n[0].Single,"ps":2}],"sn":"UpdateBoost","rt":$n[0].Void,"p":[$n[3].Image,$n[4].TMP_Text,$n[0].Single]},{"a":1,"n":"UpdatePickups","t":8,"sn":"UpdatePickups","rt":$n[0].Void},{"a":1,"n":"PickupFade","is":true,"t":4,"rt":$n[0].Single,"sn":"PickupFade","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"PickupHold","is":true,"t":4,"rt":$n[0].Single,"sn":"PickupHold","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"available","t":4,"rt":$n[0].Single,"sn":"available","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"closeFrames","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"closeFrames"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"closeReset","t":4,"rt":$n[3].Button,"sn":"closeReset"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"closeSound","t":4,"rt":$n[1].AudioClip,"sn":"closeSound"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"closeSpin","t":4,"rt":$n[3].Button,"sn":"closeSpin"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"coinBoost","t":4,"rt":$n[3].Button,"sn":"coinBoost"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"coinBoostIcon","t":4,"rt":$n[3].Image,"sn":"coinBoostIcon"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"coinTime","t":4,"rt":$n[4].TMP_Text,"sn":"coinTime"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"crystalRange","t":4,"rt":$n[0].Single,"sn":"crystalRange","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"from","t":4,"rt":$n[0].Single,"sn":"from","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"game","t":4,"rt":GameController,"sn":"game"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"gray","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"gray"},{"a":1,"n":"hintBase","t":4,"rt":$n[1].Vector2,"sn":"hintBase"},{"a":1,"n":"hintSeen","t":4,"rt":$n[0].Boolean,"sn":"hintSeen","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"hintStart","t":4,"rt":$n[0].Single,"sn":"hintStart","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"home","t":4,"rt":$n[3].Button,"sn":"home"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"icons","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"icons"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"layout","t":4,"rt":LayoutController,"sn":"layout"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"message","t":4,"rt":$n[4].TMP_Text,"sn":"message"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"music","t":4,"rt":$n[3].Button,"sn":"music"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"musicHint","t":4,"rt":$n[1].RectTransform,"sn":"musicHint"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"mute","t":4,"rt":$n[3].Button,"sn":"mute"},{"a":1,"n":"nextClock","t":4,"rt":$n[0].Single,"sn":"nextClock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"nextCost","t":4,"rt":$n[4].TMP_Text,"sn":"nextCost"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"nextName","t":4,"rt":$n[4].TMP_Text,"sn":"nextName"},{"a":1,"n":"nextPickup","t":4,"rt":$n[0].Int32,"sn":"nextPickup","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"offIcons","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"offIcons"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"onIcons","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"onIcons"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"openFrames","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"openFrames"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"others","t":4,"rt":$n[3].Button,"sn":"others"},{"a":1,"n":"payout","t":4,"rt":$n[0].Int64,"sn":"payout"},{"a":1,"n":"pendingRewards","t":4,"rt":$n[6].Queue$1(System.String),"sn":"pendingRewards","ro":true},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"pickups","t":4,"rt":System.Array.type(HuntHUD.CrystalPopup),"sn":"pickups"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"popupSound","t":4,"rt":$n[1].AudioClip,"sn":"popupSound"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"pressFrames","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"pressFrames"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"prices","t":4,"rt":System.Array.type(TMPro.TMP_Text),"sn":"prices"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"progress","t":4,"rt":$n[3].Image,"sn":"progress"},{"a":1,"n":"progressColor","t":4,"rt":$n[1].Color,"sn":"progressColor"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"rayLayer","t":4,"rt":$n[1].RectTransform,"sn":"rayLayer"},{"a":1,"n":"raysStarted","t":4,"rt":$n[0].Single,"sn":"raysStarted","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"readyColor","t":4,"rt":$n[1].Color,"sn":"readyColor"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"rebirth","t":4,"rt":$n[3].Button,"sn":"rebirth"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"rebirthCount","t":4,"rt":$n[4].TMP_Text,"sn":"rebirthCount"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"rebirthFill","t":4,"rt":$n[3].Image,"sn":"rebirthFill"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"rebirthNotify","t":4,"rt":$n[1].GameObject,"sn":"rebirthNotify"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"rebirthReady","t":4,"rt":$n[1].GameObject,"sn":"rebirthReady"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"rebirthTotal","t":4,"rt":$n[4].TMP_Text,"sn":"rebirthTotal"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"rebirthWindow","t":4,"rt":$n[1].GameObject,"sn":"rebirthWindow"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"red","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"red"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"reset","t":4,"rt":$n[3].Button,"sn":"reset"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"reward","t":4,"rt":$n[4].TMP_Text,"sn":"reward"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"rewardRays","t":4,"rt":System.Array.type(UnityEngine.UI.RawImage),"sn":"rewardRays"},{"a":1,"n":"rewardUntil","t":4,"rt":$n[0].Single,"sn":"rewardUntil","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"rewards","t":4,"rt":$n[0].Array.type(System.Int32),"sn":"rewards"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"roll","t":4,"rt":$n[3].Button,"sn":"roll"},{"a":1,"n":"sector","t":4,"rt":$n[0].Int32,"sn":"sector","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"shortage","t":4,"rt":$n[4].TMP_Text,"sn":"shortage"},{"a":1,"n":"shortageEnd","t":4,"rt":$n[0].Single,"sn":"shortageEnd","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"sparkle","t":4,"rt":$n[0].Boolean,"sn":"sparkle","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"speedBoost","t":4,"rt":$n[3].Button,"sn":"speedBoost"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"speedBoostIcon","t":4,"rt":$n[3].Image,"sn":"speedBoostIcon"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"speedTime","t":4,"rt":$n[4].TMP_Text,"sn":"speedTime"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"spin","t":4,"rt":$n[3].Button,"sn":"spin"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"spinReady","t":4,"rt":$n[1].GameObject,"sn":"spinReady"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"spinSound","t":4,"rt":$n[1].AudioClip,"sn":"spinSound"},{"a":1,"n":"spinStart","t":4,"rt":$n[0].Single,"sn":"spinStart","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"spinTime","t":4,"rt":$n[4].TMP_Text,"sn":"spinTime"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"spinWin","t":4,"rt":$n[1].AudioClip,"sn":"spinWin"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"spinnerIcon","t":4,"rt":$n[1].RectTransform,"sn":"spinnerIcon"},{"a":1,"n":"spinning","t":4,"rt":$n[0].Boolean,"sn":"spinning","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"to","t":4,"rt":$n[0].Single,"sn":"to","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"unlockBonus","t":4,"rt":$n[4].TMP_Text,"sn":"unlockBonus"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"unlockCaption","t":4,"rt":$n[4].TMP_Text,"sn":"unlockCaption"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"unlockCrystal","t":4,"rt":$n[3].Image,"sn":"unlockCrystal"},{"a":1,"n":"unlockEnd","t":4,"rt":$n[0].Single,"sn":"unlockEnd","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"unlockIcon","t":4,"rt":$n[3].Image,"sn":"unlockIcon"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"unlockShade","t":4,"rt":$n[3].Image,"sn":"unlockShade"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"unlockText","t":4,"rt":$n[1].RectTransform,"sn":"unlockText"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"unlockTitle","t":4,"rt":$n[4].TMP_Text,"sn":"unlockTitle"},{"a":1,"n":"until","t":4,"rt":$n[0].Single,"sn":"until","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"wallet","t":4,"rt":$n[4].TMP_Text,"sn":"wallet"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"wheel","t":4,"rt":$n[1].Transform,"sn":"wheel"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"wheelTime","t":4,"rt":$n[4].TMP_Text,"sn":"wheelTime"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"wheelWindow","t":4,"rt":$n[1].GameObject,"sn":"wheelWindow"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"yellow","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"yellow"}]}; }, $n);
    /*HuntHUD end.*/

    /*HuntHUD+CrystalPopup start.*/
    $m("HuntHUD.CrystalPopup", function () { return {"td":HuntHUD,"att":1056770,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"end","t":4,"rt":$n[0].Single,"sn":"end","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"icon","t":4,"rt":$n[3].Image,"sn":"icon"},{"a":2,"n":"label","t":4,"rt":$n[4].TMP_Text,"sn":"label"},{"a":2,"n":"origin","t":4,"rt":$n[1].Vector2,"sn":"origin"}]}; }, $n);
    /*HuntHUD+CrystalPopup end.*/

    /*HuntUIEffect start.*/
    $m("HuntUIEffect", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Begin","t":8,"pi":[{"n":"samples","pt":System.Array.type(UnityEngine.Vector2),"ps":0}],"sn":"Begin","rt":$n[0].Void,"p":[System.Array.type(UnityEngine.Vector2)]},{"a":2,"n":"Close","t":8,"sn":"Close","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":2,"n":"OnPointerDown","t":8,"pi":[{"n":"data","pt":$n[5].PointerEventData,"ps":0}],"sn":"OnPointerDown","rt":$n[0].Void,"p":[$n[5].PointerEventData]},{"a":2,"n":"Open","t":8,"sn":"Open","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"baseScale","t":4,"rt":$n[1].Vector3,"sn":"baseScale"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"button","t":4,"rt":$n[3].Button,"sn":"button"},{"a":1,"n":"closing","t":4,"rt":$n[0].Boolean,"sn":"closing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"frames","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"frames"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"hud","t":4,"rt":HuntHUD,"sn":"hud"},{"a":1,"n":"started","t":4,"rt":$n[0].Single,"sn":"started","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*HuntUIEffect end.*/

    /*HuntVoice start.*/
    $m("HuntVoice", function () { return {"att":1048833,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[System.Array.type(UnityEngine.AudioSource)],"pi":[{"n":"audio","pt":System.Array.type(UnityEngine.AudioSource),"ps":0}],"sn":"ctor"},{"a":2,"n":"Tick","t":8,"pi":[{"n":"active","pt":$n[0].Boolean,"ps":0},{"n":"muted","pt":$n[0].Boolean,"ps":1}],"sn":"Tick","rt":$n[0].Void,"p":[$n[0].Boolean,$n[0].Boolean]},{"a":2,"n":"TickAtDistance","t":8,"pi":[{"n":"active","pt":$n[0].Boolean,"ps":0},{"n":"muted","pt":$n[0].Boolean,"ps":1},{"n":"listener","pt":$n[1].Vector3,"ps":2},{"n":"emitter","pt":$n[1].Vector3,"ps":3},{"n":"near","pt":$n[0].Single,"ps":4},{"n":"far","pt":$n[0].Single,"ps":5},{"n":"peak","pt":$n[0].Single,"ps":6}],"sn":"TickAtDistance","rt":$n[0].Void,"p":[$n[0].Boolean,$n[0].Boolean,$n[1].Vector3,$n[1].Vector3,$n[0].Single,$n[0].Single,$n[0].Single]},{"a":1,"n":"TickVoice","t":8,"pi":[{"n":"active","pt":$n[0].Boolean,"ps":0},{"n":"muted","pt":$n[0].Boolean,"ps":1},{"n":"gain","pt":$n[0].Single,"ps":2}],"sn":"TickVoice","rt":$n[0].Void,"p":[$n[0].Boolean,$n[0].Boolean,$n[0].Single]},{"a":2,"n":"HasClip","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_HasClip","t":8,"rt":$n[0].Boolean,"fg":"HasClip","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"HasClip"},{"a":1,"n":"current","t":4,"rt":$n[1].AudioSource,"sn":"current"},{"a":1,"n":"lastBeat","t":4,"rt":$n[0].Int32,"sn":"lastBeat","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"sources","t":4,"rt":System.Array.type(UnityEngine.AudioSource),"sn":"sources","ro":true},{"a":1,"n":"tick","t":4,"rt":$n[2].MusicTick,"sn":"tick","ro":true,"box":function ($v) { return Bridge.box($v, MCGH.Imported.MusicTick, System.Enum.toStringFn(MCGH.Imported.MusicTick));}}]}; }, $n);
    /*HuntVoice end.*/

    /*HuntWorld start.*/
    $m("HuntWorld", function () { return {"nested":[HuntWorld.Zone,HuntWorld.Bot],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Begin","t":8,"pi":[{"n":"owner","pt":GameController,"ps":0}],"sn":"Begin","rt":$n[0].Void,"p":[GameController]},{"a":1,"n":"Chase","t":8,"pi":[{"n":"t","pt":$n[1].Transform,"ps":0},{"n":"point","pt":$n[1].Vector3,"ps":1},{"n":"speedValue","pt":$n[0].Single,"ps":2},{"n":"turnSpeed","dv":9.0,"o":true,"pt":$n[0].Single,"ps":3}],"sn":"Chase","rt":$n[0].Void,"p":[$n[1].Transform,$n[1].Vector3,$n[0].Single,$n[0].Single]},{"a":1,"n":"Collect","t":8,"pi":[{"n":"z","pt":HuntWorld.Zone,"ps":0},{"n":"j","pt":$n[0].Int32,"ps":1}],"sn":"Collect","rt":$n[0].Void,"p":[HuntWorld.Zone,$n[0].Int32]},{"a":1,"n":"Course","t":8,"pi":[{"n":"p","pt":$n[1].Vector3,"ps":0}],"sn":"Course","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":2,"n":"FaceSigns","t":8,"sn":"FaceSigns","rt":$n[0].Void},{"a":1,"n":"Patrol","t":8,"pi":[{"n":"b","pt":HuntWorld.Bot,"ps":0},{"n":"index","pt":$n[0].Int32,"ps":1}],"sn":"Patrol","rt":$n[0].Void,"p":[HuntWorld.Bot,$n[0].Int32]},{"a":2,"n":"Tick","t":8,"sn":"Tick","rt":$n[0].Void},{"a":2,"n":"TouchGround","t":8,"pi":[{"n":"c","pt":$n[1].Collider,"ps":0}],"sn":"TouchGround","rt":$n[0].Void,"p":[$n[1].Collider]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"bonus","t":4,"rt":$n[1].BoxCollider,"sn":"bonus"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"bots","t":4,"rt":System.Array.type(HuntWorld.Bot),"sn":"bots"},{"a":1,"n":"burn","t":4,"rt":$n[0].Boolean,"sn":"burn","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"checkpoint","t":4,"rt":$n[1].Transform,"sn":"checkpoint"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"course","t":4,"rt":$n[1].BoxCollider,"sn":"course"},{"a":1,"n":"enemyVoices","t":4,"rt":System.Array.type(HuntVoice),"sn":"enemyVoices"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"finish","t":4,"rt":$n[1].BoxCollider,"sn":"finish"},{"a":1,"n":"game","t":4,"rt":GameController,"sn":"game"},{"a":2,"n":"inParkour","t":4,"rt":$n[0].Boolean,"sn":"inParkour","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"lava","t":4,"rt":System.Array.type(UnityEngine.BoxCollider),"sn":"lava"},{"a":1,"n":"locked","t":4,"rt":$n[0].Single,"sn":"locked","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"monsterMusic","t":4,"rt":System.Array.type(UnityEngine.AudioSource),"sn":"monsterMusic"},{"a":1,"n":"nextSecond","t":4,"rt":$n[0].Single,"sn":"nextSecond","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"prize","t":4,"rt":$n[4].TMP_Text,"sn":"prize"},{"a":1,"n":"reserved","t":4,"rt":$n[0].Array.type(System.Boolean),"sn":"reserved"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"signs","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"signs"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"speed","t":4,"rt":$n[1].BoxCollider,"sn":"speed"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"stage","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"stage"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"wall","t":4,"rt":$n[1].Transform,"sn":"wall"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"wallText","t":4,"rt":$n[4].TMP_Text,"sn":"wallText"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"warning","t":4,"rt":$n[1].AudioSource,"sn":"warning"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"zones","t":4,"rt":System.Array.type(HuntWorld.Zone),"sn":"zones"}]}; }, $n);
    /*HuntWorld end.*/

    /*HuntWorld+Zone start.*/
    $m("HuntWorld.Zone", function () { return {"td":HuntWorld,"att":1056770,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"anim","t":4,"rt":$n[1].Animator,"sn":"anim"},{"a":2,"n":"cameraRadius","t":4,"rt":$n[0].Single,"sn":"cameraRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"contactRadius","t":4,"rt":$n[0].Single,"sn":"contactRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"crystals","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"crystals"},{"a":2,"n":"home","t":4,"rt":$n[1].Vector3,"sn":"home"},{"a":2,"n":"monster","t":4,"rt":$n[1].Transform,"sn":"monster"},{"a":2,"n":"ready","t":4,"rt":$n[0].Array.type(System.Single),"sn":"ready"},{"a":2,"n":"value","t":4,"rt":$n[0].Int32,"sn":"value","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*HuntWorld+Zone end.*/

    /*HuntWorld+Bot start.*/
    $m("HuntWorld.Bot", function () { return {"td":HuntWorld,"att":1056770,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"animator","t":4,"rt":$n[1].Animator,"sn":"animator"},{"a":2,"n":"body","t":4,"rt":$n[1].Transform,"sn":"body"},{"a":2,"n":"deathBurst","t":4,"rt":$n[1].ParticleSystem,"sn":"deathBurst"},{"a":2,"n":"goal","t":4,"rt":$n[0].Int32,"sn":"goal","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"movement","t":4,"rt":$n[1].ParticleSystem,"sn":"movement"},{"a":2,"n":"nextPerformance","t":4,"rt":$n[0].Single,"sn":"nextPerformance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"notes","t":4,"rt":$n[1].ParticleSystem,"sn":"notes"},{"a":2,"n":"safety","t":4,"rt":$n[0].Single,"sn":"safety","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"searchAt","t":4,"rt":$n[0].Single,"sn":"searchAt","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"slot","t":4,"rt":$n[0].Int32,"sn":"slot","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"songEnd","t":4,"rt":$n[0].Single,"sn":"songEnd","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"start","t":4,"rt":$n[1].Vector3,"sn":"start"},{"a":2,"n":"timeout","t":4,"rt":$n[0].Single,"sn":"timeout","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"voice","t":4,"rt":HuntVoice,"sn":"voice"},{"a":2,"n":"voices","t":4,"rt":System.Array.type(UnityEngine.AudioSource),"sn":"voices"},{"a":2,"n":"zone","t":4,"rt":$n[0].Int32,"sn":"zone","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*HuntWorld+Bot end.*/

    /*LayoutController start.*/
    $m("LayoutController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"GetPopupScale","t":8,"pi":[{"n":"panel","pt":$n[1].RectTransform,"ps":0}],"sn":"GetPopupScale","rt":$n[0].Single,"p":[$n[1].RectTransform],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"height","t":4,"rt":$n[0].Int32,"sn":"height","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"popups","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"popups"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"scaler","t":4,"rt":$n[3].CanvasScaler,"sn":"scaler"},{"a":1,"n":"width","t":4,"rt":$n[0].Int32,"sn":"width","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*LayoutController end.*/

    /*V01Sprunki start.*/
    $m("V01Sprunki", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Black","is":true,"t":4,"rt":V01Sprunki,"sn":"Black","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Brud","is":true,"t":4,"rt":V01Sprunki,"sn":"Brud","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Clukr","is":true,"t":4,"rt":V01Sprunki,"sn":"Clukr","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Durple","is":true,"t":4,"rt":V01Sprunki,"sn":"Durple","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"FunBot","is":true,"t":4,"rt":V01Sprunki,"sn":"FunBot","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Garnold","is":true,"t":4,"rt":V01Sprunki,"sn":"Garnold","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Gray","is":true,"t":4,"rt":V01Sprunki,"sn":"Gray","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Jevin","is":true,"t":4,"rt":V01Sprunki,"sn":"Jevin","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Lime","is":true,"t":4,"rt":V01Sprunki,"sn":"Lime","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"MrFunComputer","is":true,"t":4,"rt":V01Sprunki,"sn":"MrFunComputer","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"MrSun","is":true,"t":4,"rt":V01Sprunki,"sn":"MrSun","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"MrTree","is":true,"t":4,"rt":V01Sprunki,"sn":"MrTree","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Oren","is":true,"t":4,"rt":V01Sprunki,"sn":"Oren","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Pinki","is":true,"t":4,"rt":V01Sprunki,"sn":"Pinki","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Raddy","is":true,"t":4,"rt":V01Sprunki,"sn":"Raddy","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Simon","is":true,"t":4,"rt":V01Sprunki,"sn":"Simon","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Sky","is":true,"t":4,"rt":V01Sprunki,"sn":"Sky","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Sprunki","is":true,"t":4,"rt":V01Sprunki,"sn":"Sprunki","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Tunner","is":true,"t":4,"rt":V01Sprunki,"sn":"Tunner","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Vineria","is":true,"t":4,"rt":V01Sprunki,"sn":"Vineria","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"a":2,"n":"Wenda","is":true,"t":4,"rt":V01Sprunki,"sn":"Wenda","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}}]}; }, $n);
    /*V01Sprunki end.*/

    /*V01CardStats start.*/
    $m("V01CardStats", function () { return {"att":1048841,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"coin","t":4,"rt":$n[0].Single,"sn":"coin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"id","t":4,"rt":$n[0].Int32,"sn":"id","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"label","t":4,"rt":$n[0].String,"sn":"label"},{"a":2,"n":"price","t":4,"rt":$n[0].Int32,"sn":"price","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"speed","t":4,"rt":$n[0].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*V01CardStats end.*/

    /*V01CardPopup start.*/
    $m("V01CardPopup", function () { return {"nested":[V01CardPopup.Card],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Arrange","t":8,"pi":[{"n":"landscape","pt":$n[0].Boolean,"ps":0}],"sn":"Arrange","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":2,"n":"Bind","t":8,"pi":[{"n":"owner","pt":V01GameController,"ps":0}],"sn":"Bind","rt":$n[0].Void,"p":[V01GameController]},{"a":1,"n":"EnlargeTall","t":8,"pi":[{"n":"icon","pt":$n[3].Image,"ps":0},{"n":"tall","pt":$n[0].Boolean,"ps":1}],"sn":"EnlargeTall","rt":$n[0].Void,"p":[$n[3].Image,$n[0].Boolean]},{"a":1,"n":"Pick","t":8,"pi":[{"n":"index","pt":$n[0].Int32,"ps":0}],"sn":"Pick","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"ShakeDenied","t":8,"sn":"ShakeDenied","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"ClickTime","is":true,"t":4,"rt":$n[0].Single,"sn":"ClickTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"DenyTime","is":true,"t":4,"rt":$n[0].Single,"sn":"DenyTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"affordable","t":4,"rt":$n[0].Array.type(System.Boolean),"sn":"affordable"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"cards","t":4,"rt":System.Array.type(V01CardPopup.Card),"sn":"cards"},{"a":1,"n":"chosen","t":4,"rt":$n[0].Int32,"sn":"chosen","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"clicked","t":4,"rt":$n[0].Single,"sn":"clicked","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"denied","t":4,"rt":$n[0].Int32,"sn":"denied","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"deniedAt","t":4,"rt":$n[0].Single,"sn":"deniedAt","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"effect","t":4,"rt":V01HuntUIEffect,"sn":"effect"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"expensive","t":4,"rt":$n[1].Color,"sn":"expensive"},{"a":1,"n":"game","t":4,"rt":V01GameController,"sn":"game"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"landscapeSize","t":4,"rt":$n[1].Vector2,"sn":"landscapeSize"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"landscapeStep","t":4,"rt":$n[0].Single,"sn":"landscapeStep","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"portraitSize","t":4,"rt":$n[1].Vector2,"sn":"portraitSize"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"portraitStep","t":4,"rt":$n[1].Vector2,"sn":"portraitStep"},{"a":1,"n":"stats","t":4,"rt":System.Array.type(V01CardStats),"sn":"stats"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"tallScale","t":4,"rt":$n[0].Single,"sn":"tallScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"title","t":4,"rt":$n[1].RectTransform,"sn":"title"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"titleHeight","t":4,"rt":$n[0].Single,"sn":"titleHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*V01CardPopup end.*/

    /*V01CardPopup+Card start.*/
    $m("V01CardPopup.Card", function () { return {"td":V01CardPopup,"att":1056770,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"button","t":4,"rt":$n[3].Button,"sn":"button"},{"a":2,"n":"coin","t":4,"rt":$n[4].TMP_Text,"sn":"coin"},{"a":2,"n":"flash","t":4,"rt":$n[3].Image,"sn":"flash"},{"a":2,"n":"icon","t":4,"rt":$n[3].Image,"sn":"icon"},{"a":2,"n":"price","t":4,"rt":$n[4].TMP_Text,"sn":"price"},{"a":2,"n":"root","t":4,"rt":$n[1].RectTransform,"sn":"root"},{"a":2,"n":"speed","t":4,"rt":$n[4].TMP_Text,"sn":"speed"},{"a":2,"n":"title","t":4,"rt":$n[4].TMP_Text,"sn":"title"}]}; }, $n);
    /*V01CardPopup+Card end.*/

    /*V01Confetti start.*/
    $m("V01Confetti", function () { return {"nested":[V01Confetti.Piece],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Build","t":8,"sn":"Build","rt":$n[0].Void},{"a":2,"n":"Fire","t":8,"sn":"Fire","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"Drag","is":true,"t":4,"rt":$n[0].Single,"sn":"Drag","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"colors","t":4,"rt":System.Array.type(UnityEngine.Color),"sn":"colors"},{"a":1,"n":"next","t":4,"rt":$n[0].Int32,"sn":"next","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"pieces","t":4,"rt":System.Array.type(V01Confetti.Piece),"sn":"pieces"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"piecesPerShot","t":4,"rt":$n[0].Int32,"sn":"piecesPerShot","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*V01Confetti end.*/

    /*V01Confetti+Piece start.*/
    $m("V01Confetti.Piece", function () { return {"td":V01Confetti,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"body","t":4,"rt":$n[1].RectTransform,"sn":"body"},{"a":2,"n":"flip","t":4,"rt":$n[0].Single,"sn":"flip","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"from","t":4,"rt":$n[1].Vector2,"sn":"from"},{"a":2,"n":"image","t":4,"rt":$n[3].Image,"sn":"image"},{"a":2,"n":"life","t":4,"rt":$n[0].Single,"sn":"life","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"reach","t":4,"rt":$n[1].Vector2,"sn":"reach"},{"a":2,"n":"spin","t":4,"rt":$n[0].Single,"sn":"spin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"start","t":4,"rt":$n[0].Single,"sn":"start","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"sway","t":4,"rt":$n[0].Single,"sn":"sway","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*V01Confetti+Piece end.*/

    /*V01Tutorial start.*/
    $m("V01Tutorial", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Collect","is":true,"t":4,"rt":V01Tutorial,"sn":"Collect","box":function ($v) { return Bridge.box($v, V01Tutorial, System.Enum.toStringFn(V01Tutorial));}},{"a":2,"n":"Complete","is":true,"t":4,"rt":V01Tutorial,"sn":"Complete","box":function ($v) { return Bridge.box($v, V01Tutorial, System.Enum.toStringFn(V01Tutorial));}},{"a":2,"n":"Move","is":true,"t":4,"rt":V01Tutorial,"sn":"Move","box":function ($v) { return Bridge.box($v, V01Tutorial, System.Enum.toStringFn(V01Tutorial));}},{"a":2,"n":"RotateCamera","is":true,"t":4,"rt":V01Tutorial,"sn":"RotateCamera","box":function ($v) { return Bridge.box($v, V01Tutorial, System.Enum.toStringFn(V01Tutorial));}},{"a":2,"n":"Skin","is":true,"t":4,"rt":V01Tutorial,"sn":"Skin","box":function ($v) { return Bridge.box($v, V01Tutorial, System.Enum.toStringFn(V01Tutorial));}}]}; }, $n);
    /*V01Tutorial end.*/

    /*V01GameController start.*/
    $m("V01GameController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"ApplySong","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"ApplySong","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"BlockingNormal","t":8,"pi":[{"n":"pos","pt":$n[1].Vector3,"ps":0},{"n":"delta","pt":$n[1].Vector3,"ps":1}],"sn":"BlockingNormal","rt":$n[1].Vector3,"p":[$n[1].Vector3,$n[1].Vector3]},{"a":2,"n":"Caught","t":8,"sn":"Caught","rt":$n[0].Void},{"a":1,"n":"CheckPad","t":8,"sn":"CheckPad","rt":$n[0].Void},{"a":1,"n":"CheckWin","t":8,"sn":"CheckWin","rt":$n[0].Void},{"a":2,"n":"ChooseCard","t":8,"pi":[{"n":"stats","pt":V01CardStats,"ps":0}],"sn":"ChooseCard","rt":$n[0].Void,"p":[V01CardStats]},{"a":2,"n":"Credit","t":8,"pi":[{"n":"add","pt":$n[0].Int64,"ps":0}],"sn":"Credit","rt":$n[0].Void,"p":[$n[0].Int64]},{"a":2,"n":"Earn","t":8,"pi":[{"n":"value","pt":$n[0].Int32,"ps":0}],"sn":"Earn","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"EndDeath","t":8,"sn":"EndDeath","rt":$n[0].Void},{"a":1,"n":"Equip","t":8,"pi":[{"n":"id","pt":$n[0].Int32,"ps":0}],"sn":"Equip","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":1,"n":"Integrate","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"Integrate","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"IntegrateVertical","t":8,"pi":[{"n":"pos","pt":$n[1].Vector3,"ps":0},{"n":"dt","pt":$n[0].Single,"ps":1}],"sn":"IntegrateVertical","rt":$n[1].Vector3,"p":[$n[1].Vector3,$n[0].Single]},{"a":2,"n":"Jump","t":8,"sn":"Jump","rt":$n[0].Void},{"a":1,"n":"KeepOutside","t":8,"pi":[{"n":"from","pt":$n[1].Vector3,"ps":0},{"n":"to","pt":$n[1].Vector3,"ps":1},{"n":"edge","pt":$n[1].Bounds,"ps":2}],"sn":"KeepOutside","rt":$n[1].Vector3,"p":[$n[1].Vector3,$n[1].Vector3,$n[1].Bounds]},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"Move","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"Move","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"MoveHome","t":8,"sn":"MoveHome","rt":$n[0].Void},{"a":2,"n":"MultiplierOf","t":8,"pi":[{"n":"id","pt":$n[0].Int32,"ps":0}],"sn":"MultiplierOf","rt":$n[0].Single,"p":[$n[0].Int32],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":2,"n":"Orbit","t":8,"pi":[{"n":"delta","pt":$n[1].Vector2,"ps":0}],"sn":"Orbit","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":2,"n":"Pay","t":8,"pi":[{"n":"price","pt":$n[0].Int32,"ps":0}],"sn":"Pay","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":2,"n":"Play","t":8,"pi":[{"n":"clip","pt":$n[1].AudioClip,"ps":0}],"sn":"Play","rt":$n[0].Void,"p":[$n[1].AudioClip]},{"a":2,"n":"PlayBurst","is":true,"t":8,"pi":[{"n":"burst","pt":$n[1].ParticleSystem,"ps":0},{"n":"position","pt":$n[1].Vector3,"ps":1}],"sn":"PlayBurst","rt":$n[0].Void,"p":[$n[1].ParticleSystem,$n[1].Vector3]},{"a":1,"n":"PlayBurstAtFeet","t":8,"sn":"PlayBurstAtFeet","rt":$n[0].Void},{"a":2,"n":"PlayEvent","t":8,"pi":[{"n":"clip","pt":$n[1].AudioClip,"ps":0}],"sn":"PlayEvent","rt":$n[0].Void,"p":[$n[1].AudioClip]},{"a":1,"n":"PlayOn","t":8,"pi":[{"n":"source","pt":$n[1].AudioSource,"ps":0},{"n":"clip","pt":$n[1].AudioClip,"ps":1},{"n":"gain","pt":$n[0].Single,"ps":2}],"sn":"PlayOn","rt":$n[0].Void,"p":[$n[1].AudioSource,$n[1].AudioClip,$n[0].Single]},{"a":1,"n":"PoseDeathArms","t":8,"sn":"PoseDeathArms","rt":$n[0].Void},{"a":2,"n":"RecoverFromFall","t":8,"sn":"RecoverFromFall","rt":$n[0].Void},{"a":1,"n":"ReleaseDeathFrame","t":8,"sn":"ReleaseDeathFrame","rt":$n[0].Void},{"a":1,"n":"ResetRespawnZoom","t":8,"sn":"ResetRespawnZoom","rt":$n[0].Void},{"a":2,"n":"Respawn","t":8,"pi":[{"n":"position","pt":$n[1].Vector3,"ps":0}],"sn":"Respawn","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":2,"n":"Retry","t":8,"sn":"Retry","rt":$n[0].Void},{"a":2,"n":"ReturnHome","t":8,"sn":"ReturnHome","rt":$n[0].Void},{"a":2,"n":"RewardFor","t":8,"pi":[{"n":"value","pt":$n[0].Int32,"ps":0}],"sn":"RewardFor","rt":$n[0].Int64,"p":[$n[0].Int32]},{"a":2,"n":"SetMusic","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"SetMusic","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":2,"n":"SetStage","t":8,"pi":[{"n":"active","pt":$n[0].Boolean,"ps":0}],"sn":"SetStage","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"ShowDeath","t":8,"pi":[{"n":"elapsed","pt":$n[0].Single,"ps":0}],"sn":"ShowDeath","rt":$n[0].Void,"p":[$n[0].Single]},{"a":2,"n":"Skin","t":8,"pi":[{"n":"id","pt":$n[0].Int32,"ps":0}],"sn":"Skin","rt":$n[2].SprunkiStoreConfig,"p":[$n[0].Int32]},{"a":2,"n":"SpeedOf","t":8,"pi":[{"n":"id","pt":$n[0].Int32,"ps":0}],"sn":"SpeedOf","rt":$n[0].Single,"p":[$n[0].Int32],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":2,"n":"StartQuest","t":8,"sn":"StartQuest","rt":$n[0].Void},{"a":1,"n":"TickDeath","t":8,"sn":"TickDeath","rt":$n[0].Void},{"a":1,"n":"TickMorph","t":8,"sn":"TickMorph","rt":$n[0].Void},{"a":1,"n":"TickWin","t":8,"sn":"TickWin","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"UpdateCamera","t":8,"sn":"UpdateCamera","rt":$n[0].Void},{"a":1,"n":"UpdateGuide","t":8,"sn":"UpdateGuide","rt":$n[0].Void},{"a":2,"n":"UsePad","t":8,"pi":[{"n":"id","pt":$n[0].Int32,"ps":0}],"sn":"UsePad","rt":$n[0].Void,"p":[$n[0].Int32]},{"a":2,"n":"Area","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_Area","t":8,"rt":$n[0].Int32,"fg":"Area","box":function ($v) { return Bridge.box($v, System.Int32);}},"fn":"Area"},{"a":2,"n":"Bonus","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_Bonus","t":8,"rt":$n[0].Single,"fg":"Bonus","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"Bonus"},{"a":2,"n":"CanCollectCoins","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_CanCollectCoins","t":8,"rt":$n[0].Boolean,"fg":"CanCollectCoins","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"CanCollectCoins"},{"a":2,"n":"Choosing","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Choosing","t":8,"rt":$n[0].Boolean,"fg":"Choosing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_Choosing","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"Choosing"},"fn":"Choosing"},{"a":2,"n":"Dying","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Dying","t":8,"rt":$n[0].Boolean,"fg":"Dying","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_Dying","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"Dying"},"fn":"Dying"},{"a":2,"n":"Goal","t":16,"rt":$n[0].Int64,"g":{"a":2,"n":"get_Goal","t":8,"rt":$n[0].Int64,"fg":"Goal"},"fn":"Goal"},{"a":2,"n":"Locked","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Locked","t":8,"rt":$n[0].Boolean,"fg":"Locked","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"Locked"},{"a":2,"n":"MusicEnabled","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_MusicEnabled","t":8,"rt":$n[0].Boolean,"fg":"MusicEnabled","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"MusicEnabled"},{"a":2,"n":"QuestShown","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_QuestShown","t":8,"rt":$n[0].Boolean,"fg":"QuestShown","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_QuestShown","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"QuestShown"},"fn":"QuestShown"},{"a":2,"n":"TutorialStep","t":16,"rt":V01Tutorial,"g":{"a":2,"n":"get_TutorialStep","t":8,"rt":V01Tutorial,"fg":"TutorialStep","box":function ($v) { return Bridge.box($v, V01Tutorial, System.Enum.toStringFn(V01Tutorial));}},"s":{"a":1,"n":"set_TutorialStep","t":8,"p":[V01Tutorial],"rt":$n[0].Void,"fs":"TutorialStep"},"fn":"TutorialStep"},{"a":2,"n":"WaitingForRetry","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_WaitingForRetry","t":8,"rt":$n[0].Boolean,"fg":"WaitingForRetry","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_WaitingForRetry","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"WaitingForRetry"},"fn":"WaitingForRetry"},{"a":2,"n":"Won","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Won","t":8,"rt":$n[0].Boolean,"fg":"Won","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_Won","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"Won"},"fn":"Won"},{"a":2,"n":"coins","t":16,"rt":$n[0].Int64,"g":{"a":2,"n":"get_coins","t":8,"rt":$n[0].Int64,"fg":"coins"},"s":{"a":1,"n":"set_coins","t":8,"p":[$n[0].Int64],"rt":$n[0].Void,"fs":"coins"},"fn":"coins"},{"a":2,"n":"equipped","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_equipped","t":8,"rt":$n[0].Int32,"fg":"equipped","box":function ($v) { return Bridge.box($v, System.Int32);}},"s":{"a":1,"n":"set_equipped","t":8,"p":[$n[0].Int32],"rt":$n[0].Void,"fs":"equipped"},"fn":"equipped"},{"a":2,"n":"guideTarget","t":16,"rt":$n[1].Transform,"g":{"a":2,"n":"get_guideTarget","t":8,"rt":$n[1].Transform,"fg":"guideTarget"},"s":{"a":1,"n":"set_guideTarget","t":8,"p":[$n[1].Transform],"rt":$n[0].Void,"fs":"guideTarget"},"fn":"guideTarget"},{"a":2,"n":"prestige","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_prestige","t":8,"rt":$n[0].Int32,"fg":"prestige","box":function ($v) { return Bridge.box($v, System.Int32);}},"s":{"a":1,"n":"set_prestige","t":8,"p":[$n[0].Int32],"rt":$n[0].Void,"fs":"prestige"},"fn":"prestige"},{"a":2,"n":"unlocked","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_unlocked","t":8,"rt":$n[0].Int32,"fg":"unlocked","box":function ($v) { return Bridge.box($v, System.Int32);}},"s":{"a":1,"n":"set_unlocked","t":8,"p":[$n[0].Int32],"rt":$n[0].Void,"fs":"unlocked"},"fn":"unlocked"},{"a":1,"n":"GroundMask","is":true,"t":4,"rt":$n[0].Int32,"sn":"GroundMask","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"MorphIn","is":true,"t":4,"rt":$n[0].Single,"sn":"MorphIn","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"MorphOut","is":true,"t":4,"rt":$n[0].Single,"sn":"MorphOut","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"OrenPad","is":true,"t":4,"rt":$n[0].Int32,"sn":"OrenPad","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"Radius","is":true,"t":4,"rt":$n[0].Single,"sn":"Radius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"SolidMask","is":true,"t":4,"rt":$n[0].Int32,"sn":"SolidMask","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"TutorialOrbitDegrees","is":true,"t":4,"rt":$n[0].Single,"sn":"TutorialOrbitDegrees","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"WinDelay","is":true,"t":4,"rt":$n[0].Single,"sn":"WinDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"animator","t":4,"rt":$n[1].Animator,"sn":"animator"},{"a":1,"n":"atMic","t":4,"rt":$n[0].Boolean,"sn":"atMic","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"cameraLength","t":4,"rt":$n[0].Single,"sn":"cameraLength","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"cameraRig","t":4,"rt":$n[1].Transform,"sn":"cameraRig"},{"a":1,"n":"card","t":4,"rt":V01CardStats,"sn":"card"},{"a":1,"n":"cardChosen","t":4,"rt":$n[0].Boolean,"sn":"cardChosen","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"caughtAirborne","t":4,"rt":$n[0].Boolean,"sn":"caughtAirborne","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"checkpointSmoke","t":4,"rt":$n[1].ParticleSystem,"sn":"checkpointSmoke"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"costs","t":4,"rt":$n[0].Array.type(System.Int32),"sn":"costs"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"death","t":4,"rt":$n[1].AudioClip,"sn":"death"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"deathDisplayCamera","t":4,"rt":$n[1].Camera,"sn":"deathDisplayCamera"},{"a":1,"n":"deathDrop","t":4,"rt":$n[0].Single,"sn":"deathDrop","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"deathFrame","t":4,"rt":$n[1].RenderTexture,"sn":"deathFrame"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"deathPoints","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"deathPoints"},{"a":1,"n":"deathStart","t":4,"rt":$n[0].Single,"sn":"deathStart","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"deathView","t":4,"rt":$n[3].RawImage,"sn":"deathView"},{"a":1,"n":"distance","t":4,"rt":$n[0].Single,"sn":"distance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"downloadPad","t":4,"rt":$n[1].BoxCollider,"sn":"downloadPad"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"dust","t":4,"rt":$n[1].ParticleSystem,"sn":"dust"},{"a":1,"n":"east","t":4,"rt":$n[0].Single,"sn":"east","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"eastWall","t":4,"rt":$n[1].BoxCollider,"sn":"eastWall"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"eventSource","t":4,"rt":$n[1].AudioSource,"sn":"eventSource"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"fail","t":4,"rt":$n[1].AudioClip,"sn":"fail"},{"a":1,"n":"fallDelay","t":4,"rt":$n[0].Single,"sn":"fallDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"follow","t":4,"rt":$n[1].Transform,"sn":"follow"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"gates","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"gates"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"groundHeight","t":4,"rt":$n[0].Single,"sn":"groundHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"groundTime","t":4,"rt":$n[0].Single,"sn":"groundTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"grounded","t":4,"rt":$n[0].Boolean,"sn":"grounded","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"guide","t":4,"rt":$n[1].LineRenderer,"sn":"guide"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"home","t":4,"rt":$n[1].AudioClip,"sn":"home"},{"a":1,"n":"homeDistance","t":4,"rt":$n[0].Single,"sn":"homeDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"homePitch","t":4,"rt":$n[0].Single,"sn":"homePitch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"homePlayerRotation","t":4,"rt":$n[1].Quaternion,"sn":"homePlayerRotation"},{"a":1,"n":"homeYaw","t":4,"rt":$n[0].Single,"sn":"homeYaw","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"hud","t":4,"rt":V01HuntHUD,"sn":"hud"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"human","t":4,"rt":$n[1].Transform,"sn":"human"},{"a":1,"n":"insideDownloadPad","t":4,"rt":$n[0].Boolean,"sn":"insideDownloadPad","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"jump","t":4,"rt":$n[1].AudioClip,"sn":"jump"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"jumpSource","t":4,"rt":$n[1].AudioSource,"sn":"jumpSource"},{"a":1,"n":"jumpTime","t":4,"rt":$n[0].Single,"sn":"jumpTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"lastPad","t":4,"rt":$n[0].Int32,"sn":"lastPad","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"leftArm","t":4,"rt":$n[1].Transform,"sn":"leftArm"},{"a":1,"n":"leftElbowRest","t":4,"rt":$n[1].Quaternion,"sn":"leftElbowRest"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"leftForearm","t":4,"rt":$n[1].Transform,"sn":"leftForearm"},{"a":1,"n":"leftRest","t":4,"rt":$n[1].Quaternion,"sn":"leftRest"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"luna","t":4,"rt":V01LunaController,"sn":"luna"},{"a":1,"n":"manualSong","t":4,"rt":$n[0].Boolean,"sn":"manualSong","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"model","t":4,"rt":$n[1].GameObject,"sn":"model"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"morph","t":4,"rt":$n[1].AudioClip,"sn":"morph"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"morphDust","t":4,"rt":$n[1].ParticleSystem,"sn":"morphDust"},{"a":1,"n":"morphRotation","t":4,"rt":$n[1].Quaternion,"sn":"morphRotation"},{"a":1,"n":"morphScale","t":4,"rt":$n[1].Vector3,"sn":"morphScale"},{"a":1,"n":"morphStart","t":4,"rt":$n[0].Single,"sn":"morphStart","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"morphSwapped","t":4,"rt":$n[0].Boolean,"sn":"morphSwapped","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"muteOthers","t":4,"rt":$n[0].Boolean,"sn":"muteOthers","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"muted","t":4,"rt":$n[0].Boolean,"sn":"muted","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"nickname","t":4,"rt":$n[1].GameObject,"sn":"nickname"},{"a":1,"n":"north","t":4,"rt":$n[0].Single,"sn":"north","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"northWall","t":4,"rt":$n[1].BoxCollider,"sn":"northWall"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"open","t":4,"rt":$n[1].AudioClip,"sn":"open"},{"a":2,"n":"owned","t":4,"rt":$n[0].Array.type(System.Boolean),"sn":"owned"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"pads","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"pads"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"parkourDownloadPad","t":4,"rt":$n[1].BoxCollider,"sn":"parkourDownloadPad"},{"a":1,"n":"parkourEdge","t":4,"rt":$n[1].Bounds,"sn":"parkourEdge"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"pickup","t":4,"rt":$n[1].AudioClip,"sn":"pickup"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pickupSource","t":4,"rt":$n[1].AudioSource,"sn":"pickupSource"},{"a":1,"n":"pitch","t":4,"rt":$n[0].Single,"sn":"pitch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"player","t":4,"rt":$n[1].Transform,"sn":"player"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"playerName","t":4,"rt":$n[4].TMP_Text,"sn":"playerName"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"poof","t":4,"rt":$n[1].ParticleSystem,"sn":"poof"},{"a":1,"n":"posingArms","t":4,"rt":$n[0].Boolean,"sn":"posingArms","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"questOpen","t":4,"rt":$n[0].Boolean,"sn":"questOpen","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"rebirth","t":4,"rt":$n[1].AudioClip,"sn":"rebirth"},{"a":1,"n":"respawnZoomStart","t":4,"rt":$n[0].Single,"sn":"respawnZoomStart","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rightArm","t":4,"rt":$n[1].Transform,"sn":"rightArm"},{"a":1,"n":"rightElbowRest","t":4,"rt":$n[1].Quaternion,"sn":"rightElbowRest"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rightForearm","t":4,"rt":$n[1].Transform,"sn":"rightForearm"},{"a":1,"n":"rightRest","t":4,"rt":$n[1].Quaternion,"sn":"rightRest"},{"a":1,"n":"safePosition","t":4,"rt":$n[1].Vector3,"sn":"safePosition"},{"a":1,"n":"safety","t":4,"rt":$n[0].Single,"sn":"safety","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"shopEdge","t":4,"rt":$n[1].Bounds,"sn":"shopEdge"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"shopWall","t":4,"rt":$n[1].BoxCollider,"sn":"shopWall"},{"a":2,"n":"singing","t":4,"rt":$n[0].Boolean,"sn":"singing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"song","t":4,"rt":$n[1].ParticleSystem,"sn":"song"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"sound","t":4,"rt":$n[1].AudioSource,"sn":"sound"},{"a":1,"n":"standingPosition","t":4,"rt":$n[1].Vector3,"sn":"standingPosition"},{"a":1,"n":"start","t":4,"rt":$n[1].Vector3,"sn":"start"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"steps","t":4,"rt":$n[1].AudioSource,"sn":"steps"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"stick","t":4,"rt":V01GameplayPointer,"sn":"stick"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"store","t":4,"rt":$n[2].SprunkiStoreConfigs,"sn":"store"},{"a":1,"n":"tutorialOrbit","t":4,"rt":$n[1].Vector2,"sn":"tutorialOrbit"},{"a":1,"n":"upright","t":4,"rt":$n[1].Quaternion,"sn":"upright"},{"a":1,"n":"velocity","t":4,"rt":$n[1].Vector3,"sn":"velocity"},{"a":1,"n":"vertical","t":4,"rt":$n[0].Single,"sn":"vertical","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"voice","t":4,"rt":V01HuntVoice,"sn":"voice"},{"a":1,"n":"west","t":4,"rt":$n[0].Single,"sn":"west","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"westWall","t":4,"rt":$n[1].BoxCollider,"sn":"westWall"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"win","t":4,"rt":$n[1].AudioClip,"sn":"win"},{"a":1,"n":"winAt","t":4,"rt":$n[0].Single,"sn":"winAt","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"world","t":4,"rt":V01HuntWorld,"sn":"world"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"worldCamera","t":4,"rt":$n[1].Camera,"sn":"worldCamera"},{"a":1,"n":"yaw","t":4,"rt":$n[0].Single,"sn":"yaw","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"zoneEdge","t":4,"rt":$n[1].Bounds,"sn":"zoneEdge"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"zoneWall","t":4,"rt":$n[1].BoxCollider,"sn":"zoneWall"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"zones","t":4,"rt":$n[0].Array.type(System.String),"sn":"zones"},{"a":1,"backing":true,"n":"<Choosing>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"Choosing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"backing":true,"n":"<Dying>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"Dying","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"backing":true,"n":"<QuestShown>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"QuestShown","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"backing":true,"n":"<TutorialStep>k__BackingField","t":4,"rt":V01Tutorial,"sn":"TutorialStep","box":function ($v) { return Bridge.box($v, V01Tutorial, System.Enum.toStringFn(V01Tutorial));}},{"a":1,"backing":true,"n":"<WaitingForRetry>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"WaitingForRetry","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"backing":true,"n":"<Won>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"Won","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"backing":true,"n":"<coins>k__BackingField","t":4,"rt":$n[0].Int64,"sn":"coins"},{"a":1,"backing":true,"n":"<equipped>k__BackingField","t":4,"rt":$n[0].Int32,"sn":"equipped","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"backing":true,"n":"<guideTarget>k__BackingField","t":4,"rt":$n[1].Transform,"sn":"guideTarget"},{"a":1,"backing":true,"n":"<prestige>k__BackingField","t":4,"rt":$n[0].Int32,"sn":"prestige","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"backing":true,"n":"<unlocked>k__BackingField","t":4,"rt":$n[0].Int32,"sn":"unlocked","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*V01GameController end.*/

    /*V01GameplayPointer start.*/
    $m("V01GameplayPointer", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":2,"n":"OnDrag","t":8,"pi":[{"n":"e","pt":$n[5].PointerEventData,"ps":0}],"sn":"OnDrag","rt":$n[0].Void,"p":[$n[5].PointerEventData]},{"a":2,"n":"OnPointerDown","t":8,"pi":[{"n":"e","pt":$n[5].PointerEventData,"ps":0}],"sn":"OnPointerDown","rt":$n[0].Void,"p":[$n[5].PointerEventData]},{"a":2,"n":"OnPointerUp","t":8,"pi":[{"n":"e","pt":$n[5].PointerEventData,"ps":0}],"sn":"OnPointerUp","rt":$n[0].Void,"p":[$n[5].PointerEventData]},{"a":1,"n":"Release","t":8,"sn":"Release","rt":$n[0].Void},{"a":1,"n":"UpdateStick","t":8,"pi":[{"n":"e","pt":$n[5].PointerEventData,"ps":0}],"sn":"UpdateStick","rt":$n[0].Void,"p":[$n[5].PointerEventData]},{"a":2,"n":"HasMoved","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_HasMoved","t":8,"rt":$n[0].Boolean,"fg":"HasMoved","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":1,"n":"set_HasMoved","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"HasMoved"},"fn":"HasMoved"},{"a":2,"n":"Move","t":16,"rt":$n[1].Vector2,"g":{"a":2,"n":"get_Move","t":8,"rt":$n[1].Vector2,"fg":"Move"},"s":{"a":1,"n":"set_Move","t":8,"p":[$n[1].Vector2],"rt":$n[0].Void,"fs":"Move"},"fn":"Move"},{"a":1,"n":"finger","t":4,"rt":$n[0].Int32,"sn":"finger","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"game","t":4,"rt":V01GameController,"sn":"game"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"jump","t":4,"rt":$n[0].Boolean,"sn":"jump","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"pad","t":4,"rt":$n[1].RectTransform,"sn":"pad"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"thumb","t":4,"rt":$n[1].RectTransform,"sn":"thumb"},{"a":1,"backing":true,"n":"<HasMoved>k__BackingField","t":4,"rt":$n[0].Boolean,"sn":"HasMoved","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"backing":true,"n":"<Move>k__BackingField","t":4,"rt":$n[1].Vector2,"sn":"Move"}]}; }, $n);
    /*V01GameplayPointer end.*/

    /*V01HuntHUD start.*/
    $m("V01HuntHUD", function () { return {"nested":[V01HuntHUD.CrystalPopup],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Amount","is":true,"t":8,"pi":[{"n":"n","pt":$n[0].Int64,"ps":0}],"sn":"Amount","rt":$n[0].String,"p":[$n[0].Int64]},{"a":1,"n":"Animate","t":8,"pi":[{"n":"label","pt":$n[4].TMP_Text,"ps":0},{"n":"end","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"Animate","rt":$n[0].Void,"p":[$n[4].TMP_Text,$n[0].Single,$n[0].Single]},{"a":2,"n":"Bind","t":8,"pi":[{"n":"owner","pt":V01GameController,"ps":0}],"sn":"Bind","rt":$n[0].Void,"p":[V01GameController]},{"a":2,"n":"ClearShortage","t":8,"sn":"ClearShortage","rt":$n[0].Void},{"a":2,"n":"Clock","is":true,"t":8,"pi":[{"n":"time","pt":$n[0].Single,"ps":0}],"sn":"Clock","rt":$n[0].String,"p":[$n[0].Single]},{"a":1,"n":"ClosePanel","t":8,"pi":[{"n":"panel","pt":$n[1].GameObject,"ps":0}],"sn":"ClosePanel","rt":$n[0].Void,"p":[$n[1].GameObject]},{"a":2,"n":"CountDown","t":8,"pi":[{"n":"from","pt":$n[0].Int64,"ps":0}],"sn":"CountDown","rt":$n[0].Void,"p":[$n[0].Int64]},{"a":1,"n":"DrawPickup","t":8,"pi":[{"n":"item","pt":V01HuntHUD.CrystalPopup,"ps":0},{"n":"age","pt":$n[0].Single,"ps":1}],"sn":"DrawPickup","rt":$n[0].Void,"p":[V01HuntHUD.CrystalPopup,$n[0].Single]},{"a":2,"n":"Gain","t":8,"pi":[{"n":"n","pt":$n[0].Int64,"ps":0}],"sn":"Gain","rt":$n[0].Void,"p":[$n[0].Int64]},{"a":2,"n":"HideLoss","t":8,"sn":"HideLoss","rt":$n[0].Void},{"a":2,"n":"HideMusicHint","t":8,"sn":"HideMusicHint","rt":$n[0].Void},{"a":2,"n":"HideQuest","t":8,"sn":"HideQuest","rt":$n[0].Void},{"a":2,"n":"Notice","t":8,"pi":[{"n":"text","pt":$n[0].String,"ps":0}],"sn":"Notice","rt":$n[0].Void,"p":[$n[0].String]},{"a":2,"n":"OnMorph","t":8,"sn":"OnMorph","rt":$n[0].Void},{"a":1,"n":"OpenDownload","t":8,"sn":"OpenDownload","rt":$n[0].Void},{"a":2,"n":"Refresh","t":8,"sn":"Refresh","rt":$n[0].Void},{"a":2,"n":"Reward","t":8,"pi":[{"n":"text","pt":$n[0].String,"ps":0}],"sn":"Reward","rt":$n[0].Void,"p":[$n[0].String]},{"a":1,"n":"Show","t":8,"pi":[{"n":"label","pt":$n[4].TMP_Text,"ps":0},{"n":"text","pt":$n[0].String,"ps":1}],"sn":"Show","rt":$n[0].Void,"p":[$n[4].TMP_Text,$n[0].String]},{"a":2,"n":"ShowCards","t":8,"sn":"ShowCards","rt":$n[0].Void},{"a":2,"n":"ShowLocked","t":8,"sn":"ShowLocked","rt":$n[0].Void},{"a":2,"n":"ShowLoss","t":8,"sn":"ShowLoss","rt":$n[0].Void},{"a":2,"n":"ShowMusicHint","t":8,"sn":"ShowMusicHint","rt":$n[0].Void},{"a":1,"n":"ShowPanel","t":8,"pi":[{"n":"panel","pt":$n[1].GameObject,"ps":0}],"sn":"ShowPanel","rt":$n[0].Void,"p":[$n[1].GameObject]},{"a":2,"n":"ShowQuest","t":8,"sn":"ShowQuest","rt":$n[0].Void},{"a":1,"n":"ShowSideButtons","t":8,"pi":[{"n":"visible","pt":$n[0].Boolean,"ps":0}],"sn":"ShowSideButtons","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":2,"n":"ShowSong","t":8,"pi":[{"n":"on","pt":$n[0].Boolean,"ps":0}],"sn":"ShowSong","rt":$n[0].Void,"p":[$n[0].Boolean]},{"a":1,"n":"ShowWallet","t":8,"pi":[{"n":"value","pt":$n[0].Int64,"ps":0}],"sn":"ShowWallet","rt":$n[0].Void,"p":[$n[0].Int64]},{"a":2,"n":"ShowWin","t":8,"sn":"ShowWin","rt":$n[0].Void},{"a":1,"n":"Toggle","t":8,"pi":[{"n":"i","pt":$n[0].Int32,"ps":0},{"n":"flag","pt":$n[0].Boolean,"ps":1}],"sn":"Toggle","rt":$n[0].Void,"p":[$n[0].Int32,$n[0].Boolean]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"UpdateHints","t":8,"sn":"UpdateHints","rt":$n[0].Void},{"a":1,"n":"UpdatePickups","t":8,"sn":"UpdatePickups","rt":$n[0].Void},{"a":1,"n":"UpdateWallet","t":8,"sn":"UpdateWallet","rt":$n[0].Void},{"a":1,"n":"CountTime","is":true,"t":4,"rt":$n[0].Single,"sn":"CountTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"PickupFade","is":true,"t":4,"rt":$n[0].Single,"sn":"PickupFade","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"PickupHold","is":true,"t":4,"rt":$n[0].Single,"sn":"PickupHold","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"canvasRect","t":4,"rt":$n[1].RectTransform,"sn":"canvasRect"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"cardPopup","t":4,"rt":V01CardPopup,"sn":"cardPopup"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"closeFrames","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"closeFrames"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"closeSound","t":4,"rt":$n[1].AudioClip,"sn":"closeSound"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"closeSpin","t":4,"rt":$n[3].Button,"sn":"closeSpin"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"confetti","t":4,"rt":V01Confetti,"sn":"confetti"},{"a":1,"n":"countFrom","t":4,"rt":$n[0].Int64,"sn":"countFrom"},{"a":1,"n":"countStart","t":4,"rt":$n[0].Single,"sn":"countStart","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"crystalRange","t":4,"rt":$n[0].Single,"sn":"crystalRange","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"game","t":4,"rt":V01GameController,"sn":"game"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"gray","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"gray"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"hand","t":4,"rt":$n[1].RectTransform,"sn":"hand"},{"a":1,"n":"hintBase","t":4,"rt":$n[1].Vector2,"sn":"hintBase"},{"a":1,"n":"hintSeen","t":4,"rt":$n[0].Boolean,"sn":"hintSeen","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"hintStart","t":4,"rt":$n[0].Single,"sn":"hintStart","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"hints","t":4,"rt":$n[0].Array.type(System.String),"sn":"hints"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"home","t":4,"rt":$n[3].Button,"sn":"home"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"icons","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"icons"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"instruction","t":4,"rt":$n[4].TMP_Text,"sn":"instruction"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"joystick","t":4,"rt":$n[1].RectTransform,"sn":"joystick"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"layout","t":4,"rt":V01LayoutController,"sn":"layout"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"lossPanel","t":4,"rt":$n[1].GameObject,"sn":"lossPanel"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"message","t":4,"rt":$n[4].TMP_Text,"sn":"message"},{"a":1,"n":"multipliers","t":4,"rt":System.Array.type(TMPro.TMP_Text),"sn":"multipliers"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"music","t":4,"rt":$n[3].Button,"sn":"music"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"musicHint","t":4,"rt":$n[1].RectTransform,"sn":"musicHint"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"mute","t":4,"rt":$n[3].Button,"sn":"mute"},{"a":1,"n":"nextPickup","t":4,"rt":$n[0].Int32,"sn":"nextPickup","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"offIcons","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"offIcons"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"onIcons","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"onIcons"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"openFrames","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"openFrames"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"others","t":4,"rt":$n[3].Button,"sn":"others"},{"a":1,"n":"pendingRewards","t":4,"rt":$n[6].Queue$1(System.String),"sn":"pendingRewards","ro":true},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"pickups","t":4,"rt":System.Array.type(V01HuntHUD.CrystalPopup),"sn":"pickups"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"popupSound","t":4,"rt":$n[1].AudioClip,"sn":"popupSound"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"pressFrames","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"pressFrames"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"prices","t":4,"rt":System.Array.type(TMPro.TMP_Text),"sn":"prices"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"progress","t":4,"rt":$n[3].Image,"sn":"progress"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"quest","t":4,"rt":V01QuestIntro,"sn":"quest"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"red","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"red"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"reset","t":4,"rt":$n[3].Button,"sn":"reset"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"reward","t":4,"rt":$n[4].TMP_Text,"sn":"reward"},{"a":1,"n":"rewardUntil","t":4,"rt":$n[0].Single,"sn":"rewardUntil","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"shortage","t":4,"rt":$n[4].TMP_Text,"sn":"shortage"},{"a":1,"n":"shortageEnd","t":4,"rt":$n[0].Single,"sn":"shortageEnd","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"speeds","t":4,"rt":System.Array.type(TMPro.TMP_Text),"sn":"speeds"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"spin","t":4,"rt":$n[3].Button,"sn":"spin"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"spinReady","t":4,"rt":$n[1].GameObject,"sn":"spinReady"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"spinTime","t":4,"rt":$n[4].TMP_Text,"sn":"spinTime"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"spinnerIcon","t":4,"rt":$n[1].RectTransform,"sn":"spinnerIcon"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"tutorialCaption","t":4,"rt":$n[1].RectTransform,"sn":"tutorialCaption"},{"a":1,"n":"until","t":4,"rt":$n[0].Single,"sn":"until","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"view","t":4,"rt":$n[1].Camera,"sn":"view"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"wallOffer","t":4,"rt":$n[1].RectTransform,"sn":"wallOffer"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"wallet","t":4,"rt":$n[4].TMP_Text,"sn":"wallet"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"wheelWindow","t":4,"rt":$n[1].GameObject,"sn":"wheelWindow"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"winPanel","t":4,"rt":$n[1].GameObject,"sn":"winPanel"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"yellow","t":4,"rt":System.Array.type(UnityEngine.GameObject),"sn":"yellow"}]}; }, $n);
    /*V01HuntHUD end.*/

    /*V01HuntHUD+CrystalPopup start.*/
    $m("V01HuntHUD.CrystalPopup", function () { return {"td":V01HuntHUD,"att":1056770,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"end","t":4,"rt":$n[0].Single,"sn":"end","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"icon","t":4,"rt":$n[3].Image,"sn":"icon"},{"a":2,"n":"label","t":4,"rt":$n[4].TMP_Text,"sn":"label"},{"a":2,"n":"origin","t":4,"rt":$n[1].Vector2,"sn":"origin"}]}; }, $n);
    /*V01HuntHUD+CrystalPopup end.*/

    /*V01HuntUIEffect start.*/
    $m("V01HuntUIEffect", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Begin","t":8,"pi":[{"n":"samples","pt":System.Array.type(UnityEngine.Vector2),"ps":0}],"sn":"Begin","rt":$n[0].Void,"p":[System.Array.type(UnityEngine.Vector2)]},{"a":2,"n":"Close","t":8,"sn":"Close","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":2,"n":"OnPointerDown","t":8,"pi":[{"n":"data","pt":$n[5].PointerEventData,"ps":0}],"sn":"OnPointerDown","rt":$n[0].Void,"p":[$n[5].PointerEventData]},{"a":2,"n":"Open","t":8,"sn":"Open","rt":$n[0].Void},{"a":2,"n":"ShowBackdrop","t":8,"pi":[{"n":"visible","pt":$n[0].Boolean,"ps":0}],"sn":"ShowBackdrop","rt":$n[0].Void,"p":[$n[0].Boolean]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"baseScale","t":4,"rt":$n[1].Vector3,"sn":"baseScale"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"button","t":4,"rt":$n[3].Button,"sn":"button"},{"a":1,"n":"closing","t":4,"rt":$n[0].Boolean,"sn":"closing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"frames","t":4,"rt":System.Array.type(UnityEngine.Vector2),"sn":"frames"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"hud","t":4,"rt":V01HuntHUD,"sn":"hud"},{"a":1,"n":"started","t":4,"rt":$n[0].Single,"sn":"started","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*V01HuntUIEffect end.*/

    /*V01HuntVoice start.*/
    $m("V01HuntVoice", function () { return {"att":1048833,"a":2,"m":[{"a":2,"n":".ctor","t":1,"p":[System.Array.type(UnityEngine.AudioSource)],"pi":[{"n":"audio","pt":System.Array.type(UnityEngine.AudioSource),"ps":0}],"sn":"ctor"},{"a":2,"n":"Tick","t":8,"pi":[{"n":"active","pt":$n[0].Boolean,"ps":0},{"n":"muted","pt":$n[0].Boolean,"ps":1}],"sn":"Tick","rt":$n[0].Void,"p":[$n[0].Boolean,$n[0].Boolean]},{"a":2,"n":"TickAtDistance","t":8,"pi":[{"n":"active","pt":$n[0].Boolean,"ps":0},{"n":"muted","pt":$n[0].Boolean,"ps":1},{"n":"listener","pt":$n[1].Vector3,"ps":2},{"n":"emitter","pt":$n[1].Vector3,"ps":3},{"n":"near","pt":$n[0].Single,"ps":4},{"n":"far","pt":$n[0].Single,"ps":5},{"n":"peak","pt":$n[0].Single,"ps":6}],"sn":"TickAtDistance","rt":$n[0].Void,"p":[$n[0].Boolean,$n[0].Boolean,$n[1].Vector3,$n[1].Vector3,$n[0].Single,$n[0].Single,$n[0].Single]},{"a":1,"n":"TickVoice","t":8,"pi":[{"n":"active","pt":$n[0].Boolean,"ps":0},{"n":"muted","pt":$n[0].Boolean,"ps":1},{"n":"gain","pt":$n[0].Single,"ps":2}],"sn":"TickVoice","rt":$n[0].Void,"p":[$n[0].Boolean,$n[0].Boolean,$n[0].Single]},{"a":2,"n":"HasClip","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_HasClip","t":8,"rt":$n[0].Boolean,"fg":"HasClip","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"HasClip"},{"a":1,"n":"current","t":4,"rt":$n[1].AudioSource,"sn":"current"},{"a":1,"n":"lastBeat","t":4,"rt":$n[0].Int32,"sn":"lastBeat","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"sources","t":4,"rt":System.Array.type(UnityEngine.AudioSource),"sn":"sources","ro":true},{"a":1,"n":"tick","t":4,"rt":$n[2].MusicTick,"sn":"tick","ro":true,"box":function ($v) { return Bridge.box($v, MCGH.Imported.MusicTick, System.Enum.toStringFn(MCGH.Imported.MusicTick));}}]}; }, $n);
    /*V01HuntVoice end.*/

    /*V01HuntWorld start.*/
    $m("V01HuntWorld", function () { return {"nested":[V01HuntWorld.Zone,V01HuntWorld.Bot],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Begin","t":8,"pi":[{"n":"owner","pt":V01GameController,"ps":0}],"sn":"Begin","rt":$n[0].Void,"p":[V01GameController]},{"a":1,"n":"Chase","t":8,"pi":[{"n":"t","pt":$n[1].Transform,"ps":0},{"n":"point","pt":$n[1].Vector3,"ps":1},{"n":"speedValue","pt":$n[0].Single,"ps":2},{"n":"turnSpeed","dv":9.0,"o":true,"pt":$n[0].Single,"ps":3}],"sn":"Chase","rt":$n[0].Void,"p":[$n[1].Transform,$n[1].Vector3,$n[0].Single,$n[0].Single]},{"a":1,"n":"Collect","t":8,"pi":[{"n":"z","pt":V01HuntWorld.Zone,"ps":0},{"n":"j","pt":$n[0].Int32,"ps":1}],"sn":"Collect","rt":$n[0].Void,"p":[V01HuntWorld.Zone,$n[0].Int32]},{"a":1,"n":"Course","t":8,"pi":[{"n":"p","pt":$n[1].Vector3,"ps":0}],"sn":"Course","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":2,"n":"FaceSigns","t":8,"sn":"FaceSigns","rt":$n[0].Void},{"a":1,"n":"Patrol","t":8,"pi":[{"n":"b","pt":V01HuntWorld.Bot,"ps":0},{"n":"index","pt":$n[0].Int32,"ps":1}],"sn":"Patrol","rt":$n[0].Void,"p":[V01HuntWorld.Bot,$n[0].Int32]},{"a":2,"n":"Tick","t":8,"sn":"Tick","rt":$n[0].Void},{"a":2,"n":"TouchGround","t":8,"pi":[{"n":"c","pt":$n[1].Collider,"ps":0}],"sn":"TouchGround","rt":$n[0].Void,"p":[$n[1].Collider]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"bonus","t":4,"rt":$n[1].BoxCollider,"sn":"bonus"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"bots","t":4,"rt":System.Array.type(V01HuntWorld.Bot),"sn":"bots"},{"a":1,"n":"burn","t":4,"rt":$n[0].Boolean,"sn":"burn","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"checkpoint","t":4,"rt":$n[1].Transform,"sn":"checkpoint"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"course","t":4,"rt":$n[1].BoxCollider,"sn":"course"},{"a":1,"n":"enemyVoices","t":4,"rt":System.Array.type(V01HuntVoice),"sn":"enemyVoices"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"finish","t":4,"rt":$n[1].BoxCollider,"sn":"finish"},{"a":1,"n":"game","t":4,"rt":V01GameController,"sn":"game"},{"a":2,"n":"inParkour","t":4,"rt":$n[0].Boolean,"sn":"inParkour","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"lava","t":4,"rt":System.Array.type(UnityEngine.BoxCollider),"sn":"lava"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"monsterMusic","t":4,"rt":System.Array.type(UnityEngine.AudioSource),"sn":"monsterMusic"},{"a":1,"n":"reserved","t":4,"rt":$n[0].Array.type(System.Boolean),"sn":"reserved"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"signs","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"signs"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"speed","t":4,"rt":$n[1].BoxCollider,"sn":"speed"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"stage","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"stage"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"wall","t":4,"rt":$n[1].Transform,"sn":"wall"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"warning","t":4,"rt":$n[1].AudioSource,"sn":"warning"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"zones","t":4,"rt":System.Array.type(V01HuntWorld.Zone),"sn":"zones"}]}; }, $n);
    /*V01HuntWorld end.*/

    /*V01HuntWorld+Zone start.*/
    $m("V01HuntWorld.Zone", function () { return {"td":V01HuntWorld,"att":1056770,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"anim","t":4,"rt":$n[1].Animator,"sn":"anim"},{"a":2,"n":"cameraRadius","t":4,"rt":$n[0].Single,"sn":"cameraRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"contactRadius","t":4,"rt":$n[0].Single,"sn":"contactRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"crystals","t":4,"rt":System.Array.type(UnityEngine.Transform),"sn":"crystals"},{"a":2,"n":"home","t":4,"rt":$n[1].Vector3,"sn":"home"},{"a":2,"n":"monster","t":4,"rt":$n[1].Transform,"sn":"monster"},{"a":2,"n":"ready","t":4,"rt":$n[0].Array.type(System.Single),"sn":"ready"},{"a":2,"n":"value","t":4,"rt":$n[0].Int32,"sn":"value","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*V01HuntWorld+Zone end.*/

    /*V01HuntWorld+Bot start.*/
    $m("V01HuntWorld.Bot", function () { return {"td":V01HuntWorld,"att":1056770,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"animator","t":4,"rt":$n[1].Animator,"sn":"animator"},{"a":2,"n":"body","t":4,"rt":$n[1].Transform,"sn":"body"},{"a":2,"n":"deathBurst","t":4,"rt":$n[1].ParticleSystem,"sn":"deathBurst"},{"a":2,"n":"goal","t":4,"rt":$n[0].Int32,"sn":"goal","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"movement","t":4,"rt":$n[1].ParticleSystem,"sn":"movement"},{"a":2,"n":"nextPerformance","t":4,"rt":$n[0].Single,"sn":"nextPerformance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"notes","t":4,"rt":$n[1].ParticleSystem,"sn":"notes"},{"a":2,"n":"safety","t":4,"rt":$n[0].Single,"sn":"safety","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"searchAt","t":4,"rt":$n[0].Single,"sn":"searchAt","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"slot","t":4,"rt":$n[0].Int32,"sn":"slot","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"songEnd","t":4,"rt":$n[0].Single,"sn":"songEnd","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"start","t":4,"rt":$n[1].Vector3,"sn":"start"},{"a":2,"n":"timeout","t":4,"rt":$n[0].Single,"sn":"timeout","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"voice","t":4,"rt":V01HuntVoice,"sn":"voice"},{"a":2,"n":"voices","t":4,"rt":System.Array.type(UnityEngine.AudioSource),"sn":"voices"},{"a":2,"n":"zone","t":4,"rt":$n[0].Int32,"sn":"zone","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*V01HuntWorld+Bot end.*/

    /*V01LayoutController start.*/
    $m("V01LayoutController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"GetPopupScale","t":8,"pi":[{"n":"panel","pt":$n[1].RectTransform,"ps":0}],"sn":"GetPopupScale","rt":$n[0].Single,"p":[$n[1].RectTransform],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"cardPopup","t":4,"rt":V01CardPopup,"sn":"cardPopup"},{"a":1,"n":"height","t":4,"rt":$n[0].Int32,"sn":"height","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"popups","t":4,"rt":System.Array.type(UnityEngine.RectTransform),"sn":"popups"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"scaler","t":4,"rt":$n[3].CanvasScaler,"sn":"scaler"},{"a":1,"n":"width","t":4,"rt":$n[0].Int32,"sn":"width","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*V01LayoutController end.*/

    /*V01LunaController start.*/
    $m("V01LunaController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"CardStats","t":8,"pi":[{"n":"card","pt":$n[0].Int32,"ps":0}],"sn":"CardStats","rt":V01CardStats,"p":[$n[0].Int32]},{"a":2,"n":"CoinCollected","t":8,"sn":"CoinCollected","rt":$n[0].Void},{"a":2,"n":"EndGame","t":8,"sn":"EndGame","rt":$n[0].Void},{"a":2,"n":"EnterDownloadPad","t":8,"sn":"EnterDownloadPad","rt":$n[0].Void},{"a":1,"n":"Install","t":8,"sn":"Install","rt":$n[0].Void},{"a":1,"n":"OnRetry","t":8,"sn":"OnRetry","rt":$n[0].Void},{"a":1,"n":"Stats","t":8,"pi":[{"n":"sprunki","pt":V01Sprunki,"ps":0},{"n":"coin","pt":$n[0].Single,"ps":1},{"n":"speed","pt":$n[0].Single,"ps":2},{"n":"price","pt":$n[0].Int32,"ps":3}],"sn":"Stats","rt":V01CardStats,"p":[V01Sprunki,$n[0].Single,$n[0].Single,$n[0].Int32]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"CTA","t":4,"rt":System.Array.type(UnityEngine.UI.Button),"sn":"CTA"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 1 Coin Buff (0 = auto)", 12, "Card 1", false, null)],"a":2,"n":"Card1Coin","t":4,"rt":$n[0].Single,"sn":"Card1Coin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 1 Price (-1 = auto, 0 = FREE)", 14, "Card 1", false, null)],"a":2,"n":"Card1Price","t":4,"rt":$n[0].Int32,"sn":"Card1Price","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 1 Speed Buff (-1 = auto)", 13, "Card 1", false, null)],"a":2,"n":"Card1Speed","t":4,"rt":$n[0].Single,"sn":"Card1Speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Cards: auto values come from V01Store"),new UnityEngine.LunaPlaygroundFieldAttribute("Card 1 Sprunki", 10, "Card 1", false, null)],"a":2,"n":"Card1Sprunki","t":4,"rt":V01Sprunki,"sn":"Card1Sprunki","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 2 Coin Buff (0 = auto)", 22, "Card 2", false, null)],"a":2,"n":"Card2Coin","t":4,"rt":$n[0].Single,"sn":"Card2Coin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 2 Price (-1 = auto, 0 = FREE)", 24, "Card 2", false, null)],"a":2,"n":"Card2Price","t":4,"rt":$n[0].Int32,"sn":"Card2Price","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 2 Speed Buff (-1 = auto)", 23, "Card 2", false, null)],"a":2,"n":"Card2Speed","t":4,"rt":$n[0].Single,"sn":"Card2Speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 2 Sprunki", 20, "Card 2", false, null)],"a":2,"n":"Card2Sprunki","t":4,"rt":V01Sprunki,"sn":"Card2Sprunki","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 3 Coin Buff (0 = auto)", 32, "Card 3", false, null)],"a":2,"n":"Card3Coin","t":4,"rt":$n[0].Single,"sn":"Card3Coin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 3 Price (-1 = auto, 0 = FREE)", 34, "Card 3", false, null)],"a":2,"n":"Card3Price","t":4,"rt":$n[0].Int32,"sn":"Card3Price","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 3 Speed Buff (-1 = auto)", 33, "Card 3", false, null)],"a":2,"n":"Card3Speed","t":4,"rt":$n[0].Single,"sn":"Card3Speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 3 Sprunki", 30, "Card 3", false, null)],"a":2,"n":"Card3Sprunki","t":4,"rt":V01Sprunki,"sn":"Card3Sprunki","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 4 Coin Buff (0 = auto)", 42, "Card 4", false, null)],"a":2,"n":"Card4Coin","t":4,"rt":$n[0].Single,"sn":"Card4Coin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 4 Price (-1 = auto, 0 = FREE)", 44, "Card 4", false, null)],"a":2,"n":"Card4Price","t":4,"rt":$n[0].Int32,"sn":"Card4Price","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 4 Speed Buff (-1 = auto)", 43, "Card 4", false, null)],"a":2,"n":"Card4Speed","t":4,"rt":$n[0].Single,"sn":"Card4Speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Card 4 Sprunki", 40, "Card 4", false, null)],"a":2,"n":"Card4Sprunki","t":4,"rt":V01Sprunki,"sn":"Card4Sprunki","box":function ($v) { return Bridge.box($v, V01Sprunki, System.Enum.toStringFn(V01Sprunki));}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Fake Click", -1, null, false, null)],"a":2,"n":"FakeClick","t":4,"rt":$n[0].Boolean,"sn":"FakeClick","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Limit Coin", -1, null, false, null)],"a":2,"n":"LimitCoin","t":4,"rt":$n[0].Int32,"sn":"LimitCoin","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Limit Time Play", -1, null, false, null)],"a":2,"n":"LimitTimePlay","t":4,"rt":$n[0].Boolean,"sn":"LimitTimePlay","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Limit Try Again", -1, null, false, null)],"a":2,"n":"LimitTryAgain","t":4,"rt":$n[0].Int32,"sn":"LimitTryAgain","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Start Coin", -1, null, false, null)],"a":2,"n":"StartCoin","t":4,"rt":$n[0].Int32,"sn":"StartCoin","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Target Coin", -1, null, false, null)],"a":2,"n":"TargetCoin","t":4,"rt":$n[0].Int32,"sn":"TargetCoin","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Time Play", -1, null, false, null)],"a":2,"n":"TimePlay","t":4,"rt":$n[0].Single,"sn":"TimePlay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"collected","t":4,"rt":$n[0].Int64,"sn":"collected"},{"a":1,"n":"elapsed","t":4,"rt":$n[0].Single,"sn":"elapsed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"endCard","t":4,"rt":$n[1].GameObject,"sn":"endCard"},{"a":1,"n":"ended","t":4,"rt":$n[0].Boolean,"sn":"ended","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"expired","t":4,"rt":$n[0].Boolean,"sn":"expired","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"game","t":4,"rt":V01GameController,"sn":"game"},{"a":1,"n":"retries","t":4,"rt":$n[0].Int32,"sn":"retries","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"tryAgain","t":4,"rt":$n[3].Button,"sn":"tryAgain"}]}; }, $n);
    /*V01LunaController end.*/

    /*V01QuestIntro start.*/
    $m("V01QuestIntro", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Continue","t":8,"sn":"Continue","rt":$n[0].Void},{"a":1,"n":"Draw","t":8,"sn":"Draw","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":2,"n":"Open","t":8,"pi":[{"n":"owner","pt":V01GameController,"ps":0}],"sn":"Open","rt":$n[0].Void,"p":[V01GameController]},{"a":1,"n":"FocusTime","is":true,"t":4,"rt":$n[0].Single,"sn":"FocusTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"button","t":4,"rt":$n[3].Button,"sn":"button"},{"a":1,"n":"game","t":4,"rt":V01GameController,"sn":"game"},{"a":1,"n":"material","t":4,"rt":$n[1].Material,"sn":"material"},{"a":1,"n":"opened","t":4,"rt":$n[0].Single,"sn":"opened","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"padding","t":4,"rt":$n[0].Single,"sn":"padding","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"shade","t":4,"rt":$n[3].RawImage,"sn":"shade"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"tap","t":4,"rt":$n[4].TMP_Text,"sn":"tap"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":2,"n":"title","t":4,"rt":$n[1].RectTransform,"sn":"title"}]}; }, $n);
    /*V01QuestIntro end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    $m("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*MCGH.Imported.MusicTick start.*/
    $m("MCGH.Imported.MusicTick", function () { return {"att":257,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Ambient","is":true,"t":4,"rt":$n[2].MusicTick,"sn":"Ambient","box":function ($v) { return Bridge.box($v, MCGH.Imported.MusicTick, System.Enum.toStringFn(MCGH.Imported.MusicTick));}},{"a":2,"n":"Full","is":true,"t":4,"rt":$n[2].MusicTick,"sn":"Full","box":function ($v) { return Bridge.box($v, MCGH.Imported.MusicTick, System.Enum.toStringFn(MCGH.Imported.MusicTick));}},{"a":2,"n":"Half","is":true,"t":4,"rt":$n[2].MusicTick,"sn":"Half","box":function ($v) { return Bridge.box($v, MCGH.Imported.MusicTick, System.Enum.toStringFn(MCGH.Imported.MusicTick));}}]}; }, $n);
    /*MCGH.Imported.MusicTick end.*/

    /*MCGH.Imported.SprunkiCharacterView start.*/
    $m("MCGH.Imported.SprunkiCharacterView", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"TickFor","t":8,"pi":[{"n":"source","pt":$n[1].AudioSource,"ps":0}],"sn":"TickFor","rt":$n[2].MusicTick,"p":[$n[1].AudioSource],"box":function ($v) { return Bridge.box($v, MCGH.Imported.MusicTick, System.Enum.toStringFn(MCGH.Imported.MusicTick));}},{"a":2,"n":"Tracks","t":16,"rt":System.Array.type(UnityEngine.AudioSource),"g":{"a":2,"n":"get_Tracks","t":8,"rt":System.Array.type(UnityEngine.AudioSource),"fg":"Tracks"},"fn":"Tracks"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_audio","t":4,"rt":System.Array.type(UnityEngine.AudioSource),"sn":"_audio"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_audioTicks","t":4,"rt":$n[6].List$1(MCGH.Imported.MusicTick),"sn":"_audioTicks"}]}; }, $n);
    /*MCGH.Imported.SprunkiCharacterView end.*/

    /*MCGH.Imported.SprunkiStoreConfig start.*/
    $m("MCGH.Imported.SprunkiStoreConfig", function () { return {"att":1056769,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"EnLabel","t":4,"rt":$n[0].String,"sn":"EnLabel"},{"a":2,"n":"Id","t":4,"rt":$n[0].Int32,"sn":"Id","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"Morph","t":4,"rt":$n[1].GameObject,"sn":"Morph"},{"a":2,"n":"Multiplier","t":4,"rt":$n[0].Single,"sn":"Multiplier","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"Price","t":4,"rt":$n[0].Int32,"sn":"Price","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"PriceEnLabel","t":4,"rt":$n[0].String,"sn":"PriceEnLabel"},{"a":2,"n":"PriceRuLabel","t":4,"rt":$n[0].String,"sn":"PriceRuLabel"},{"a":2,"n":"RuLabel","t":4,"rt":$n[0].String,"sn":"RuLabel"},{"a":2,"n":"Speed","t":4,"rt":$n[0].Int32,"sn":"Speed","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*MCGH.Imported.SprunkiStoreConfig end.*/

    /*MCGH.Imported.SprunkiStoreConfigs start.*/
    $m("MCGH.Imported.SprunkiStoreConfigs", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Sprunki","t":4,"rt":$n[6].List$1(MCGH.Imported.SprunkiStoreConfig),"sn":"Sprunki"}]}; }, $n);
    /*MCGH.Imported.SprunkiStoreConfigs end.*/

    }});
