if ( TRACE ) { TRACE( JSON.parse( '["Billboard#init","Billboard#Start","Billboard#LateUpdate","BoostButton#Awake","BoostButton#OnClick","BoostButton#Activate","BoostButton#Update","CharacterFootstep#init","CharacterFootstep#Start","CharacterFootstep#Update","ConfettiBurst#init","ConfettiBurst#Awake","ConfettiBurst#Play","ConfettiBurst#Apply","ConfettiBurst#Update","ConfettiBurst.Piece#init","ControlsTutorial#Done#get","ControlsTutorial#init","ControlsTutorial#Skip","ControlsTutorial#Awake","ControlsTutorial#OnDestroy","ControlsTutorial#Begin","ControlsTutorial#Finish","ControlsTutorial#Update","ControlsTutorial#LateUpdate","FindMonsterDatabase#init","FindMonsterDatabase#GetAll","FindMonsterDatabase#GetMonster","FindMonsterDatabase#ResetData","FindMonsterEvent#DispatchBoostSpeed","FindMonsterEvent#DispatchBoostJump","FindMonsterEvent#DispatchMorph","FindMonsterEvent#DispatchResetMorph","FindMonsterEvent#DispatchMonsterFound","FindMonsterEvent#DispatchTeleported","FindMonsterEvent#DispatchTeleportStarted","FindMonsterEvent#Clear","FindMonsterManager#Database#get","FindMonsterManager#PlayerTransform#get","FindMonsterManager#PlayerTouchSize#get","FindMonsterManager#Collected#get","FindMonsterManager#Total#get","FindMonsterManager#init","FindMonsterManager#Awake","FindMonsterManager#DisableUnusedTriggers","FindMonsterManager#OnDestroy","FindMonsterManager#Start","FindMonsterManager#Register","FindMonsterManager#OnMonsterCollected","FindMonsterManager#OnTeleported","FindMonsterManager#AvailableMonsters","FindMonsterManager#ShowNearestMonster","FindMonsterManager#GetPositionRespawn","FindMonsterPlayerControl#init","FindMonsterPlayerControl#MakeSkin","FindMonsterPlayerControl#Awake","FindMonsterPlayerControl#OnDestroy","FindMonsterPlayerControl#Start","FindMonsterPlayerControl#Update","FindMonsterPlayerControl#PlayPoof","FindMonsterPlayerControl#ClearMorph","FindMonsterPlayerControl#Morph","FindMonsterPlayerControl#ResetMorph","FindMonsterPlayerControl#BoostJump","FindMonsterPlayerControl#JumpRoutine","FindMonsterPlayerControl#BoostSpeed","FindMonsterPlayerControl#SpeedRoutine","FM3rdInput#IsTurning#get","FM3rdInput#init","FM3rdInput#Awake","FM3rdInput#Start","FM3rdInput#SetView","FM3rdInput#EnablePlanet","FM3rdInput#AddControlYawInput","FM3rdInput#AddControlPitchInput","FM3rdInput#LookTowards","FM3rdInput#TurnTo","FM3rdInput#UpdateTurn","FM3rdInput#ResetCameraToPlayerBack","FM3rdInput#LateUpdate","FM3rdInput#HandleAutoReturn","FM3rdInput#UpdateCamera","FMAudio#IsEmpty#get","FMAudio#init","FMAudio#Play","FMAudio#PlayAtPosition","FMCharacter#init","FMCharacter#Flat","FMCharacter#maxWalkSpeed#get","FMCharacter#maxWalkSpeed#set","FMCharacter#jumpImpulse#get","FMCharacter#jumpImpulse#set","FMCharacter#speed#get","FMCharacter#RotationRate#get","FMCharacter#RotationRate#set","FMCharacter#MaxAcceleration#get","FMCharacter#BrakingDeceleration#get","FMCharacter#AirControl#get","FMCharacter#Velocity#get","FMCharacter#Camera#get","FMCharacter#InputEnabled#get","FMCharacter#InputEnabled#set","FMCharacter#IsOnPlanet#get","FMCharacter#PlanetCenter#get","FMCharacter#PlanetRadius#get","FMCharacter#init","FMCharacter#IsGrounded","FMCharacter#IsWalking","FMCharacter#Awake","FMCharacter#Jump","FMCharacter#EnablePlanet","FMCharacter#GetPosition","FMCharacter#SetPosition","FMCharacter#SetRotation","FMCharacter#ReadMoveInput","FMCharacter#Update","FMCharacter#ClipByWalls","FMCharacter#StepUp","FMCharacter#GetPlanetUp","FMCharacter#MoveOnPlanet","FMCharacter#SetMoveAnimSpeed","GameButton#init","GameButton#SetBackground","GameButton#SetIcon","GameButton#SetTitle","GameButton#OnPointerClick","GameButton#OnPointerDown","GameButton#OnPointerUp","GameButton#OnDisable","GameButton#Update","HiddenMonster#MonsterSo#get","HiddenMonster#CheckMark#get","HiddenMonster#ClaimFx#get","HiddenMonster#Obtained#get","HiddenMonster#CanUnlock#get","HiddenMonster#init","HiddenMonster#HorizontalDistance","HiddenMonster#HeightOffset","HiddenMonster#Unlock","HiddenMonster#Awake","HiddenMonster#Start","HiddenMonster#ComputeVolume","HiddenMonster#Update","HiddenMonster#Collect","PlayableFrame#IsOpen#get","PlayableFrame#init","PlayableFrame#Awake","PlayableFrame#Show","PlayableFrame#Hide","PlayableFrame#OnShow","PlayableFrame#OnHide","PlayableFrame#OnDisable","PlayableFrame#Update","HideButton#Awake","HideButton#Hide","JumpButton#OnPointerDown","LunaController#PatchMeshColliderUV","LunaController#Rewarded","LunaController#Clicks#get","LunaController#Ended#get","LunaController#init","LunaController#Awake","LunaController#Start","LunaController#OnDestroy","LunaController#Update","LunaController#SendGameEnded","LunaController#ShowEndUI","LunaController#ShowEndCard","LunaController#ClickCTA","LunaController#EndAfterTime","OpenFrameButton#Awake","OpenFrameButton#OnClick","MonsterItemView#SetModel","MonsterItemView#UpdateUI","MonsterItemView#Morph","MonsterProgressBar#Found#get","MonsterProgressBar#Total#get","MonsterProgressBar#init","MonsterProgressBar#Awake","MonsterProgressBar#Start","MonsterProgressBar#Init","MonsterProgressBar#OnDestroy","MonsterProgressBar#OnMonsterFound","MonsterProgressBar#Refresh","MonsterProgressBar#Update","MonsterSO#IsOwn#get","MonsterSO#init","MonsterSO#Obtain","MonsterSO#ResetData","MorphHuntStory#SetMorph","MorphHuntStory#init","MorphHuntStory#Awake","MorphHuntStory#ApplyMorphType","MorphHuntStory#Start","MorphHuntStory#TurnToMorph","MorphHuntStory#OnDestroy","MorphHuntStory#Update","MorphHuntStory#NextMorph","MorphHuntStory#GuideTo","MorphHuntStory#HideGuide","MorphHuntStory#IsMorph","MorphHuntStory#HandleCollected","MorphHuntStory#AfterUnlock","MorphTapStory#init","MorphTapStory#Awake","MorphTapStory#OnDestroy","MorphTapStory#ApplyMorphTypes","MorphTapStory#Start","MorphTapStory#Update","MorphTapStory#FindNear","MorphTapStory#SetNear","MorphTapStory#GuideToNext","MorphTapStory#OnTap","MorphTapStory#Remaining","MorphTapStory#IsMorph","MorphTapStory#HandleCollected","MorphTapStory#AfterUnlock","MorphTapStory#Shrink","MorphTapStory#Final","PlayableAudio#Play","PlayableAudio#PlayButtonClick","PlayableAudio#Awake","PlayableAudio#OnDestroy","PlayableJoystick#init","PlayableJoystick#Awake","PlayableJoystick#OnPointerDown","PlayableJoystick#OnDrag","PlayableJoystick#OnPointerUp","PlayableJoystick#ResetInput","PlayableJoystick#OnDisable","PlayerSO#MaxSpeed#get","PlayerSO#JumpImpulse#get","PlayerSO#init","PointerHand#init","PointerHand#Sample","PointerHand#init","PointerHand#Awake","PointerHand#Point","PointerHand#Hide","PointerHand#LateUpdate","PopupSuggest#init","PopupSuggest#Start","PopupSuggest#Update","PortalGlow#Active#get","PortalGlow#init","PortalGlow#SetColor","PortalGlow#Awake","PortalGlow#Activate","PortalGlow#Deactivate","PortalGlow#Update","PortalStory#init","PortalStory#Awake","PortalStory#OnDestroy","PortalStory#Update","PortalStory#OnTeleportStarted","PortalStory#OnTeleported","PortalStory#AppearRoutine","PortalStory#HandleCollected","PortalStory#UnlockRoutine","RadarButton#init","RadarButton#Awake","RadarButton#Update","RadarButton#OnClick","RadarButton#Radar","ResetMorphButton#Awake","ScaleYoyo#IsRotate#get","ScaleYoyo#init","ScaleYoyo#Awake","ScaleYoyo#OnEnable","ScaleYoyo#OnDisable","ScaleYoyo#Restore","ScaleYoyo#Update","ScaleYoyo#Ease","ScreenDeltaInputSystem#init","ScreenDeltaInputSystem#OnPointerDown","ScreenDeltaInputSystem#OnDrag","ScreenDeltaInputSystem#OnPointerUp","ScreenDeltaInputSystem#ConsumeDelta","ScreenDeltaInputSystem#OnDisable","ScreenTransition#init","ScreenTransition#Awake","ScreenTransition#OnDestroy","ScreenTransition#FindCameraRig","ScreenTransition#Register","ScreenTransition#SetAlpha","ScreenTransition#SetScale","ScreenTransition#HideAll","ScreenTransition#Animate","ScreenTransition#Flash","ScreenTransition#Cover","ScreenTransition#Reveal","ScreenTransition.Layer#init","ShineBurst#init","ShineBurst#Awake","ShineBurst#Play","ShineBurst#Update","SolidBox#init","SolidBox#PushOut","SolidBox#init","SolidBox#Awake","SolidBox#OnEnable","SolidBox#OnDisable","SolidBox#Penetration","StoryTextView#init","StoryTextView#Awake","StoryTextView#Show","StoryTextView#Hide","StoryTextView#SetAlpha","StoryTextView#Update","TeleportPortal#init","TeleportPortal#init","TeleportPortal#Start","TeleportPortal#OnDestroy","TeleportPortal#Update","TeleportPortal#TeleportRoutine","TurtorialArrow#Active#get","TurtorialArrow#CurrentTarget#get","TurtorialArrow#init","TurtorialArrow#Awake","TurtorialArrow#OnDestroy","TurtorialArrow#StartDraw","TurtorialArrow#Update","TurtorialArrow#StopDraw","UIRays#SetAlpha","UIRays#init","UIRays#EnsureAges","UIRays#OnEnable","UIRays#Update","UIRays#Spawn","BoostJumpButton#Dispatch","BoostSpeedButton#Dispatch","HiddenMonsterPanel#init","HiddenMonsterPanel#Setup","HiddenMonsterPanel#Morph","HiddenMonsterPanel#Update","ListMonsterPanel#init","ListMonsterPanel#OnShow","ListMonsterPanel#Morph","MapPanel#init","MapPanel#OnShow","MorphUnlockedPanel#init","MorphUnlockedPanel#Setup","MorphUnlockedPanel#Fill","PopupSuggestPanel#init","PopupSuggestPanel#OnShow","PopupSuggestPanel#Update","PopupSuggestPanel#OnHide","PopupSuggestPanel#HideButton","PopupSuggestPanel#BoostSpeed","PopupSuggestPanel#BoostJump","PopupSuggestPanel#BoostRadar"]' ) ); }
/**
 * @version 1.0.9817.16227
 * @copyright anton
 * @compiler Bridge.NET 17.9.42-luna
 */
Bridge.assembly("UnityScriptsCompiler", function ($asm, globals) {
    "use strict";

    /*Billboard start.*/
    Bridge.define("Billboard", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            distanceToBillborad: 0,
            cameraTransform: null,
            sqrDistance: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "Billboard#init", this ); }

                this.distanceToBillborad = 50;
            }
        },
        methods: {
            /*Billboard.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "Billboard#Start", this ); }

                if (UnityEngine.Component.op_Inequality(UnityEngine.Camera.main, null)) {
                    this.cameraTransform = UnityEngine.Camera.main.transform;
                }
                this.sqrDistance = this.distanceToBillborad * this.distanceToBillborad;
            },
            /*Billboard.Start end.*/

            /*Billboard.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "Billboard#LateUpdate", this ); }

                if (UnityEngine.Component.op_Equality(this.cameraTransform, null)) {
                    if (UnityEngine.Component.op_Equality(UnityEngine.Camera.main, null)) {
                        return;
                    }
                    this.cameraTransform = UnityEngine.Camera.main.transform;
                }
                var direction = this.transform.position.$clone().sub( this.cameraTransform.position );
                if (direction.lengthSq() <= this.sqrDistance && direction.lengthSq() > 0.0001) {
                    this.transform.rotation = new pc.Quat().lookRotation( direction, pc.Vec3.UP );
                }
            },
            /*Billboard.LateUpdate end.*/


        }
    });
    /*Billboard end.*/

    /*BoostButton start.*/
    Bridge.define("BoostButton", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            adIcon: null,
            txtObj: null,
            slider: null,
            button: null,
            activate: false,
            activeCount: 0,
            left: 0
        },
        methods: {
            /*BoostButton.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "BoostButton#Awake", this ); }

                this.button = this.GetComponent(UnityEngine.UI.Button);
                if (UnityEngine.Object.op_Implicit(this.button)) {
                    this.button.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnClick));
                }
                if (UnityEngine.Object.op_Implicit(this.adIcon)) {
                    this.adIcon.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.txtObj)) {
                    this.txtObj.SetActive(true);
                }
                if (UnityEngine.Object.op_Implicit(this.slider)) {
                    this.slider.gameObject.SetActive(false);
                }
            },
            /*BoostButton.Awake end.*/

            /*BoostButton.OnClick start.*/
            OnClick: function () {
if ( TRACE ) { TRACE( "BoostButton#OnClick", this ); }

                if (this.activate) {
                    return;
                }
                if (this.activeCount > 0) {
                    LunaController.Rewarded(Bridge.fn.cacheBind(this, this.Activate));
                } else {
                    this.Activate();
                    if (UnityEngine.Object.op_Implicit(this.adIcon)) {
                        this.adIcon.SetActive(true);
                    }
                }
            },
            /*BoostButton.OnClick end.*/

            /*BoostButton.Activate start.*/
            Activate: function () {
if ( TRACE ) { TRACE( "BoostButton#Activate", this ); }

                this.activeCount = (this.activeCount + 1) | 0;
                this.Dispatch();
                this.activate = true;
                this.left = FindMonsterPlayerControl.BoostDuration;
                if (UnityEngine.Object.op_Implicit(this.txtObj)) {
                    this.txtObj.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.slider)) {
                    this.slider.gameObject.SetActive(true);
                    this.slider.value = 1;
                }
            },
            /*BoostButton.Activate end.*/

            /*BoostButton.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "BoostButton#Update", this ); }

                if (!this.activate) {
                    return;
                }
                this.left -= UnityEngine.Time.deltaTime;
                if (UnityEngine.Object.op_Implicit(this.slider)) {
                    this.slider.value = Math.max(0, Math.min(1, this.left / FindMonsterPlayerControl.BoostDuration));
                }
                if (this.left <= 0) {
                    this.activate = false;
                    if (UnityEngine.Object.op_Implicit(this.slider)) {
                        this.slider.gameObject.SetActive(false);
                    }
                    if (UnityEngine.Object.op_Implicit(this.txtObj)) {
                        this.txtObj.SetActive(true);
                    }
                }
            },
            /*BoostButton.Update end.*/


        }
    });
    /*BoostButton end.*/

    /*CharacterFootstep start.*/
    Bridge.define("CharacterFootstep", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            ecmCharacter: null,
            audioSource: null,
            speed: 0,
            remainingToNextStep: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "CharacterFootstep#init", this ); }

                this.remainingToNextStep = 1;
            }
        },
        methods: {
            /*CharacterFootstep.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "CharacterFootstep#Start", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.ecmCharacter, null) || this.audioSource == null || this.audioSource.IsEmpty) {
                    this.enabled = false;
                }
            },
            /*CharacterFootstep.Start end.*/

            /*CharacterFootstep.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "CharacterFootstep#Update", this ); }

                if (this.ecmCharacter.IsWalking()) {
                    this.remainingToNextStep -= this.ecmCharacter.speed * UnityEngine.Time.deltaTime * this.speed;
                    if (this.remainingToNextStep <= 0) {
                        this.remainingToNextStep = 1;
                        this.audioSource.PlayAtPosition(this.transform.position);
                    }
                } else {
                    this.remainingToNextStep = 1;
                }
            },
            /*CharacterFootstep.Update end.*/


        }
    });
    /*CharacterFootstep end.*/

    /*ConfettiBurst start.*/
    Bridge.define("ConfettiBurst", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            area: null,
            pieces: null,
            pastel: null,
            vivid: null,
            vividChance: 0,
            speed: null,
            angle: null,
            startHeight: null,
            gravity: 0,
            drag: 0,
            lifetime: null,
            fadeTime: 0,
            spinSpeed: null,
            flipSpeed: null,
            live: null,
            playing: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ConfettiBurst#init", this ); }

                this.speed = new UnityEngine.Vector2();
                this.angle = new UnityEngine.Vector2();
                this.startHeight = new UnityEngine.Vector2();
                this.lifetime = new UnityEngine.Vector2();
                this.spinSpeed = new UnityEngine.Vector2();
                this.flipSpeed = new UnityEngine.Vector2();
                this.pieces = new (System.Collections.Generic.List$1(UnityEngine.UI.Image)).ctor();
                this.pastel = System.Array.init([
                    new pc.Color( 1.0, 0.74, 0.82, 1 ), 
                    new pc.Color( 0.72, 0.87, 1.0, 1 ), 
                    new pc.Color( 0.76, 0.96, 0.8, 1 ), 
                    new pc.Color( 1.0, 0.95, 0.68, 1 ), 
                    new pc.Color( 0.84, 0.76, 1.0, 1 ), 
                    new pc.Color( 1.0, 0.83, 0.7, 1 )
                ], UnityEngine.Color);
                this.vivid = System.Array.init([
                    new pc.Color( 1.0, 0.18, 0.42, 1 ), 
                    new pc.Color( 0.1, 0.65, 1.0, 1 ), 
                    new pc.Color( 1.0, 0.82, 0.0, 1 ), 
                    new pc.Color( 0.25, 0.88, 0.3, 1 )
                ], UnityEngine.Color);
                this.vividChance = 0.25;
                this.speed = new pc.Vec2( 1100.0, 1900.0 );
                this.angle = new pc.Vec2( 35.0, 75.0 );
                this.startHeight = new pc.Vec2( 0.15, 0.45 );
                this.gravity = 1600.0;
                this.drag = 1.6;
                this.lifetime = new pc.Vec2( 2.4, 3.4 );
                this.fadeTime = 0.6;
                this.spinSpeed = new pc.Vec2( -540.0, 540.0 );
                this.flipSpeed = new pc.Vec2( 6.0, 14.0 );
                this.live = new (System.Collections.Generic.List$1(ConfettiBurst.Piece)).ctor();
            }
        },
        methods: {
            /*ConfettiBurst.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "ConfettiBurst#Awake", this ); }

                if (UnityEngine.Component.op_Equality(this.area, null)) {
                    this.area = Bridge.cast(this.transform, UnityEngine.RectTransform);
                }
                for (var i = 0; i < this.pieces.Count; i = (i + 1) | 0) {
                    if (UnityEngine.MonoBehaviour.op_Equality(this.pieces.getItem(i), null)) {
                        continue;
                    }
                    var p = new ConfettiBurst.Piece();
                    p.image = this.pieces.getItem(i);
                    p.rect = Bridge.cast(this.pieces.getItem(i).transform, UnityEngine.RectTransform);
                    p.baseScale = p.rect.localScale.$clone();
                    this.live.add(p);
                    this.pieces.getItem(i).gameObject.SetActive(false);
                }
            },
            /*ConfettiBurst.Awake end.*/

            /*ConfettiBurst.Play start.*/
            Play: function () {
if ( TRACE ) { TRACE( "ConfettiBurst#Play", this ); }

                var size = this.area.rect.size.$clone();
                for (var i = 0; i < this.live.Count; i = (i + 1) | 0) {
                    var p = this.live.getItem(i);
                    var left = (i & 1) === 0;
                    var a = UnityEngine.Random.Range$1(this.angle.x, this.angle.y) * UnityEngine.Mathf.Deg2Rad;
                    var s = UnityEngine.Random.Range$1(this.speed.x, this.speed.y);
                    p.pos = new pc.Vec2( (left ? -0.5 : 0.5) * size.x, (UnityEngine.Random.Range$1(this.startHeight.x, this.startHeight.y) - 0.5) * size.y );
                    p.vel = new pc.Vec2( Math.cos(a) * s * (left ? 1 : -1), Math.sin(a) * s );
                    p.rot = UnityEngine.Random.Range$1(0.0, 360.0);
                    p.spin = UnityEngine.Random.Range$1(this.spinSpeed.x, this.spinSpeed.y);
                    p.flip = UnityEngine.Random.Range$1(this.flipSpeed.x, this.flipSpeed.y);
                    p.flipPhase = UnityEngine.Random.Range$1(0.0, 6.28318548);
                    p.age = 0;
                    p.life = UnityEngine.Random.Range$1(this.lifetime.x, this.lifetime.y);
                    var set = (UnityEngine.Random.value < this.vividChance && this.vivid.length > 0) || this.pastel.length === 0 ? this.vivid : this.pastel;
                    p.color = set[UnityEngine.Random.Range(0, set.length)].$clone();
                    p.image.color = p.color.$clone();
                    p.image.gameObject.SetActive(true);
                    this.Apply(p);
                }
                this.playing = true;
            },
            /*ConfettiBurst.Play end.*/

            /*ConfettiBurst.Apply start.*/
            Apply: function (p) {
if ( TRACE ) { TRACE( "ConfettiBurst#Apply", this ); }

                p.rect.anchoredPosition = p.pos.$clone();
                p.rect.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, p.rot );
                // paper flipping: squash one side
                var f = Math.cos(p.age * p.flip + p.flipPhase);
                p.rect.localScale = new pc.Vec3( p.baseScale.x * f, p.baseScale.y, p.baseScale.z );
            },
            /*ConfettiBurst.Apply end.*/

            /*ConfettiBurst.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "ConfettiBurst#Update", this ); }

                if (!this.playing) {
                    return;
                }
                var dt = UnityEngine.Mathf.Min(UnityEngine.Time.unscaledDeltaTime, 0.05);
                var any = false;
                for (var i = 0; i < this.live.Count; i = (i + 1) | 0) {
                    var p = this.live.getItem(i);
                    if (!p.image.gameObject.activeSelf) {
                        continue;
                    }
                    p.age += dt;
                    if (p.age >= p.life) {
                        p.image.gameObject.SetActive(false);
                        continue;
                    }
                    any = true;
                    p.vel.y -= this.gravity * dt;
                    p.vel = p.vel.$clone().scale( UnityEngine.Mathf.Max(0, 1 - this.drag * dt) );
                    p.pos = p.pos.$clone().add( p.vel.$clone().scale( dt ) );
                    p.rot += p.spin * dt;
                    var remain = p.life - p.age;
                    var c = p.color.$clone();
                    c.a = remain < this.fadeTime ? remain / this.fadeTime : 1;
                    p.image.color = c.$clone();
                    this.Apply(p);
                }
                if (!any) {
                    this.playing = false;
                }
            },
            /*ConfettiBurst.Update end.*/


        }
    });
    /*ConfettiBurst end.*/

    /*ConfettiBurst+Piece start.*/
    Bridge.define("ConfettiBurst.Piece", {
        $kind: 1002,
        fields: {
            image: null,
            rect: null,
            pos: null,
            vel: null,
            rot: 0,
            spin: 0,
            flip: 0,
            flipPhase: 0,
            age: 0,
            life: 0,
            color: null,
            baseScale: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ConfettiBurst.Piece#init", this ); }

                this.pos = new UnityEngine.Vector2();
                this.vel = new UnityEngine.Vector2();
                this.color = new UnityEngine.Color();
                this.baseScale = new UnityEngine.Vector3();
            }
        }
    });
    /*ConfettiBurst+Piece end.*/

    /*ControlsTutorial start.*/
    Bridge.define("ControlsTutorial", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Instance: null
            }
        },
        fields: {
            player: null,
            look: null,
            hand: null,
            text: null,
            viewFrom: null,
            viewTo: null,
            joystickRing: null,
            jumpButton: null,
            viewText: null,
            moveText: null,
            jumpText: null,
            lookDegrees: 0,
            moveDistance: 0,
            jumps: 0,
            jumpStep: false,
            startDelay: 0,
            stepGap: 0,
            swipeDuration: 0,
            joystickSwipe: 0,
            step: 0,
            nextStep: 0,
            clock: 0,
            stepClock: 0,
            lookStart: 0,
            moveStart: 0,
            jumpStart: 0,
            handScale: null,
            canvas: null
        },
        props: {
            Done: {
                get: function () {
if ( TRACE ) { TRACE( "ControlsTutorial#Done#get", this ); }

                    return this.step === ControlsTutorial.Step.Done;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ControlsTutorial#init", this ); }

                this.handScale = new UnityEngine.Vector3();
                this.viewText = "Drag to View";
                this.moveText = "Drag to Move";
                this.jumpText = "Tap to Jump";
                this.lookDegrees = 60.0;
                this.moveDistance = 4.0;
                this.jumps = 1;
                this.jumpStep = false;
                this.startDelay = 0.6;
                this.stepGap = 0.5;
                this.swipeDuration = 1.1;
                this.joystickSwipe = 120.0;
                this.step = ControlsTutorial.Step.Wait;
                this.nextStep = ControlsTutorial.Step.View;
                this.handScale = new pc.Vec3( 1, 1, 1 );
            }
        },
        methods: {
            /*ControlsTutorial.Skip start.*/
            Skip: function () {
if ( TRACE ) { TRACE( "ControlsTutorial#Skip", this ); }

                if (UnityEngine.Object.op_Implicit(this.hand)) {
                    this.hand.gameObject.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.text) && this.text.gameObject.activeSelf) {
                    this.text.Hide();
                }
                this.step = ControlsTutorial.Step.Done;
            },
            /*ControlsTutorial.Skip end.*/

            /*ControlsTutorial.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "ControlsTutorial#Awake", this ); }

                ControlsTutorial.Instance = this;
                if (UnityEngine.Object.op_Implicit(this.hand)) {
                    this.handScale = this.hand.localScale.$clone();
                    this.canvas = this.hand.GetComponentInParent(UnityEngine.Canvas);
                    this.hand.gameObject.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.text)) {
                    this.text.gameObject.SetActive(false);
                }
            },
            /*ControlsTutorial.Awake end.*/

            /*ControlsTutorial.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "ControlsTutorial#OnDestroy", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(ControlsTutorial.Instance, this)) {
                    ControlsTutorial.Instance = null;
                }
            },
            /*ControlsTutorial.OnDestroy end.*/

            /*ControlsTutorial.Begin start.*/
            Begin: function (s) {
if ( TRACE ) { TRACE( "ControlsTutorial#Begin", this ); }

                this.step = s;
                this.stepClock = 0;
                if (UnityEngine.Object.op_Implicit(this.look)) {
                    this.lookStart = this.look.LookAccumulated;
                }
                if (UnityEngine.Object.op_Implicit(this.player)) {
                    this.moveStart = this.player.DistanceMoved;
                    this.jumpStart = this.player.JumpCount;
                }
                if (UnityEngine.Object.op_Implicit(this.hand)) {
                    this.hand.gameObject.SetActive(true);
                }
                if (UnityEngine.Object.op_Implicit(this.text)) {
                    this.text.Show(s === ControlsTutorial.Step.View ? this.viewText : s === ControlsTutorial.Step.Move ? this.moveText : this.jumpText);
                }
            },
            /*ControlsTutorial.Begin end.*/

            /*ControlsTutorial.Finish start.*/
            Finish: function (next) {
if ( TRACE ) { TRACE( "ControlsTutorial#Finish", this ); }

                if (UnityEngine.Object.op_Implicit(this.hand)) {
                    this.hand.gameObject.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.text)) {
                    this.text.Hide();
                }
                // Last step: done right away, so the story guide that follows does not wait for the step gap
                if (next === ControlsTutorial.Step.Done) {
                    this.step = ControlsTutorial.Step.Done;
                    return;
                }
                this.step = ControlsTutorial.Step.Wait;
                this.nextStep = next;
                this.clock = this.startDelay - this.stepGap; // short gap before the next step
            },
            /*ControlsTutorial.Finish end.*/

            /*ControlsTutorial.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "ControlsTutorial#Update", this ); }

                var dt = UnityEngine.Time.deltaTime;
                switch (this.step) {
                    case ControlsTutorial.Step.Wait: 
                        this.clock += dt;
                        if (this.clock < this.startDelay) {
                            return;
                        }
                        if (this.nextStep === ControlsTutorial.Step.Done) {
                            this.step = ControlsTutorial.Step.Done;
                            return;
                        }
                        this.Begin(this.nextStep);
                        break;
                    case ControlsTutorial.Step.View: 
                        if (UnityEngine.Object.op_Implicit(this.look) && this.look.LookAccumulated - this.lookStart >= this.lookDegrees) {
                            this.Finish(ControlsTutorial.Step.Move);
                        }
                        break;
                    case ControlsTutorial.Step.Move: 
                        if (UnityEngine.Object.op_Implicit(this.player) && this.player.DistanceMoved - this.moveStart >= this.moveDistance) {
                            this.Finish(this.jumpStep ? ControlsTutorial.Step.Jump : ControlsTutorial.Step.Done);
                        }
                        break;
                    case ControlsTutorial.Step.Jump: 
                        if (UnityEngine.Object.op_Implicit(this.player) && ((this.player.JumpCount - this.jumpStart) | 0) >= this.jumps) {
                            this.Finish(ControlsTutorial.Step.Done);
                        }
                        break;
                }
            },
            /*ControlsTutorial.Update end.*/

            /*ControlsTutorial.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "ControlsTutorial#LateUpdate", this ); }

                if (UnityEngine.Component.op_Equality(this.hand, null) || !this.hand.gameObject.activeSelf) {
                    return;
                }
                this.stepClock += UnityEngine.Time.deltaTime;
                var scale = UnityEngine.Object.op_Implicit(this.canvas) ? this.canvas.scaleFactor : 1.0;
                switch (this.step) {
                    case ControlsTutorial.Step.View: 
                        {
                            if (UnityEngine.Component.op_Equality(this.viewFrom, null) || UnityEngine.Component.op_Equality(this.viewTo, null)) {
                                return;
                            }
                            // back and forth, easing at both ends
                            var u = UnityEngine.Mathf.PingPong(this.stepClock / this.swipeDuration, 1.0);
                            u = u * u * (3 - 2 * u);
                            this.hand.position = new pc.Vec3().lerp( this.viewFrom.position, this.viewTo.position, u );
                            this.hand.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, pc.math.lerp(8.0, -8.0, u) );
                            this.hand.localScale = this.handScale.$clone();
                            break;
                        }
                    case ControlsTutorial.Step.Move: 
                        {
                            if (UnityEngine.Component.op_Equality(this.joystickRing, null)) {
                                return;
                            }
                            // press on the ring, slide up, lift, come back
                            var period = this.swipeDuration + 0.4;
                            var t = this.stepClock - Math.floor(this.stepClock / period) * period;
                            var center = this.joystickRing.TransformPoint$1(UnityEngine.Vector3.FromVector2(this.joystickRing.rect.center));
                            var slide = Math.max(0, Math.min(1, (t - 0.15) / (this.swipeDuration * 0.6)));
                            slide = slide * slide * (3 - 2 * slide);
                            var pressed = t > 0.1 && t < this.swipeDuration * 0.85;
                            this.hand.position = center.$clone().add( pc.Vec3.UP.clone().clone().scale( this.joystickSwipe ).clone().scale( scale ).clone().scale( slide ) );
                            this.hand.localRotation = pc.Quat.IDENTITY.clone();
                            this.hand.localScale = this.handScale.$clone().clone().scale( (pressed ? 0.9 : 1.0) );
                            break;
                        }
                    case ControlsTutorial.Step.Jump: 
                        {
                            if (UnityEngine.Component.op_Equality(this.jumpButton, null)) {
                                return;
                            }
                            var t1 = this.stepClock - Math.floor(this.stepClock / 0.8) * 0.8;
                            var press = t1 < 0.25 ? t1 / 0.25 : t1 < 0.4 ? 1 - (t1 - 0.25) / 0.15 : 0;
                            this.hand.position = this.jumpButton.TransformPoint$1(UnityEngine.Vector3.FromVector2(this.jumpButton.rect.center)).add( pc.Vec3.DOWN.clone().clone().scale( 10.0 ).clone().scale( scale ).clone().scale( press ) );
                            this.hand.localRotation = pc.Quat.IDENTITY.clone();
                            this.hand.localScale = this.handScale.$clone().clone().scale( (1 - 0.12 * press) );
                            break;
                        }
                }
            },
            /*ControlsTutorial.LateUpdate end.*/


        }
    });
    /*ControlsTutorial end.*/

    /*ControlsTutorial+Step start.*/
    Bridge.define("ControlsTutorial.Step", {
        $kind: 1006,
        statics: {
            fields: {
                Wait: 0,
                View: 1,
                Move: 2,
                Jump: 3,
                Done: 4
            }
        }
    });
    /*ControlsTutorial+Step end.*/

    /*FindMonsterDatabase start.*/
    Bridge.define("FindMonsterDatabase", {
        inherits: [UnityEngine.ScriptableObject],
        fields: {
            database: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "FindMonsterDatabase#init", this ); }

                this.database = new (System.Collections.Generic.List$1(MonsterSO)).ctor();
            }
        },
        methods: {
            /*FindMonsterDatabase.GetAll start.*/
            GetAll: function () {
if ( TRACE ) { TRACE( "FindMonsterDatabase#GetAll", this ); }

                return this.database;
            },
            /*FindMonsterDatabase.GetAll end.*/

            /*FindMonsterDatabase.GetMonster start.*/
            GetMonster: function (id) {
if ( TRACE ) { TRACE( "FindMonsterDatabase#GetMonster", this ); }

                for (var i = 0; i < this.database.Count; i = (i + 1) | 0) {
                    if (this.database.getItem(i) != null && Bridge.referenceEquals(this.database.getItem(i).id, id)) {
                        return this.database.getItem(i);
                    }
                }
                return null;
            },
            /*FindMonsterDatabase.GetMonster end.*/

            /*FindMonsterDatabase.ResetData start.*/
            ResetData: function () {
if ( TRACE ) { TRACE( "FindMonsterDatabase#ResetData", this ); }

                for (var i = 0; i < this.database.Count; i = (i + 1) | 0) {
                    if (this.database.getItem(i) != null) {
                        this.database.getItem(i).ResetData();
                    }
                }
            },
            /*FindMonsterDatabase.ResetData end.*/


        }
    });
    /*FindMonsterDatabase end.*/

    /*FindMonsterEvent start.*/
    Bridge.define("FindMonsterEvent", {
        statics: {
            events: {
                BoostSpeed: null,
                BoostJump: null,
                Morph: null,
                ResetMorph: null,
                MonsterFound: null,
                Teleported: null,
                TeleportStarted: null
            },
            methods: {
                /*FindMonsterEvent.DispatchBoostSpeed:static start.*/
                DispatchBoostSpeed: function () {
if ( TRACE ) { TRACE( "FindMonsterEvent#DispatchBoostSpeed", this ); }

                    if (!Bridge.staticEquals(FindMonsterEvent.BoostSpeed, null)) {
                        FindMonsterEvent.BoostSpeed();
                    }
                },
                /*FindMonsterEvent.DispatchBoostSpeed:static end.*/

                /*FindMonsterEvent.DispatchBoostJump:static start.*/
                DispatchBoostJump: function () {
if ( TRACE ) { TRACE( "FindMonsterEvent#DispatchBoostJump", this ); }

                    if (!Bridge.staticEquals(FindMonsterEvent.BoostJump, null)) {
                        FindMonsterEvent.BoostJump();
                    }
                },
                /*FindMonsterEvent.DispatchBoostJump:static end.*/

                /*FindMonsterEvent.DispatchMorph:static start.*/
                DispatchMorph: function (so) {
if ( TRACE ) { TRACE( "FindMonsterEvent#DispatchMorph", this ); }

                    if (!Bridge.staticEquals(FindMonsterEvent.Morph, null)) {
                        FindMonsterEvent.Morph(so);
                    }
                },
                /*FindMonsterEvent.DispatchMorph:static end.*/

                /*FindMonsterEvent.DispatchResetMorph:static start.*/
                DispatchResetMorph: function () {
if ( TRACE ) { TRACE( "FindMonsterEvent#DispatchResetMorph", this ); }

                    if (!Bridge.staticEquals(FindMonsterEvent.ResetMorph, null)) {
                        FindMonsterEvent.ResetMorph();
                    }
                },
                /*FindMonsterEvent.DispatchResetMorph:static end.*/

                /*FindMonsterEvent.DispatchMonsterFound:static start.*/
                DispatchMonsterFound: function (so) {
if ( TRACE ) { TRACE( "FindMonsterEvent#DispatchMonsterFound", this ); }

                    if (!Bridge.staticEquals(FindMonsterEvent.MonsterFound, null)) {
                        FindMonsterEvent.MonsterFound(so);
                    }
                },
                /*FindMonsterEvent.DispatchMonsterFound:static end.*/

                /*FindMonsterEvent.DispatchTeleported:static start.*/
                DispatchTeleported: function (portal) {
if ( TRACE ) { TRACE( "FindMonsterEvent#DispatchTeleported", this ); }

                    if (!Bridge.staticEquals(FindMonsterEvent.Teleported, null)) {
                        FindMonsterEvent.Teleported(portal);
                    }
                },
                /*FindMonsterEvent.DispatchTeleported:static end.*/

                /*FindMonsterEvent.DispatchTeleportStarted:static start.*/
                DispatchTeleportStarted: function (portal) {
if ( TRACE ) { TRACE( "FindMonsterEvent#DispatchTeleportStarted", this ); }

                    if (!Bridge.staticEquals(FindMonsterEvent.TeleportStarted, null)) {
                        FindMonsterEvent.TeleportStarted(portal);
                    }
                },
                /*FindMonsterEvent.DispatchTeleportStarted:static end.*/

                /*FindMonsterEvent.Clear:static start.*/
                Clear: function () {
if ( TRACE ) { TRACE( "FindMonsterEvent#Clear", this ); }

                    FindMonsterEvent.BoostSpeed = null;
                    FindMonsterEvent.BoostJump = null;
                    FindMonsterEvent.Morph = null;
                    FindMonsterEvent.ResetMorph = null;
                    FindMonsterEvent.MonsterFound = null;
                    FindMonsterEvent.Teleported = null;
                    FindMonsterEvent.TeleportStarted = null;
                },
                /*FindMonsterEvent.Clear:static end.*/


            }
        }
    });
    /*FindMonsterEvent end.*/

    /*FindMonsterManager start.*/
    Bridge.define("FindMonsterManager", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Instance: null
            }
        },
        fields: {
            database: null,
            listRespawn: null,
            playerTransform: null,
            targetTutorial: null,
            arrowTut: null,
            guideToNext: false,
            monsters: null,
            playerTouchSize: null,
            hiddenMonsterPanel: null,
            tutorialComplete: false,
            collected: 0
        },
        props: {
            Database: {
                get: function () {
if ( TRACE ) { TRACE( "FindMonsterManager#Database#get", this ); }

                    return this.database;
                }
            },
            PlayerTransform: {
                get: function () {
if ( TRACE ) { TRACE( "FindMonsterManager#PlayerTransform#get", this ); }

                    return this.playerTransform;
                }
            },
            PlayerTouchSize: {
                get: function () {
if ( TRACE ) { TRACE( "FindMonsterManager#PlayerTouchSize#get", this ); }

                    return this.playerTouchSize.$clone();
                }
            },
            Collected: {
                get: function () {
if ( TRACE ) { TRACE( "FindMonsterManager#Collected#get", this ); }

                    return this.collected;
                }
            },
            Total: {
                get: function () {
if ( TRACE ) { TRACE( "FindMonsterManager#Total#get", this ); }

                    var seen = new (System.Collections.Generic.List$1(MonsterSO)).ctor();
                    for (var i = 0; i < this.monsters.Count; i = (i + 1) | 0) {
                        if (UnityEngine.Object.op_Implicit(this.monsters.getItem(i)) && UnityEngine.Object.op_Implicit(this.monsters.getItem(i).MonsterSo) && !seen.contains(this.monsters.getItem(i).MonsterSo)) {
                            seen.add(this.monsters.getItem(i).MonsterSo);
                        }
                    }
                    return seen.Count;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "FindMonsterManager#init", this ); }

                this.playerTouchSize = new UnityEngine.Vector3();
                this.listRespawn = new (System.Collections.Generic.List$1(UnityEngine.Transform)).ctor();
                this.guideToNext = true;
                this.monsters = new (System.Collections.Generic.List$1(HiddenMonster)).ctor();
                this.playerTouchSize = new pc.Vec3( 1.0, 2.0, 1.0 );
            }
        },
        methods: {
            /*FindMonsterManager.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "FindMonsterManager#Awake", this ); }

                FindMonsterManager.Instance = this;
                if (UnityEngine.Object.op_Implicit(this.database)) {
                    this.database.ResetData();
                }
                this.DisableUnusedTriggers();
            },
            /*FindMonsterManager.Awake end.*/

            /*FindMonsterManager.DisableUnusedTriggers start.*/
            DisableUnusedTriggers: function () {
if ( TRACE ) { TRACE( "FindMonsterManager#DisableUnusedTriggers", this ); }

                var $t, $t1;
                $t = Bridge.getEnumerator(this.gameObject.scene.getRootGameObjects());
                try {
                    while ($t.moveNext()) {
                        var root = $t.Current;
                        $t1 = Bridge.getEnumerator(root.GetComponentsInChildren(UnityEngine.Collider, true));
                        try {
                            while ($t1.moveNext()) {
                                var c = $t1.Current;
                                if (c.isTrigger && UnityEngine.MonoBehaviour.op_Equality(c.GetComponent(HiddenMonster), null) && UnityEngine.MonoBehaviour.op_Equality(c.GetComponent(TeleportPortal), null)) {
                                    c.enabled = false;
                                }
                            }
                        } finally {
                            if (Bridge.is($t1, System.IDisposable)) {
                                $t1.System$IDisposable$Dispose();
                            }
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*FindMonsterManager.DisableUnusedTriggers end.*/

            /*FindMonsterManager.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "FindMonsterManager#OnDestroy", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(FindMonsterManager.Instance, this)) {
                    FindMonsterManager.Instance = null;
                }
                FindMonsterEvent.Clear();
            },
            /*FindMonsterManager.OnDestroy end.*/

            /*FindMonsterManager.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "FindMonsterManager#Start", this ); }

                // With a storyline in the scene, it starts the guide line itself (after the controls tutorial).
                if (UnityEngine.MonoBehaviour.op_Equality(PortalStory.Instance, null) && UnityEngine.MonoBehaviour.op_Equality(MorphHuntStory.Instance, null) && UnityEngine.MonoBehaviour.op_Equality(MorphTapStory.Instance, null) && !this.tutorialComplete && UnityEngine.Object.op_Implicit(this.arrowTut) && UnityEngine.Object.op_Implicit(this.targetTutorial) && UnityEngine.Object.op_Implicit(this.playerTransform)) {
                    this.arrowTut.StartDraw(this.targetTutorial, this.playerTransform);
                }
            },
            /*FindMonsterManager.Start end.*/

            /*FindMonsterManager.Register start.*/
            Register: function (monster) {
if ( TRACE ) { TRACE( "FindMonsterManager#Register", this ); }

                if (UnityEngine.Object.op_Implicit(monster) && !this.monsters.contains(monster)) {
                    this.monsters.add(monster);
                }
            },
            /*FindMonsterManager.Register end.*/

            /*FindMonsterManager.OnMonsterCollected start.*/
            OnMonsterCollected: function (monster) {
if ( TRACE ) { TRACE( "FindMonsterManager#OnMonsterCollected", this ); }

                this.tutorialComplete = true;
                if (UnityEngine.Object.op_Implicit(this.arrowTut)) {
                    this.arrowTut.StopDraw();
                }
                this.collected = (this.collected + 1) | 0;
                var storyHandled = (UnityEngine.Object.op_Implicit(PortalStory.Instance) && PortalStory.Instance.HandleCollected(monster)) || (UnityEngine.Object.op_Implicit(MorphHuntStory.Instance) && MorphHuntStory.Instance.HandleCollected(monster)) || (UnityEngine.Object.op_Implicit(MorphTapStory.Instance) && MorphTapStory.Instance.HandleCollected(monster));
                if (!storyHandled && UnityEngine.Object.op_Implicit(this.hiddenMonsterPanel)) {
                    this.hiddenMonsterPanel.Setup(monster.MonsterSo);
                }
                FindMonsterEvent.DispatchMonsterFound(monster.MonsterSo);
                if (this.guideToNext && !storyHandled && this.AvailableMonsters() > 0) {
                    this.ShowNearestMonster();
                }
            },
            /*FindMonsterManager.OnMonsterCollected end.*/

            /*FindMonsterManager.OnTeleported start.*/
            OnTeleported: function (portal) {
if ( TRACE ) { TRACE( "FindMonsterManager#OnTeleported", this ); }

                if (this.tutorialComplete || UnityEngine.Component.op_Equality(this.targetTutorial, null)) {
                    return;
                }
                if (UnityEngine.Component.op_Inequality(portal, this.targetTutorial) && !portal.IsChildOf(this.targetTutorial) && !this.targetTutorial.IsChildOf(portal)) {
                    return;
                }
                this.tutorialComplete = true;
                if (UnityEngine.Object.op_Implicit(this.arrowTut) && UnityEngine.Component.op_Equality(this.arrowTut.CurrentTarget, this.targetTutorial)) {
                    this.arrowTut.StopDraw();
                }
            },
            /*FindMonsterManager.OnTeleported end.*/

            /*FindMonsterManager.AvailableMonsters start.*/
            AvailableMonsters: function () {
if ( TRACE ) { TRACE( "FindMonsterManager#AvailableMonsters", this ); }

                var left = new (System.Collections.Generic.List$1(MonsterSO)).ctor();
                for (var i = 0; i < this.monsters.Count; i = (i + 1) | 0) {
                    var m = this.monsters.getItem(i);
                    if (UnityEngine.Object.op_Implicit(m) && !m.Obtained && m.gameObject.activeInHierarchy && UnityEngine.Object.op_Implicit(m.MonsterSo) && !m.MonsterSo.IsOwn && !left.contains(m.MonsterSo)) {
                        left.add(m.MonsterSo);
                    }
                }
                return left.Count;
            },
            /*FindMonsterManager.AvailableMonsters end.*/

            /*FindMonsterManager.ShowNearestMonster start.*/
            ShowNearestMonster: function () {
if ( TRACE ) { TRACE( "FindMonsterManager#ShowNearestMonster", this ); }

                var bestTarget = null;
                var closest = window.Infinity;
                var current = this.playerTransform.position.$clone();
                var count = 0;
                for (var i = 0; i < this.monsters.Count; i = (i + 1) | 0) {
                    var m = this.monsters.getItem(i);
                    if (UnityEngine.MonoBehaviour.op_Equality(m, null) || m.Obtained || !m.gameObject.activeInHierarchy || (UnityEngine.Object.op_Implicit(m.MonsterSo) && m.MonsterSo.IsOwn)) {
                        continue;
                    }
                    count = (count + 1) | 0;
                    var d = (m.transform.position.$clone().sub( current )).lengthSq();
                    if (d < closest) {
                        closest = d;
                        bestTarget = m.transform;
                    }
                }
                if (UnityEngine.Object.op_Implicit(bestTarget) && UnityEngine.Object.op_Implicit(this.arrowTut)) {
                    this.arrowTut.StartDraw(bestTarget, this.playerTransform);
                }
                return count;
            },
            /*FindMonsterManager.ShowNearestMonster end.*/

            /*FindMonsterManager.GetPositionRespawn start.*/
            GetPositionRespawn: function (currentPosition) {
if ( TRACE ) { TRACE( "FindMonsterManager#GetPositionRespawn", this ); }

                if (this.listRespawn == null || this.listRespawn.Count === 0) {
                    return currentPosition.position.$clone();
                }
                var nearest = null;
                var closest = window.Infinity;
                var pos = currentPosition.position.$clone();
                for (var i = 0; i < this.listRespawn.Count; i = (i + 1) | 0) {
                    var t = this.listRespawn.getItem(i);
                    if (UnityEngine.Component.op_Equality(t, null)) {
                        continue;
                    }
                    var d = (t.position.$clone().sub( pos )).lengthSq();
                    if (d < closest) {
                        closest = d;
                        nearest = t;
                    }
                }
                return UnityEngine.Object.op_Implicit(nearest) ? nearest.position.$clone() : pos.$clone();
            },
            /*FindMonsterManager.GetPositionRespawn end.*/


        }
    });
    /*FindMonsterManager end.*/

    /*FindMonsterPlayerControl start.*/
    Bridge.define("FindMonsterPlayerControl", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                BoostDuration: 0
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "FindMonsterPlayerControl#init", this ); }

                    this.BoostDuration = 30.0;
                }
            },
            methods: {
                /*FindMonsterPlayerControl.MakeSkin:static start.*/
                MakeSkin: function (skin) {
if ( TRACE ) { TRACE( "FindMonsterPlayerControl#MakeSkin", this ); }

                    var $t;
                    var hidden = skin.GetComponent(HiddenMonster);
                    if (UnityEngine.Object.op_Implicit(hidden)) {
                        hidden.enabled = false;
                        if (UnityEngine.Object.op_Implicit(hidden.CheckMark)) {
                            hidden.CheckMark.SetActive(false);
                        }
                        if (UnityEngine.Object.op_Implicit(hidden.ClaimFx)) {
                            hidden.ClaimFx.gameObject.SetActive(false);
                        }
                        UnityEngine.Object.Destroy(hidden);
                    }
                    $t = Bridge.getEnumerator(skin.GetComponentsInChildren(UnityEngine.Collider, true));
                    try {
                        while ($t.moveNext()) {
                            var c = $t.Current;
                            c.enabled = false;
                        }
                    } finally {
                        if (Bridge.is($t, System.IDisposable)) {
                            $t.System$IDisposable$Dispose();
                        }
                    }
                },
                /*FindMonsterPlayerControl.MakeSkin:static end.*/


            }
        },
        fields: {
            playerSO: null,
            playerBase: null,
            morphRoot: null,
            baseAnimator: null,
            poopFx: null,
            poopRoot: null,
            trailSpeed: null,
            popSound: null,
            character: null,
            speedRoutine: null,
            jumpRoutine: null
        },
        methods: {
            /*FindMonsterPlayerControl.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "FindMonsterPlayerControl#Awake", this ); }

                this.character = this.GetComponent(FMCharacter);
                if (UnityEngine.Component.op_Equality(this.baseAnimator, null)) {
                    this.baseAnimator = this.character.animator;
                }
                FindMonsterEvent.addBoostSpeed(Bridge.fn.cacheBind(this, this.BoostSpeed));
                FindMonsterEvent.addBoostJump(Bridge.fn.cacheBind(this, this.BoostJump));
                FindMonsterEvent.addMorph(Bridge.fn.cacheBind(this, this.Morph));
                FindMonsterEvent.addResetMorph(Bridge.fn.cacheBind(this, this.ResetMorph));
                if (UnityEngine.Object.op_Implicit(this.trailSpeed)) {
                    this.trailSpeed.gameObject.SetActive(false);
                }
            },
            /*FindMonsterPlayerControl.Awake end.*/

            /*FindMonsterPlayerControl.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "FindMonsterPlayerControl#OnDestroy", this ); }

                FindMonsterEvent.removeBoostSpeed(Bridge.fn.cacheBind(this, this.BoostSpeed));
                FindMonsterEvent.removeBoostJump(Bridge.fn.cacheBind(this, this.BoostJump));
                FindMonsterEvent.removeMorph(Bridge.fn.cacheBind(this, this.Morph));
                FindMonsterEvent.removeResetMorph(Bridge.fn.cacheBind(this, this.ResetMorph));
            },
            /*FindMonsterPlayerControl.OnDestroy end.*/

            /*FindMonsterPlayerControl.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "FindMonsterPlayerControl#Start", this ); }

                if (UnityEngine.Object.op_Implicit(this.playerSO)) {
                    this.character.maxWalkSpeed = this.playerSO.MaxSpeed;
                    this.character.jumpImpulse = this.playerSO.JumpImpulse;
                }
            },
            /*FindMonsterPlayerControl.Start end.*/

            /*FindMonsterPlayerControl.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "FindMonsterPlayerControl#Update", this ); }

                if (this.transform.position.y <= -10 && UnityEngine.Object.op_Implicit(FindMonsterManager.Instance)) {
                    this.character.SetPosition(FindMonsterManager.Instance.GetPositionRespawn(this.transform));
                }
            },
            /*FindMonsterPlayerControl.Update end.*/

            /*FindMonsterPlayerControl.PlayPoof start.*/
            PlayPoof: function () {
if ( TRACE ) { TRACE( "FindMonsterPlayerControl#PlayPoof", this ); }

                if (UnityEngine.Object.op_Implicit(this.poopFx)) {
                    var at = UnityEngine.Object.op_Implicit(this.poopRoot) ? this.poopRoot.position.$clone() : this.transform.position.$clone();
                    // Luna can only clone GameObjects (or script components), not a ParticleSystem reference
                    var fx = UnityEngine.Object.Instantiate$2(UnityEngine.GameObject, this.poopFx.gameObject, at, pc.Quat.IDENTITY.clone());
                    var ps = fx.GetComponent(UnityEngine.ParticleSystem);
                    if (UnityEngine.Object.op_Implicit(ps)) {
                        ps.Play();
                    }
                    this.Destroy(fx, 3.0);
                }
                this.popSound.Play();
            },
            /*FindMonsterPlayerControl.PlayPoof end.*/

            /*FindMonsterPlayerControl.ClearMorph start.*/
            ClearMorph: function () {
if ( TRACE ) { TRACE( "FindMonsterPlayerControl#ClearMorph", this ); }

                if (UnityEngine.Component.op_Equality(this.morphRoot, null)) {
                    return;
                }
                for (var i = (this.morphRoot.childCount - 1) | 0; i >= 0; i = (i - 1) | 0) {
                    UnityEngine.MonoBehaviour.Destroy(this.morphRoot.GetChild(i).gameObject);
                }
            },
            /*FindMonsterPlayerControl.ClearMorph end.*/

            /*FindMonsterPlayerControl.Morph start.*/
            Morph: function (so) {
if ( TRACE ) { TRACE( "FindMonsterPlayerControl#Morph", this ); }

                if (so == null || UnityEngine.GameObject.op_Equality(so.prefab, null) || UnityEngine.Component.op_Equality(this.morphRoot, null)) {
                    return;
                }
                this.ClearMorph();
                var skin = UnityEngine.Object.Instantiate$3(UnityEngine.GameObject, so.prefab, this.morphRoot.position, this.transform.rotation, this.morphRoot);
                FindMonsterPlayerControl.MakeSkin(skin);
                // The costume's own animator (same parameters as the player's) now follows the movement.
                var skinAnimator = skin.GetComponentInChildren(UnityEngine.Animator);
                if (UnityEngine.Object.op_Implicit(skinAnimator)) {
                    skinAnimator.enabled = true;
                    this.character.animator = skinAnimator;
                }
                this.PlayPoof();
                if (UnityEngine.Object.op_Implicit(this.playerBase)) {
                    this.playerBase.SetActive(false);
                }
            },
            /*FindMonsterPlayerControl.Morph end.*/

            /*FindMonsterPlayerControl.ResetMorph start.*/
            ResetMorph: function () {
if ( TRACE ) { TRACE( "FindMonsterPlayerControl#ResetMorph", this ); }

                this.ClearMorph();
                this.PlayPoof();
                if (UnityEngine.Object.op_Implicit(this.playerBase)) {
                    this.playerBase.SetActive(true);
                }
                this.character.animator = this.baseAnimator;
            },
            /*FindMonsterPlayerControl.ResetMorph end.*/

            /*FindMonsterPlayerControl.BoostJump start.*/
            BoostJump: function () {
if ( TRACE ) { TRACE( "FindMonsterPlayerControl#BoostJump", this ); }

                if (this.jumpRoutine != null) {
                    this.StopCoroutine$2(this.jumpRoutine);
                }
                this.jumpRoutine = this.StartCoroutine$1(this.JumpRoutine());
            },
            /*FindMonsterPlayerControl.BoostJump end.*/

            /*FindMonsterPlayerControl.JumpRoutine start.*/
            JumpRoutine: function () {
if ( TRACE ) { TRACE( "FindMonsterPlayerControl#JumpRoutine", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    baseJump,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    baseJump = UnityEngine.Object.op_Implicit(this.playerSO) ? this.playerSO.JumpImpulse : this.character.jumpImpulse;
                                        this.character.jumpImpulse = baseJump * 2;
                                        $enumerator.current = new UnityEngine.WaitForSeconds(FindMonsterPlayerControl.BoostDuration);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.character.jumpImpulse = baseJump;
                                        this.jumpRoutine = null;

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*FindMonsterPlayerControl.JumpRoutine end.*/

            /*FindMonsterPlayerControl.BoostSpeed start.*/
            BoostSpeed: function () {
if ( TRACE ) { TRACE( "FindMonsterPlayerControl#BoostSpeed", this ); }

                if (this.speedRoutine != null) {
                    this.StopCoroutine$2(this.speedRoutine);
                }
                this.speedRoutine = this.StartCoroutine$1(this.SpeedRoutine());
            },
            /*FindMonsterPlayerControl.BoostSpeed end.*/

            /*FindMonsterPlayerControl.SpeedRoutine start.*/
            SpeedRoutine: function () {
if ( TRACE ) { TRACE( "FindMonsterPlayerControl#SpeedRoutine", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    baseSpeed,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    baseSpeed = UnityEngine.Object.op_Implicit(this.playerSO) ? this.playerSO.MaxSpeed : this.character.maxWalkSpeed;
                                        if (UnityEngine.Object.op_Implicit(this.trailSpeed)) {
                                            this.trailSpeed.gameObject.SetActive(true);
                                            this.trailSpeed.Play();
                                        }
                                        this.character.maxWalkSpeed = baseSpeed * 2;
                                        this.character.SetMoveAnimSpeed(2);
                                        $enumerator.current = new UnityEngine.WaitForSeconds(FindMonsterPlayerControl.BoostDuration);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    if (UnityEngine.Object.op_Implicit(this.trailSpeed)) {
                                            this.trailSpeed.gameObject.SetActive(false);
                                        }
                                        this.character.maxWalkSpeed = baseSpeed;
                                        this.character.SetMoveAnimSpeed(1);
                                        this.speedRoutine = null;

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*FindMonsterPlayerControl.SpeedRoutine end.*/


        }
    });
    /*FindMonsterPlayerControl end.*/

    /*FM3rdInput start.*/
    Bridge.define("FM3rdInput", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            followTarget: null,
            followDistance: 0,
            followMinDistance: 0,
            followMaxDistance: 0,
            maxPitch: 0,
            minPitch: 0,
            invertLook: false,
            lookSensitivity: null,
            autoReturnDelay: 0,
            autoReturnSpeed: 0,
            defaultPitch: 0,
            enableAutoReturn: false,
            forwardSpeedMultiplier: 0,
            backwardSpeedMultiplier: 0,
            planetTransform: null,
            cameraDistance: 0,
            cameraRadius: 0,
            cameraReturnSpeed: 0,
            currentDistance: 0,
            cam: null,
            lookArea: null,
            extraRoll: 0,
            LookAccumulated: 0,
            character: null,
            yaw: 0,
            pitch: 0,
            lastLookInputTime: 0,
            autoReturning: false,
            planetMode: false,
            planetForward: null,
            viewSet: false,
            turnClock: 0,
            turnDuration: 0,
            turnFromYaw: 0,
            turnToYaw: 0,
            turnFromPitch: 0,
            turnToPitch: 0
        },
        props: {
            IsTurning: {
                get: function () {
if ( TRACE ) { TRACE( "FM3rdInput#IsTurning#get", this ); }

                    return this.turnClock >= 0;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "FM3rdInput#init", this ); }

                this.lookSensitivity = new UnityEngine.Vector2();
                this.planetForward = new UnityEngine.Vector3();
                this.followDistance = 5.0;
                this.followMinDistance = 2.0;
                this.followMaxDistance = 10.0;
                this.maxPitch = 80.0;
                this.minPitch = -80.0;
                this.invertLook = true;
                this.lookSensitivity = new pc.Vec2( 1.5, 1.25 );
                this.autoReturnDelay = 1.0;
                this.autoReturnSpeed = 2.0;
                this.defaultPitch = 10.0;
                this.enableAutoReturn = true;
                this.forwardSpeedMultiplier = 1.0;
                this.backwardSpeedMultiplier = 0.0;
                this.cameraDistance = 11.0;
                this.cameraRadius = 0.1;
                this.cameraReturnSpeed = 12.0;
                this.currentDistance = -1;
                this.planetForward = new pc.Vec3( 0, 0, 1 );
                this.turnClock = -1;
            }
        },
        methods: {
            /*FM3rdInput.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "FM3rdInput#Awake", this ); }

                this.character = this.GetComponent(FMCharacter);
                if (UnityEngine.Component.op_Equality(this.cam, null)) {
                    this.cam = UnityEngine.Object.op_Implicit(this.character) && UnityEngine.Object.op_Implicit(this.character.Camera) ? this.character.Camera : UnityEngine.Camera.main;
                }
            },
            /*FM3rdInput.Awake end.*/

            /*FM3rdInput.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "FM3rdInput#Start", this ); }

                if (!this.viewSet) {
                    this.yaw = this.transform.eulerAngles.y;
                    this.pitch = this.defaultPitch;
                }
                this.UpdateCamera();
            },
            /*FM3rdInput.Start end.*/

            /*FM3rdInput.SetView start.*/
            SetView: function (newYaw, newPitch) {
if ( TRACE ) { TRACE( "FM3rdInput#SetView", this ); }

                this.yaw = newYaw;
                this.pitch = Math.max(this.minPitch, Math.min(newPitch, this.maxPitch));
                this.viewSet = true;
                this.autoReturning = false;
                this.lastLookInputTime = UnityEngine.Time.time;
                this.UpdateCamera();
            },
            /*FM3rdInput.SetView end.*/

            /*FM3rdInput.EnablePlanet start.*/
            EnablePlanet: function (newPlanetTransform, enable) {
if ( TRACE ) { TRACE( "FM3rdInput#EnablePlanet", this ); }

                this.planetTransform = newPlanetTransform;
            },
            /*FM3rdInput.EnablePlanet end.*/

            /*FM3rdInput.AddControlYawInput start.*/
            AddControlYawInput: function (value) {
if ( TRACE ) { TRACE( "FM3rdInput#AddControlYawInput", this ); }

                var $t;
                if (value === 0) {
                    return;
                }
                if (this.planetMode) {
                    this.planetForward = new pc.Quat().setFromAxisAngle( this.transform.up, value ).transformVector( this.planetForward );
                } else {
                    this.yaw = ($t = this.yaw + value + 180.0, $t - Math.floor($t / 360.0) * 360.0) - 180.0;
                }
                this.lastLookInputTime = UnityEngine.Time.time;
                this.autoReturning = false;
            },
            /*FM3rdInput.AddControlYawInput end.*/

            /*FM3rdInput.AddControlPitchInput start.*/
            AddControlPitchInput: function (value) {
if ( TRACE ) { TRACE( "FM3rdInput#AddControlPitchInput", this ); }

                if (value === 0) {
                    return;
                }
                if (this.invertLook) {
                    value = -value;
                }
                this.pitch = Math.max(this.minPitch, Math.min(this.pitch + value, this.maxPitch));
                this.lastLookInputTime = UnityEngine.Time.time;
                this.autoReturning = false;
            },
            /*FM3rdInput.AddControlPitchInput end.*/

            /*FM3rdInput.LookTowards start.*/
            LookTowards: function (point, duration) {
if ( TRACE ) { TRACE( "FM3rdInput#LookTowards", this ); }

                if (UnityEngine.GameObject.op_Equality(this.followTarget, null) || this.planetMode) {
                    return;
                }
                var d = point.$clone().sub( this.followTarget.transform.position );
                var flat = new pc.Vec3( d.x, 0, d.z );
                if (flat.lengthSq() < 0.0001) {
                    return;
                }
                this.turnFromYaw = this.yaw;
                this.turnFromPitch = this.pitch;
                this.turnToYaw = new pc.Quat().lookRotation( flat, pc.Vec3.UP ).getPositiveEulerAngles().y;
                // positive pitch looks down
                this.turnToPitch = Math.max(this.minPitch, Math.min(-Math.atan2(d.y, flat.length()) * UnityEngine.Mathf.Rad2Deg + this.defaultPitch, this.maxPitch));
                this.turnDuration = UnityEngine.Mathf.Max(0.01, duration);
                this.turnClock = 0;
                this.autoReturning = false;
            },
            /*FM3rdInput.LookTowards end.*/

            /*FM3rdInput.TurnTo start.*/
            TurnTo: function (newYaw, newPitch, duration) {
if ( TRACE ) { TRACE( "FM3rdInput#TurnTo", this ); }

                if (this.planetMode) {
                    return;
                }
                this.turnFromYaw = this.yaw;
                this.turnFromPitch = this.pitch;
                this.turnToYaw = newYaw;
                this.turnToPitch = Math.max(this.minPitch, Math.min(newPitch, this.maxPitch));
                this.turnDuration = UnityEngine.Mathf.Max(0.01, duration);
                this.turnClock = 0;
                this.autoReturning = false;
            },
            /*FM3rdInput.TurnTo end.*/

            /*FM3rdInput.UpdateTurn start.*/
            UpdateTurn: function () {
if ( TRACE ) { TRACE( "FM3rdInput#UpdateTurn", this ); }

                if (this.turnClock < 0) {
                    return;
                }
                this.turnClock += UnityEngine.Time.deltaTime;
                var t = Math.max(0, Math.min(1, this.turnClock / this.turnDuration));
                var e = t * t * (3 - 2 * t);
                this.yaw = UnityEngine.Mathf.LerpAngle(this.turnFromYaw, this.turnToYaw, e);
                this.pitch = pc.math.lerp(this.turnFromPitch, this.turnToPitch, e);
                // the player's look input and auto return wait until the turn is done
                this.lastLookInputTime = UnityEngine.Time.time;
                if (t >= 1) {
                    this.turnClock = -1;
                }
            },
            /*FM3rdInput.UpdateTurn end.*/

            /*FM3rdInput.ResetCameraToPlayerBack start.*/
            ResetCameraToPlayerBack: function () {
if ( TRACE ) { TRACE( "FM3rdInput#ResetCameraToPlayerBack", this ); }

                this.yaw = this.transform.eulerAngles.y;
                this.planetForward = this.transform.forward.$clone();
                this.pitch = this.defaultPitch;
                this.autoReturning = false;
                this.lastLookInputTime = UnityEngine.Time.time;
            },
            /*FM3rdInput.ResetCameraToPlayerBack end.*/

            /*FM3rdInput.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "FM3rdInput#LateUpdate", this ); }

                var onPlanet = UnityEngine.MonoBehaviour.op_Inequality(this.character, null) && this.character.IsOnPlanet;
                if (onPlanet !== this.planetMode) {
                    this.planetMode = onPlanet;
                    var f = UnityEngine.Object.op_Implicit(this.followTarget) ? this.followTarget.transform.forward.$clone() : this.transform.forward.$clone();
                    if (this.planetMode) {
                        this.planetForward = pc.Vec3.projectOnPlane( this.transform.forward, this.transform.up ).clone().normalize().$clone();
                        this.pitch = this.defaultPitch;
                    } else {
                        f = pc.Vec3.projectOnPlane( f, pc.Vec3.UP.clone() );
                        if (f.lengthSq() > 0.0001) {
                            this.yaw = new pc.Quat().lookRotation( f, pc.Vec3.UP ).getPositiveEulerAngles().y;
                        }
                    }
                }
                var look = UnityEngine.Object.op_Implicit(this.lookArea) ? this.lookArea.ConsumeDelta() : pc.Vec2.ZERO.clone();
                if (UnityEngine.MonoBehaviour.op_Equality(this.character, null) || this.character.InputEnabled) {
                    this.AddControlYawInput(look.x * this.lookSensitivity.x);
                    this.AddControlPitchInput(look.y * this.lookSensitivity.y);
                    this.LookAccumulated += Math.abs(look.x * this.lookSensitivity.x) + Math.abs(look.y * this.lookSensitivity.y);
                }
                this.HandleAutoReturn(look);
                this.UpdateTurn();
                this.UpdateCamera();
            },
            /*FM3rdInput.LateUpdate end.*/

            /*FM3rdInput.HandleAutoReturn start.*/
            HandleAutoReturn: function (look) {
if ( TRACE ) { TRACE( "FM3rdInput#HandleAutoReturn", this ); }

                if (!this.enableAutoReturn || UnityEngine.MonoBehaviour.op_Equality(this.character, null) || this.planetMode) {
                    return;
                }
                if (look.lengthSq() > 0.0001) {
                    this.lastLookInputTime = UnityEngine.Time.time;
                    this.autoReturning = false;
                    return;
                }
                if (this.character.speed < 0.1) {
                    this.autoReturning = false;
                    return;
                }
                if (UnityEngine.Time.time - this.lastLookInputTime >= this.autoReturnDelay) {
                    this.autoReturning = true;
                }
                if (!this.autoReturning) {
                    return;
                }

                var charFwd = pc.Vec3.projectOnPlane( this.transform.forward, pc.Vec3.UP.clone() ).clone().normalize().$clone();
                var camFwd = new pc.Quat().setFromEulerAngles_Unity( 0, this.yaw, 0 ).transformVector( new pc.Vec3( 0, 0, 1 ) );
                var multiplier = pc.math.lerp(this.backwardSpeedMultiplier, this.forwardSpeedMultiplier, (charFwd.dot( camFwd ) + 1.0) * 0.5);
                var s = this.autoReturnSpeed * multiplier * UnityEngine.Time.deltaTime;
                this.yaw = UnityEngine.Mathf.LerpAngle(this.yaw, this.transform.eulerAngles.y, s);
                this.pitch = pc.math.lerp(this.pitch, this.defaultPitch, s);
            },
            /*FM3rdInput.HandleAutoReturn end.*/

            /*FM3rdInput.UpdateCamera start.*/
            UpdateCamera: function () {
if ( TRACE ) { TRACE( "FM3rdInput#UpdateCamera", this ); }

                if (UnityEngine.GameObject.op_Equality(this.followTarget, null)) {
                    return;
                }
                var rotation = new UnityEngine.Quaternion();
                if (this.planetMode) {
                    var up = { v : this.transform.up.$clone() };
                    pc.Vec3.orthoNormalizeNearest( up.v, Bridge.ref(this, "planetForward").v );
                    rotation = new pc.Quat().lookRotation( this.planetForward, up.v ).clone().mul( new pc.Quat().setFromEulerAngles_Unity( this.pitch, 0, 0 ) );
                } else {
                    rotation = new pc.Quat().setFromEulerAngles_Unity( this.pitch, this.yaw, 0 );
                }
                this.followTarget.transform.rotation = rotation.$clone();
                if (UnityEngine.Component.op_Equality(this.cam, null)) {
                    return;
                }

                var pivot = this.followTarget.transform.position.$clone();
                var back = rotation.transformVector( new pc.Vec3( 0, 0, -1 ) );
                var distance = this.cameraDistance;
                // Never closer than followMinDistance: nearer, the camera ends up inside the character's head and the
                // character disappears (it is drawn from inside). A thin obstacle may then be between camera and player.
                var minDistance = UnityEngine.Mathf.Max(0.5, this.followMinDistance);
                var hits = UnityEngine.Physics.RaycastAll$2(pivot, back, this.cameraDistance + this.cameraRadius);
                for (var i = 0; i < hits.length; i = (i + 1) | 0) {
                    var c = hits[i].collider;
                    if (UnityEngine.Component.op_Equality(c, null) || c.isTrigger || c.transform.IsChildOf(this.transform)) {
                        continue;
                    }
                    distance = UnityEngine.Mathf.Min(distance, UnityEngine.Mathf.Max(minDistance, hits[i].distance - this.cameraRadius));
                }
                // Pulled in at once, eased back out (no popping when running past thin posts).
                if (this.currentDistance < 0 || distance < this.currentDistance) {
                    this.currentDistance = distance;
                } else {
                    this.currentDistance = UnityEngine.Mathf.MoveTowards(this.currentDistance, distance, this.cameraReturnSpeed * UnityEngine.Time.deltaTime);
                }
                this.cam.transform.position = pivot.$clone().add( back.$clone().clone().scale( this.currentDistance ) );
                // extraRoll: spin around the view axis (teleport transition), 0 normally
                this.cam.transform.rotation = this.extraRoll !== 0 ? rotation.clone().mul( new pc.Quat().setFromEulerAngles_Unity( 0, 0, this.extraRoll ) ) : rotation.$clone();
            },
            /*FM3rdInput.UpdateCamera end.*/


        }
    });
    /*FM3rdInput end.*/

    /*FMAudio start.*/
    Bridge.define("FMAudio", {
        fields: {
            clip: null,
            channel: 0,
            volume: 0
        },
        props: {
            IsEmpty: {
                get: function () {
if ( TRACE ) { TRACE( "FMAudio#IsEmpty#get", this ); }

                    return this.clip == null;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "FMAudio#init", this ); }

                this.volume = 1;
            }
        },
        methods: {
            /*FMAudio.Play start.*/
            Play: function () {
if ( TRACE ) { TRACE( "FMAudio#Play", this ); }

                PlayableAudio.Play(this.clip, this.volume);
            },
            /*FMAudio.Play end.*/

            /*FMAudio.PlayAtPosition start.*/
            PlayAtPosition: function (position) {
if ( TRACE ) { TRACE( "FMAudio#PlayAtPosition", this ); }

                PlayableAudio.Play(this.clip, this.volume);
            },
            /*FMAudio.PlayAtPosition end.*/


        }
    });
    /*FMAudio end.*/

    /*FMCharacter start.*/
    Bridge.define("FMCharacter", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                SpeedParam: null,
                GroundedParam: null,
                VerticalParam: null,
                MoveAnimSpeedParam: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "FMCharacter#init", this ); }

                    this.SpeedParam = "Speed";
                    this.GroundedParam = "Grounded";
                    this.VerticalParam = "VerticalSpeed";
                    this.MoveAnimSpeedParam = "MoveAnimSpeed";
                }
            },
            methods: {
                /*FMCharacter.Flat:static start.*/
                Flat: function (v) {
if ( TRACE ) { TRACE( "FMCharacter#Flat", this ); }

                    v.y = 0;
                    return v.$clone();
                },
                /*FMCharacter.Flat:static end.*/


            }
        },
        fields: {
            _rotationRate: 0,
            _maxWalkSpeed: 0,
            _maxAcceleration: 0,
            _brakingDecelerationWalking: 0,
            _airControl: 0,
            _jumpImpulse: 0,
            _gravity: null,
            _gravityScale: 0,
            _camera: null,
            planetTransform: null,
            animator: null,
            joystick: null,
            jumpSound: null,
            stepHeight: 0,
            wallNormalY: 0,
            wallHeights: null,
            controller: null,
            horizontalVelocity: null,
            runDirection: null,
            verticalSpeed: 0,
            grounded: false,
            jumpQueued: false,
            inputEnabled: false,
            isPlanet: false,
            planetRadius: 0,
            JumpCount: 0,
            DistanceMoved: 0
        },
        props: {
            maxWalkSpeed: {
                get: function () {
if ( TRACE ) { TRACE( "FMCharacter#maxWalkSpeed#get", this ); }

                    return this._maxWalkSpeed;
                },
                set: function (value) {
if ( TRACE ) { TRACE( "FMCharacter#maxWalkSpeed#set", this ); }

                    this._maxWalkSpeed = value;
                }
            },
            jumpImpulse: {
                get: function () {
if ( TRACE ) { TRACE( "FMCharacter#jumpImpulse#get", this ); }

                    return this._jumpImpulse;
                },
                set: function (value) {
if ( TRACE ) { TRACE( "FMCharacter#jumpImpulse#set", this ); }

                    this._jumpImpulse = value;
                }
            },
            speed: {
                get: function () {
if ( TRACE ) { TRACE( "FMCharacter#speed#get", this ); }

                    return this.horizontalVelocity.length();
                }
            },
            RotationRate: {
                get: function () {
if ( TRACE ) { TRACE( "FMCharacter#RotationRate#get", this ); }

                    return this._rotationRate;
                },
                set: function (value) {
if ( TRACE ) { TRACE( "FMCharacter#RotationRate#set", this ); }

                    this._rotationRate = value;
                }
            },
            MaxAcceleration: {
                get: function () {
if ( TRACE ) { TRACE( "FMCharacter#MaxAcceleration#get", this ); }

                    return this._maxAcceleration;
                }
            },
            BrakingDeceleration: {
                get: function () {
if ( TRACE ) { TRACE( "FMCharacter#BrakingDeceleration#get", this ); }

                    return this._brakingDecelerationWalking;
                }
            },
            AirControl: {
                get: function () {
if ( TRACE ) { TRACE( "FMCharacter#AirControl#get", this ); }

                    return this._airControl;
                }
            },
            Velocity: {
                get: function () {
if ( TRACE ) { TRACE( "FMCharacter#Velocity#get", this ); }

                    return this.horizontalVelocity.$clone().add( pc.Vec3.UP.clone().clone().scale( this.verticalSpeed ) );
                }
            },
            Camera: {
                get: function () {
if ( TRACE ) { TRACE( "FMCharacter#Camera#get", this ); }

                    return this._camera;
                }
            },
            InputEnabled: {
                get: function () {
if ( TRACE ) { TRACE( "FMCharacter#InputEnabled#get", this ); }

                    return this.inputEnabled;
                },
                set: function (value) {
if ( TRACE ) { TRACE( "FMCharacter#InputEnabled#set", this ); }

                    this.inputEnabled = value;
                    if (!value && UnityEngine.Object.op_Implicit(this.joystick)) {
                        this.joystick.ResetInput();
                    }
                }
            },
            IsOnPlanet: {
                get: function () {
if ( TRACE ) { TRACE( "FMCharacter#IsOnPlanet#get", this ); }

                    return this.isPlanet && UnityEngine.Component.op_Inequality(this.planetTransform, null);
                }
            },
            PlanetCenter: {
                get: function () {
if ( TRACE ) { TRACE( "FMCharacter#PlanetCenter#get", this ); }

                    return UnityEngine.Object.op_Implicit(this.planetTransform) ? this.planetTransform.position.$clone() : pc.Vec3.ZERO.clone();
                }
            },
            PlanetRadius: {
                get: function () {
if ( TRACE ) { TRACE( "FMCharacter#PlanetRadius#get", this ); }

                    return this.planetRadius;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "FMCharacter#init", this ); }

                this._gravity = new UnityEngine.Vector3();
                this.horizontalVelocity = new UnityEngine.Vector3();
                this.runDirection = new UnityEngine.Vector3();
                this._rotationRate = 1000;
                this._maxWalkSpeed = 5;
                this._maxAcceleration = 20;
                this._brakingDecelerationWalking = 20;
                this._airControl = 0.3;
                this._jumpImpulse = 5;
                this._gravity = new pc.Vec3( 0, -9.81, 0 );
                this._gravityScale = 2.5;
                this.stepHeight = 0.8;
                this.wallNormalY = 0.7;
                this.wallHeights = System.Array.init(3, 0, System.Single);
                this.inputEnabled = true;
            }
        },
        methods: {
            /*FMCharacter.IsGrounded start.*/
            IsGrounded: function () {
if ( TRACE ) { TRACE( "FMCharacter#IsGrounded", this ); }

                return this.grounded;
            },
            /*FMCharacter.IsGrounded end.*/

            /*FMCharacter.IsWalking start.*/
            IsWalking: function () {
if ( TRACE ) { TRACE( "FMCharacter#IsWalking", this ); }

                return this.grounded && this.horizontalVelocity.lengthSq() > 0.01;
            },
            /*FMCharacter.IsWalking end.*/

            /*FMCharacter.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "FMCharacter#Awake", this ); }

                this.controller = this.GetComponent(UnityEngine.CharacterController);
                if (UnityEngine.Component.op_Equality(this._camera, null)) {
                    this._camera = UnityEngine.Camera.main;
                }
            },
            /*FMCharacter.Awake end.*/

            /*FMCharacter.Jump start.*/
            Jump: function () {
if ( TRACE ) { TRACE( "FMCharacter#Jump", this ); }

                if (this.inputEnabled) {
                    this.jumpQueued = true;
                }
            },
            /*FMCharacter.Jump end.*/

            /*FMCharacter.EnablePlanet start.*/
            EnablePlanet: function (newPlanetTransform, enable) {
if ( TRACE ) { TRACE( "FMCharacter#EnablePlanet", this ); }

                this.planetTransform = newPlanetTransform;
                this.isPlanet = enable && UnityEngine.Component.op_Inequality(newPlanetTransform, null);
                if (this.isPlanet) {
                    this.planetRadius = 0;
                    var sphere = this.planetTransform.GetComponent(UnityEngine.SphereCollider);
                    if (UnityEngine.Object.op_Implicit(sphere) && !sphere.isTrigger) {
                        var s = this.planetTransform.lossyScale.$clone();
                        this.planetRadius = sphere.radius * UnityEngine.Mathf.Max(Math.abs(s.x), UnityEngine.Mathf.Max(Math.abs(s.y), Math.abs(s.z)));
                    }
                    if (this.planetRadius <= 0) {
                        this.planetRadius = pc.Vec3.distance( this.transform.position, this.planetTransform.position );
                    }
                }
                this.controller.enabled = !this.isPlanet;
                this.verticalSpeed = 0;
                this.grounded = false;
                if (!this.isPlanet) {
                    var f = pc.Vec3.projectOnPlane( this.transform.forward, pc.Vec3.UP.clone() );
                    if (f.lengthSq() > 0.0001) {
                        this.transform.rotation = new pc.Quat().lookRotation( f.clone().normalize(), pc.Vec3.UP.clone() );
                    }
                }
            },
            /*FMCharacter.EnablePlanet end.*/

            /*FMCharacter.GetPosition start.*/
            GetPosition: function () {
if ( TRACE ) { TRACE( "FMCharacter#GetPosition", this ); }

                return this.transform.position.$clone();
            },
            /*FMCharacter.GetPosition end.*/

            /*FMCharacter.SetPosition start.*/
            SetPosition: function (position) {
if ( TRACE ) { TRACE( "FMCharacter#SetPosition", this ); }

                this.controller.enabled = false;
                this.transform.position = position.$clone();
                this.controller.enabled = !this.isPlanet;
                this.verticalSpeed = 0;
                this.horizontalVelocity = pc.Vec3.ZERO.clone();
            },
            /*FMCharacter.SetPosition end.*/

            /*FMCharacter.SetRotation start.*/
            SetRotation: function (rotation) {
if ( TRACE ) { TRACE( "FMCharacter#SetRotation", this ); }

                this.transform.rotation = rotation.$clone();
            },
            /*FMCharacter.SetRotation end.*/

            /*FMCharacter.ReadMoveInput start.*/
            ReadMoveInput: function () {
if ( TRACE ) { TRACE( "FMCharacter#ReadMoveInput", this ); }

                if (!this.inputEnabled) {
                    return pc.Vec2.ZERO.clone();
                }
                var value = UnityEngine.Object.op_Implicit(this.joystick) ? this.joystick.Value.$clone() : pc.Vec2.ZERO.clone();
                if (value.lengthSq() < 0.0001) {
                    var h = 0, v = 0;
                    if (UnityEngine.Input.GetKey(UnityEngine.KeyCode.A) || UnityEngine.Input.GetKey(UnityEngine.KeyCode.LeftArrow)) {
                        h -= 1;
                    }
                    if (UnityEngine.Input.GetKey(UnityEngine.KeyCode.D) || UnityEngine.Input.GetKey(UnityEngine.KeyCode.RightArrow)) {
                        h += 1;
                    }
                    if (UnityEngine.Input.GetKey(UnityEngine.KeyCode.S) || UnityEngine.Input.GetKey(UnityEngine.KeyCode.DownArrow)) {
                        v -= 1;
                    }
                    if (UnityEngine.Input.GetKey(UnityEngine.KeyCode.W) || UnityEngine.Input.GetKey(UnityEngine.KeyCode.UpArrow)) {
                        v += 1;
                    }
                    value = pc.Vec2.lengthClamp( new pc.Vec2( h, v ), 1 );
                }
                return value.$clone();
            },
            /*FMCharacter.ReadMoveInput end.*/

            /*FMCharacter.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "FMCharacter#Update", this ); }

                var dt = UnityEngine.Time.deltaTime;
                if (dt <= 0) {
                    return;
                }
                if (this.inputEnabled && UnityEngine.Input.GetKeyDown(UnityEngine.KeyCode.Space)) {
                    this.jumpQueued = true;
                }

                var onPlanet = this.isPlanet && UnityEngine.Component.op_Inequality(this.planetTransform, null);
                var up = onPlanet ? this.GetPlanetUp() : pc.Vec3.UP.clone();

                // Camera-relative input on the plane under the character (the ground, or the planet's tangent plane).
                var input = this.ReadMoveInput();
                var forward = pc.Vec3.projectOnPlane( new pc.Vec3( 0, 0, 1 ), up ), right = new UnityEngine.Vector3();
                if (UnityEngine.Object.op_Implicit(this._camera)) {
                    forward = pc.Vec3.projectOnPlane( this._camera.transform.forward, up );
                    if (forward.lengthSq() < 0.0001) {
                        forward = pc.Vec3.projectOnPlane( this._camera.transform.up, up );
                    }
                }
                forward.normalize();
                right = new pc.Vec3().cross( up, forward );
                var moveDirection = pc.Vec3.clampMagnitude( forward.$clone().clone().scale( input.y ).add( right.$clone().clone().scale( input.x ) ), 1 );

                // Speed starts and stops at once. The run direction swings round to the input direction at _rotationRate
                // degrees per second (light inertia), also when starting from standing; the character faces that direction.
                if (moveDirection.lengthSq() > 0.0001) {
                    var target = moveDirection.clone().normalize().$clone();
                    // Starting from standing: begin from the way the character faces, so it turns round to the run direction too.
                    if (this.runDirection.lengthSq() < 0.0001) {
                        this.runDirection = this.transform.forward.$clone();
                    }
                    this.runDirection = pc.Vec3.projectOnPlane( this.runDirection, up );
                    if (this.runDirection.lengthSq() < 0.0001) {
                        this.runDirection = target.$clone();
                    }
                    this.runDirection.normalize();
                    // Turn around the up axis only (a U-turn would otherwise tilt the direction).
                    var angle = pc.Vec3.signedAngle( this.runDirection, target, up );
                    if (Math.abs(angle) > 179.5) {
                        angle = 180.0;
                    } // exact reverse: always swing the same way
                    var step = Math.max(-this._rotationRate * dt, Math.min(angle, this._rotationRate * dt));
                    this.runDirection = (new pc.Quat().setFromAxisAngle( up, step ).transformVector( this.runDirection )).clone().normalize().$clone();
                    this.horizontalVelocity = this.runDirection.$clone().clone().scale( (moveDirection.length() * this._maxWalkSpeed) );
                } else {
                    this.runDirection = pc.Vec3.ZERO.clone();
                    this.horizontalVelocity = pc.Vec3.ZERO.clone();
                }

                // Vertical (along up): jump and gravity
                var gravity = this._gravity.length() * this._gravityScale;
                if (this.grounded && this.verticalSpeed < 0) {
                    this.verticalSpeed = onPlanet ? 0.0 : -2.0;
                }
                if (this.jumpQueued && this.grounded) {
                    this.verticalSpeed = this._jumpImpulse;
                    this.JumpCount = (this.JumpCount + 1) | 0;
                    this.grounded = false;
                    if (this.jumpSound != null) {
                        this.jumpSound.Play();
                    }
                }
                this.jumpQueued = false;
                this.verticalSpeed -= gravity * dt;

                this.DistanceMoved += this.horizontalVelocity.length() * dt;
                if (onPlanet) {
                    this.MoveOnPlanet(dt);
                } else {
                    // Luna's CollisionFlags don't match Unity's ("& Above" holds on the ground, cancelling every jump) and its
                    // isGrounded stays false, so ground and ceiling come from the actual vertical motion: falling but held up
                    // (moved down less than half the expected step) = grounded; rising less than half = hit a ceiling.
                    var wasGrounded = this.grounded;
                    var start = this.transform.position.$clone();
                    // Luna's controller can walk straight through mesh walls (the hangar): stop at them ourselves
                    var step1 = this.ClipByWalls(this.horizontalVelocity.$clone().clone().scale( dt ));
                    var expected = this.verticalSpeed * dt;
                    this.controller.Move(step1.$clone().add( pc.Vec3.UP.clone().clone().scale( expected ) ));
                    var moved = this.transform.position.y - start.y;
                    this.grounded = this.controller.isGrounded || (this.verticalSpeed <= 0 && moved > expected * 0.5);
                    if (this.verticalSpeed > 0 && moved < expected * 0.5) {
                        this.verticalSpeed = 0;
                    }
                    // Luna ignores stepOffset: when walking on the ground is blocked, climb the step ourselves.
                    if (wasGrounded && this.verticalSpeed <= 0 && step1.lengthSq() > 1E-06 && FMCharacter.Flat(this.transform.position.$clone().sub( start )).length() < step1.length() * 0.5) {
                        if (this.StepUp(step1)) {
                            this.grounded = true;
                        }
                    }
                    // Luna's controller can slip into big boxes (hay bales): push it back out
                    SolidBox.PushOut(this.controller);
                }

                // Stand along up and face the run direction (turns together with the velocity)
                up = onPlanet ? this.GetPlanetUp() : pc.Vec3.UP.clone();
                var face = this.runDirection.lengthSq() > 0.0001 ? this.runDirection.$clone() : this.transform.forward.$clone();
                face = pc.Vec3.projectOnPlane( face, up );
                if (face.lengthSq() > 0.0001) {
                    this.transform.rotation = new pc.Quat().lookRotation( face.clone().normalize(), up );
                }

                if (UnityEngine.Object.op_Implicit(this.animator)) {
                    this.animator.SetFloat$1(FMCharacter.SpeedParam, this._maxWalkSpeed > 0 ? Math.max(0, Math.min(1, this.speed / this._maxWalkSpeed)) : 0);
                    this.animator.SetBool$1(FMCharacter.GroundedParam, this.grounded);
                    this.animator.SetFloat$1(FMCharacter.VerticalParam, this.verticalSpeed);
                }
            },
            /*FMCharacter.Update end.*/

            /*FMCharacter.ClipByWalls start.*/
            ClipByWalls: function (step) {
if ( TRACE ) { TRACE( "FMCharacter#ClipByWalls", this ); }

                var flat = FMCharacter.Flat(step.$clone());
                if (flat.lengthSq() < 1E-08 || UnityEngine.Component.op_Equality(this.controller, null)) {
                    return step.$clone();
                }
                var radius = this.controller.radius;
                var feet = this.transform.position.$clone().add( this.controller.center ).sub( pc.Vec3.UP.clone().clone().scale( (this.controller.height * 0.5) ) );
                this.wallHeights[0] = this.stepHeight + 0.15;
                this.wallHeights[1] = this.controller.height * 0.5;
                this.wallHeights[2] = this.controller.height - 0.3;
                for (var pass = 0; pass < 2; pass = (pass + 1) | 0) {
                    var len = flat.length();
                    if (len < 1E-05) {
                        break;
                    }
                    var dir = flat.$clone().scale( 1.0 / ( len ) );
                    var nearest = 3.40282347E+38;
                    var normal = pc.Vec3.ZERO.clone();
                    for (var h = 0; h < this.wallHeights.length; h = (h + 1) | 0) {
                        var hits = UnityEngine.Physics.RaycastAll$2(feet.$clone().add( pc.Vec3.UP.clone().clone().scale( this.wallHeights[h] ) ), dir, radius + len + 0.1);
                        for (var i = 0; i < hits.length; i = (i + 1) | 0) {
                            var c = hits[i].collider;
                            if (UnityEngine.Component.op_Equality(c, null) || c.isTrigger || c.transform.IsChildOf(this.transform)) {
                                continue;
                            }
                            if (hits[i].normal.y > this.wallNormalY) {
                                continue;
                            }
                            if (hits[i].distance < nearest) {
                                nearest = hits[i].distance;
                                normal = hits[i].normal.$clone();
                            }
                        }
                    }
                    if (nearest === 3.40282347E+38) {
                        break;
                    }
                    var n = FMCharacter.Flat(normal.$clone());
                    n = n.lengthSq() > 1E-06 ? n.clone().normalize().$clone() : dir.$clone().scale( -1 );
                    var free = UnityEngine.Mathf.Max(0.0, nearest - radius - 0.02);
                    // go up to the wall, then only along it
                    var toWall = dir.$clone().clone().scale( UnityEngine.Mathf.Min(len, free) );
                    var rest = flat.$clone().sub( toWall );
                    var into = rest.dot( n );
                    if (into < 0) {
                        rest = rest.$clone().sub( n.$clone().clone().scale( into ) );
                    }
                    flat = toWall.$clone().add( rest );
                }
                return new pc.Vec3( flat.x, step.y, flat.z );
            },
            /*FMCharacter.ClipByWalls end.*/

            /*FMCharacter.StepUp start.*/
            StepUp: function (step) {
if ( TRACE ) { TRACE( "FMCharacter#StepUp", this ); }

                var before = this.transform.position.$clone();
                this.controller.Move(pc.Vec3.UP.clone().clone().scale( this.stepHeight ));
                var rose = this.transform.position.y - before.y;
                if (rose > 0.01) {
                    var mid = this.transform.position.$clone();
                    this.controller.Move(step);
                    var across = FMCharacter.Flat(this.transform.position.$clone().sub( mid )).length();
                    var top = this.transform.position.$clone();
                    this.controller.Move(pc.Vec3.DOWN.clone().clone().scale( (rose + 0.05) ));
                    var landed = this.transform.position.y > top.y - rose - 0.04; // stopped by the step, not fallen back
                    if (across > step.length() * 0.5 && landed) {
                        return true;
                    }
                }
                this.controller.enabled = false;
                this.transform.position = before.$clone();
                this.controller.enabled = true;
                return false;
            },
            /*FMCharacter.StepUp end.*/

            /*FMCharacter.GetPlanetUp start.*/
            GetPlanetUp: function () {
if ( TRACE ) { TRACE( "FMCharacter#GetPlanetUp", this ); }

                var up = this.transform.position.$clone().sub( this.planetTransform.position );
                return up.lengthSq() > 0.0001 ? up.clone().normalize().$clone() : pc.Vec3.UP.clone();
            },
            /*FMCharacter.GetPlanetUp end.*/

            /*FMCharacter.MoveOnPlanet start.*/
            MoveOnPlanet: function (dt) {
if ( TRACE ) { TRACE( "FMCharacter#MoveOnPlanet", this ); }

                var center = this.planetTransform.position.$clone();
                var offset = this.transform.position.$clone().sub( center );
                var height = offset.length() - this.planetRadius;
                var moved = this.transform.position.$clone().add( this.horizontalVelocity.$clone().clone().scale( dt ) );
                var dir = (moved.$clone().sub( center )).clone().normalize().$clone();
                height += this.verticalSpeed * dt;
                this.grounded = false;
                if (height <= 0) {
                    height = 0;
                    if (this.verticalSpeed < 0) {
                        this.verticalSpeed = 0;
                    }
                    this.grounded = true;
                }
                this.transform.position = center.$clone().add( dir.$clone().clone().scale( (this.planetRadius + height) ) );
                // Carry the run direction over to the new tangent plane
                if (this.runDirection.lengthSq() > 0.0001) {
                    this.runDirection = pc.Vec3.projectOnPlane( this.runDirection, dir ).clone().normalize().$clone();
                }
            },
            /*FMCharacter.MoveOnPlanet end.*/

            /*FMCharacter.SetMoveAnimSpeed start.*/
            SetMoveAnimSpeed: function (value) {
if ( TRACE ) { TRACE( "FMCharacter#SetMoveAnimSpeed", this ); }

                if (UnityEngine.Object.op_Implicit(this.animator)) {
                    this.animator.SetFloat$1(FMCharacter.MoveAnimSpeedParam, value);
                }
            },
            /*FMCharacter.SetMoveAnimSpeed end.*/


        }
    });
    /*FMCharacter end.*/

    /*GameButton start.*/
    Bridge.define("GameButton", {
        inherits: [UnityEngine.UI.Button],
        fields: {
            background: null,
            icon: null,
            title: null,
            scale: null,
            pressAudio: null,
            targetScale: null
        },
        alias: [
            "OnPointerClick", "UnityEngine$EventSystems$IPointerClickHandler$OnPointerClick",
            "OnPointerDown", "UnityEngine$EventSystems$IPointerDownHandler$OnPointerDown",
            "OnPointerUp", "UnityEngine$EventSystems$IPointerUpHandler$OnPointerUp"
        ],
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "GameButton#init", this ); }

                this.scale = new UnityEngine.Vector3();
                this.targetScale = new UnityEngine.Vector3();
                this.scale = new pc.Vec3( 1.1, 1.1, 1.1 );
                this.targetScale = new pc.Vec3( 1, 1, 1 );
            }
        },
        methods: {
            /*GameButton.SetBackground start.*/
            SetBackground: function (sprite) {
if ( TRACE ) { TRACE( "GameButton#SetBackground", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.background, null)) {
                    this.background.overrideSprite = sprite;
                }
            },
            /*GameButton.SetBackground end.*/

            /*GameButton.SetIcon start.*/
            SetIcon: function (sprite) {
if ( TRACE ) { TRACE( "GameButton#SetIcon", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.icon, null)) {
                    this.icon.overrideSprite = sprite;
                }
            },
            /*GameButton.SetIcon end.*/

            /*GameButton.SetTitle start.*/
            SetTitle: function (text) {
if ( TRACE ) { TRACE( "GameButton#SetTitle", this ); }

                if (UnityEngine.MonoBehaviour.op_Inequality(this.title, null)) {
                    this.title.text = text;
                }
            },
            /*GameButton.SetTitle end.*/

            /*GameButton.OnPointerClick start.*/
            OnPointerClick: function (eventData) {
if ( TRACE ) { TRACE( "GameButton#OnPointerClick", this ); }

                UnityEngine.UI.Button.prototype.OnPointerClick.call(this, eventData);
                if (this.pressAudio != null && !this.pressAudio.IsEmpty) {
                    this.pressAudio.Play();
                } else {
                    PlayableAudio.PlayButtonClick();
                }
            },
            /*GameButton.OnPointerClick end.*/

            /*GameButton.OnPointerDown start.*/
            OnPointerDown: function (eventData) {
if ( TRACE ) { TRACE( "GameButton#OnPointerDown", this ); }

                UnityEngine.UI.Button.prototype.OnPointerDown.call(this, eventData);
                if (this.interactable) {
                    this.targetScale = this.scale.$clone();
                }
            },
            /*GameButton.OnPointerDown end.*/

            /*GameButton.OnPointerUp start.*/
            OnPointerUp: function (eventData) {
if ( TRACE ) { TRACE( "GameButton#OnPointerUp", this ); }

                UnityEngine.UI.Button.prototype.OnPointerUp.call(this, eventData);
                this.targetScale = new pc.Vec3( 1, 1, 1 );
            },
            /*GameButton.OnPointerUp end.*/

            /*GameButton.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "GameButton#OnDisable", this ); }

                UnityEngine.UI.Button.prototype.OnDisable.call(this);
                this.targetScale = new pc.Vec3( 1, 1, 1 );
                this.transform.localScale = new pc.Vec3( 1, 1, 1 );
            },
            /*GameButton.OnDisable end.*/

            /*GameButton.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "GameButton#Update", this ); }

                if (!pc.Vec3.equals( this.transform.localScale, this.targetScale )) {
                    this.transform.localScale = pc.Vec3.moveTowards( this.transform.localScale, this.targetScale, UnityEngine.Time.unscaledDeltaTime * 2.0 );
                }
            },
            /*GameButton.Update end.*/


        }
    });
    /*GameButton end.*/

    /*HiddenMonster start.*/
    Bridge.define("HiddenMonster", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            checkMark: null,
            claimFx: null,
            collectOnTouch: false,
            monsterSO: null,
            obtain: false,
            volume: null,
            hasVolume: false
        },
        props: {
            MonsterSo: {
                get: function () {
if ( TRACE ) { TRACE( "HiddenMonster#MonsterSo#get", this ); }

                    return this.monsterSO;
                }
            },
            CheckMark: {
                get: function () {
if ( TRACE ) { TRACE( "HiddenMonster#CheckMark#get", this ); }

                    return this.checkMark;
                }
            },
            ClaimFx: {
                get: function () {
if ( TRACE ) { TRACE( "HiddenMonster#ClaimFx#get", this ); }

                    return this.claimFx;
                }
            },
            Obtained: {
                get: function () {
if ( TRACE ) { TRACE( "HiddenMonster#Obtained#get", this ); }

                    return this.obtain;
                }
            },
            CanUnlock: {
                get: function () {
if ( TRACE ) { TRACE( "HiddenMonster#CanUnlock#get", this ); }

                    return this.enabled && this.hasVolume && !this.obtain && this.monsterSO != null;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "HiddenMonster#init", this ); }

                this.volume = new UnityEngine.Bounds();
                this.collectOnTouch = true;
            }
        },
        methods: {
            /*HiddenMonster.HorizontalDistance start.*/
            HorizontalDistance: function (p) {
if ( TRACE ) { TRACE( "HiddenMonster#HorizontalDistance", this ); }

                if (!this.hasVolume) {
                    var d = p.$clone().sub( this.transform.position );
                    d.y = 0;
                    return d.length();
                }
                var min = this.volume.min.$clone(), max = this.volume.max.$clone();
                var dx = p.x < min.x ? min.x - p.x : p.x > max.x ? p.x - max.x : 0;
                var dz = p.z < min.z ? min.z - p.z : p.z > max.z ? p.z - max.z : 0;
                return Math.sqrt(dx * dx + dz * dz);
            },
            /*HiddenMonster.HorizontalDistance end.*/

            /*HiddenMonster.HeightOffset start.*/
            HeightOffset: function (p) {
if ( TRACE ) { TRACE( "HiddenMonster#HeightOffset", this ); }

                if (!this.hasVolume) {
                    return p.y - this.transform.position.y;
                }
                var min = this.volume.min.$clone(), max = this.volume.max.$clone();
                if (p.y < min.y) {
                    return p.y - min.y;
                }
                if (p.y > max.y) {
                    return p.y - max.y;
                }
                return 0;
            },
            /*HiddenMonster.HeightOffset end.*/

            /*HiddenMonster.Unlock start.*/
            Unlock: function () {
if ( TRACE ) { TRACE( "HiddenMonster#Unlock", this ); }

                if (!this.CanUnlock) {
                    return;
                }
                this.Collect();
            },
            /*HiddenMonster.Unlock end.*/

            /*HiddenMonster.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "HiddenMonster#Awake", this ); }

                if (UnityEngine.Object.op_Implicit(this.checkMark)) {
                    this.checkMark.SetActive(false);
                }
            },
            /*HiddenMonster.Awake end.*/

            /*HiddenMonster.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "HiddenMonster#Start", this ); }

                var manager = FindMonsterManager.Instance;
                this.monsterSO = UnityEngine.Object.op_Implicit(manager) && UnityEngine.Object.op_Implicit(manager.Database) ? manager.Database.GetMonster(this.gameObject.name) : null;
                // HiddenCharacter31..39 have no MonsterSO in the database (as in the source game): they stay as decoration.
                if (this.monsterSO == null) {
                    var trigger = this.GetComponent(UnityEngine.Collider);
                    if (UnityEngine.Object.op_Implicit(trigger) && trigger.isTrigger) {
                        trigger.enabled = false;
                    }
                    this.enabled = false;
                    return;
                }
                this.obtain = this.monsterSO != null && this.monsterSO.IsOwn;
                if (UnityEngine.Object.op_Implicit(this.checkMark)) {
                    this.checkMark.SetActive(this.obtain);
                }

                var c = this.GetComponent(UnityEngine.Collider);
                if (UnityEngine.Object.op_Implicit(c)) {
                    this.volume = this.ComputeVolume(c);
                    this.hasVolume = true;
                    c.enabled = false;
                }
                if (UnityEngine.Object.op_Implicit(manager)) {
                    manager.Register(this);
                }
            },
            /*HiddenMonster.Start end.*/

            /*HiddenMonster.ComputeVolume start.*/
            ComputeVolume: function (c) {
if ( TRACE ) { TRACE( "HiddenMonster#ComputeVolume", this ); }

                var box = Bridge.as(c, UnityEngine.BoxCollider);
                if (UnityEngine.Component.op_Equality(box, null)) {
                    return new pc.BoundingBox( c.bounds.center.$clone(), c.bounds.halfExtents.$clone().scale( 2 ).$clone().scale( 0.5 ) );
                }
                var e = box.size.$clone().clone().scale( 0.5 );
                var first = this.transform.TransformPoint$1(box.center.$clone().sub( e ));
                var b = new pc.BoundingBox( first.$clone(), pc.Vec3.ZERO.clone().scale( 0.5 ) );
                for (var i = 1; i < 8; i = (i + 1) | 0) {
                    var corner = new pc.Vec3( (i & 1) === 0 ? -e.x : e.x, (i & 2) === 0 ? -e.y : e.y, (i & 4) === 0 ? -e.z : e.z );
                    b.expandToPoint( this.transform.TransformPoint$1(box.center.$clone().add( corner )) );
                }
                return b;
            },
            /*HiddenMonster.ComputeVolume end.*/

            /*HiddenMonster.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "HiddenMonster#Update", this ); }

                if (this.obtain || !this.hasVolume || this.monsterSO == null) {
                    return;
                }
                // Another copy of the same morph was found: this one is marked found too, without counting again.
                if (this.monsterSO.IsOwn) {
                    this.obtain = true;
                    if (UnityEngine.Object.op_Implicit(this.checkMark)) {
                        this.checkMark.SetActive(true);
                    }
                    return;
                }
                if (!this.collectOnTouch) {
                    return;
                }
                var manager = FindMonsterManager.Instance;
                if (UnityEngine.MonoBehaviour.op_Equality(manager, null) || UnityEngine.Component.op_Equality(manager.PlayerTransform, null)) {
                    return;
                }
                var p = manager.PlayerTransform.position.$clone();
                var b = new pc.BoundingBox( this.volume.center.$clone(), this.volume.halfExtents.$clone().scale( 2 ).$clone().add( manager.PlayerTouchSize ).scale( 0.5 ) );
                if (b.containsPoint( p.$clone() ) || b.containsPoint( p.$clone().add( manager.PlayerTransform.up ) )) {
                    this.Collect();
                }
            },
            /*HiddenMonster.Update end.*/

            /*HiddenMonster.Collect start.*/
            Collect: function () {
if ( TRACE ) { TRACE( "HiddenMonster#Collect", this ); }

                this.obtain = true;
                this.monsterSO.Obtain();
                if (UnityEngine.Object.op_Implicit(this.claimFx)) {
                    this.claimFx.Play();
                }
                if (UnityEngine.Object.op_Implicit(this.checkMark)) {
                    this.checkMark.SetActive(true);
                }
                FindMonsterManager.Instance.OnMonsterCollected(this);
            },
            /*HiddenMonster.Collect end.*/


        }
    });
    /*HiddenMonster end.*/

    /*PlayableFrame start.*/
    Bridge.define("PlayableFrame", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                OpenCount: 0
            }
        },
        fields: {
            popRoot: null,
            popDuration: 0,
            counted: false,
            popTime: 0
        },
        props: {
            IsOpen: {
                get: function () {
if ( TRACE ) { TRACE( "PlayableFrame#IsOpen#get", this ); }

                    return this.gameObject.activeSelf;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PlayableFrame#init", this ); }

                this.popDuration = 0.25;
                this.popTime = -1;
            }
        },
        methods: {
            /*PlayableFrame.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "PlayableFrame#Awake", this ); }

                if (UnityEngine.Component.op_Equality(this.popRoot, null)) {
                    this.popRoot = this.transform.Find("Root");
                }
            },
            /*PlayableFrame.Awake end.*/

            /*PlayableFrame.Show start.*/
            Show: function () {
if ( TRACE ) { TRACE( "PlayableFrame#Show", this ); }

                this.gameObject.SetActive(true);
                this.transform.SetAsLastSibling();
                if (!this.counted) {
                    this.counted = true;
                    PlayableFrame.OpenCount = (PlayableFrame.OpenCount + 1) | 0;
                }
                this.popTime = 0;
                if (UnityEngine.Object.op_Implicit(this.popRoot)) {
                    this.popRoot.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( 0.6 );
                }
                this.OnShow();
            },
            /*PlayableFrame.Show end.*/

            /*PlayableFrame.Hide start.*/
            Hide: function () {
if ( TRACE ) { TRACE( "PlayableFrame#Hide", this ); }

                if (this.counted) {
                    this.counted = false;
                    PlayableFrame.OpenCount = (PlayableFrame.OpenCount - 1) | 0;
                }
                this.OnHide();
                this.gameObject.SetActive(false);
            },
            /*PlayableFrame.Hide end.*/

            /*PlayableFrame.OnShow start.*/
            OnShow: function () {
if ( TRACE ) { TRACE( "PlayableFrame#OnShow", this ); }
 },
            /*PlayableFrame.OnShow end.*/

            /*PlayableFrame.OnHide start.*/
            OnHide: function () {
if ( TRACE ) { TRACE( "PlayableFrame#OnHide", this ); }
 },
            /*PlayableFrame.OnHide end.*/

            /*PlayableFrame.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "PlayableFrame#OnDisable", this ); }

                if (this.counted) {
                    this.counted = false;
                    PlayableFrame.OpenCount = (PlayableFrame.OpenCount - 1) | 0;
                }
                if (UnityEngine.Object.op_Implicit(this.popRoot)) {
                    this.popRoot.localScale = new pc.Vec3( 1, 1, 1 );
                }
            },
            /*PlayableFrame.OnDisable end.*/

            /*PlayableFrame.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "PlayableFrame#Update", this ); }

                if (this.popTime < 0 || UnityEngine.Component.op_Equality(this.popRoot, null)) {
                    return;
                }
                this.popTime += UnityEngine.Time.unscaledDeltaTime;
                var t = Math.max(0, Math.min(1, this.popTime / this.popDuration));
                // OutBack
                var c1 = 1.70158, c3 = 2.70158;
                var e = 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
                this.popRoot.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( UnityEngine.Mathf.LerpUnclamped(0.6, 1.0, e) );
                if (t >= 1) {
                    this.popTime = -1;
                }
            },
            /*PlayableFrame.Update end.*/


        }
    });
    /*PlayableFrame end.*/

    /*HideButton start.*/
    Bridge.define("HideButton", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            button: null,
            frame: null
        },
        methods: {
            /*HideButton.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "HideButton#Awake", this ); }

                this.button = this.GetComponent(UnityEngine.UI.Button);
                this.frame = this.GetComponentInParent(PlayableFrame);
                if (UnityEngine.Object.op_Implicit(this.button)) {
                    this.button.onClick.AddListener(Bridge.fn.cacheBind(this, this.Hide));
                }
            },
            /*HideButton.Awake end.*/

            /*HideButton.Hide start.*/
            Hide: function () {
if ( TRACE ) { TRACE( "HideButton#Hide", this ); }

                if (UnityEngine.Object.op_Implicit(this.frame)) {
                    this.frame.Hide();
                }
            },
            /*HideButton.Hide end.*/


        }
    });
    /*HideButton end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    Bridge.define("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", {
        inherits: [UnityEngine.MonoBehaviour]
    });
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    /*JumpButton start.*/
    Bridge.define("JumpButton", {
        inherits: [UnityEngine.MonoBehaviour,UnityEngine.EventSystems.IPointerDownHandler],
        fields: {
            character: null
        },
        alias: ["OnPointerDown", "UnityEngine$EventSystems$IPointerDownHandler$OnPointerDown"],
        methods: {
            /*JumpButton.OnPointerDown start.*/
            OnPointerDown: function (eventData) {
if ( TRACE ) { TRACE( "JumpButton#OnPointerDown", this ); }

                if (UnityEngine.Object.op_Implicit(this.character)) {
                    this.character.Jump();
                }
            },
            /*JumpButton.OnPointerDown end.*/


        }
    });
    /*JumpButton end.*/

    /*LunaController start.*/
    Bridge.define("LunaController", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Instance: null
            },
            methods: {
                /*LunaController.PatchMeshColliderUV:static start.*/
                PatchMeshColliderUV: function () {
if ( TRACE ) { TRACE( "LunaController#PatchMeshColliderUV", this ); }

                    eval("(function(){\n            var cols=UnityEngine.Object.FindObjectsOfType(UnityEngine.MeshCollider);\n            for(var i=0;i<cols.length;i++){\n                var w=cols[i].sharedMesh; if(!w)continue;\n                for(var k in w){\n                    var v; try{v=w[k];}catch(e){continue;}\n                    if(!v||typeof v!=='object')continue;\n                    var p=v; while(p&&!Object.prototype.hasOwnProperty.call(p,'getUVInTriangle'))p=Object.getPrototypeOf(p);\n                    if(!p)continue;\n                    if(p.__uvPatched)return;\n                    var orig=p.getUVInTriangle;\n                    p.getUVInTriangle=function(e,t){try{return orig.call(this,e,t);}catch(x){try{return orig.call(this,0,t);}catch(y){return orig.call(this,0,0);}}};\n                    p.__uvPatched=true; return;\n                }\n            }\n        })();");
                },
                /*LunaController.PatchMeshColliderUV:static end.*/

                /*LunaController.Rewarded:static start.*/
                Rewarded: function (onReward) {
if ( TRACE ) { TRACE( "LunaController#Rewarded", this ); }

                    if (!Bridge.staticEquals(onReward, null)) {
                        onReward();
                    }
                },
                /*LunaController.Rewarded:static end.*/


            }
        },
        fields: {
            LimitTimePlay: false,
            TimePlay: 0,
            TypeMorph1: 0,
            TypeMorph2: 0,
            TypeMorph3: 0,
            LimitClick: false,
            MaxClick: 0,
            BGM: null,
            clicks: 0,
            musicSource: null,
            musicVolume: 0,
            CTA: null,
            endUI: null,
            endCard: null,
            ended: false,
            gameEndedSent: false
        },
        props: {
            Clicks: {
                get: function () {
if ( TRACE ) { TRACE( "LunaController#Clicks#get", this ); }

                    return this.clicks;
                }
            },
            Ended: {
                get: function () {
if ( TRACE ) { TRACE( "LunaController#Ended#get", this ); }

                    return this.ended;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "LunaController#init", this ); }

                this.TimePlay = 60;
                this.TypeMorph1 = 0;
                this.TypeMorph2 = 1;
                this.TypeMorph3 = 2;
                this.LimitClick = false;
                this.MaxClick = 30;
                this.musicVolume = 0.68;
                this.CTA = new (System.Collections.Generic.List$1(UnityEngine.UI.Button)).ctor();
            }
        },
        methods: {
            /*LunaController.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "LunaController#Awake", this ); }

                LunaController.Instance = this;
                LunaController.PatchMeshColliderUV();
            },
            /*LunaController.Awake end.*/

            /*LunaController.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "LunaController#Start", this ); }

                var $t;
                if (UnityEngine.Object.op_Implicit(this.BGM) && UnityEngine.Object.op_Implicit(this.musicSource)) {
                    this.musicSource.clip = this.BGM;
                    this.musicSource.loop = true;
                    this.musicSource.volume = this.musicVolume;
                    this.musicSource.Play();
                }
                $t = Bridge.getEnumerator(this.CTA);
                try {
                    while ($t.moveNext()) {
                        var b = $t.Current;
                        if (UnityEngine.Object.op_Implicit(b)) {
                            b.onClick.AddListener(Bridge.fn.cacheBind(this, this.ClickCTA));
                        }
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
                if (UnityEngine.Object.op_Implicit(this.endUI)) {
                    this.endUI.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.endCard)) {
                    this.endCard.SetActive(false);
                }
                this.StartCoroutine$1(this.EndAfterTime());
            },
            /*LunaController.Start end.*/

            /*LunaController.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "LunaController#OnDestroy", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(LunaController.Instance, this)) {
                    LunaController.Instance = null;
                }
            },
            /*LunaController.OnDestroy end.*/

            /*LunaController.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "LunaController#Update", this ); }

                if (!this.LimitClick || this.ended) {
                    return;
                }
                if (!UnityEngine.Input.GetMouseButtonDown(0)) {
                    return;
                }
                this.clicks = (this.clicks + 1) | 0;
                if (this.clicks >= this.MaxClick) {
                    this.ShowEndCard();
                }
            },
            /*LunaController.Update end.*/

            /*LunaController.SendGameEnded start.*/
            SendGameEnded: function () {
if ( TRACE ) { TRACE( "LunaController#SendGameEnded", this ); }

                if (this.gameEndedSent) {
                    return;
                }
                this.gameEndedSent = true;
                Luna.Unity.LifeCycle.GameEnded();
            },
            /*LunaController.SendGameEnded end.*/

            /*LunaController.ShowEndUI start.*/
            ShowEndUI: function () {
if ( TRACE ) { TRACE( "LunaController#ShowEndUI", this ); }

                this.ended = true;
                if (UnityEngine.Object.op_Implicit(this.endUI)) {
                    this.endUI.SetActive(true);
                }
                if (UnityEngine.Object.op_Implicit(this.endCard)) {
                    this.endCard.SetActive(true);
                }
            },
            /*LunaController.ShowEndUI end.*/

            /*LunaController.ShowEndCard start.*/
            ShowEndCard: function () {
if ( TRACE ) { TRACE( "LunaController#ShowEndCard", this ); }

                this.ended = true;
                if (UnityEngine.Object.op_Implicit(this.endCard)) {
                    this.endCard.SetActive(true);
                }
            },
            /*LunaController.ShowEndCard end.*/

            /*LunaController.ClickCTA start.*/
            ClickCTA: function () {
if ( TRACE ) { TRACE( "LunaController#ClickCTA", this ); }

                Luna.Unity.Playable.InstallFullGame();
            },
            /*LunaController.ClickCTA end.*/

            /*LunaController.EndAfterTime start.*/
            EndAfterTime: function () {
if ( TRACE ) { TRACE( "LunaController#EndAfterTime", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(this.TimePlay);
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    this.SendGameEnded();
                                        if (this.LimitTimePlay && !this.ended) {
                                            this.ShowEndUI();
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*LunaController.EndAfterTime end.*/


        }
    });
    /*LunaController end.*/

    /*OpenFrameButton start.*/
    Bridge.define("OpenFrameButton", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            frame: null
        },
        methods: {
            /*OpenFrameButton.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "OpenFrameButton#Awake", this ); }

                var button = this.GetComponent(UnityEngine.UI.Button);
                if (UnityEngine.Object.op_Implicit(button)) {
                    button.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnClick));
                }
            },
            /*OpenFrameButton.Awake end.*/

            /*OpenFrameButton.OnClick start.*/
            OnClick: function () {
if ( TRACE ) { TRACE( "OpenFrameButton#OnClick", this ); }

                if (UnityEngine.Object.op_Implicit(this.frame)) {
                    this.frame.Show();
                }
            },
            /*OpenFrameButton.OnClick end.*/


        }
    });
    /*OpenFrameButton end.*/

    /*MonsterItemView start.*/
    Bridge.define("MonsterItemView", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            icon: null,
            displayName: null,
            button: null,
            onMorph: null,
            Model: null
        },
        methods: {
            /*MonsterItemView.SetModel start.*/
            SetModel: function (model) {
if ( TRACE ) { TRACE( "MonsterItemView#SetModel", this ); }

                this.Model = model;
                this.UpdateUI();
            },
            /*MonsterItemView.SetModel end.*/

            /*MonsterItemView.UpdateUI start.*/
            UpdateUI: function () {
if ( TRACE ) { TRACE( "MonsterItemView#UpdateUI", this ); }

                if (this.Model == null) {
                    return;
                }
                if (UnityEngine.Object.op_Implicit(this.button)) {
                    this.button.gameObject.SetActive(this.Model.IsOwn);
                }
                if (UnityEngine.Object.op_Implicit(this.displayName)) {
                    this.displayName.text = this.Model.displayName;
                }
                if (UnityEngine.Object.op_Implicit(this.icon)) {
                    this.icon.sprite = this.Model.icon;
                    this.icon.color = this.Model.IsOwn ? new pc.Color( 1, 1, 1, 1 ) : new pc.Color( 0, 0, 0, 1 );
                }
            },
            /*MonsterItemView.UpdateUI end.*/

            /*MonsterItemView.Morph start.*/
            Morph: function () {
if ( TRACE ) { TRACE( "MonsterItemView#Morph", this ); }

                if (!Bridge.staticEquals(this.onMorph, null) && this.Model != null) {
                    this.onMorph(this.Model);
                }
            },
            /*MonsterItemView.Morph end.*/


        }
    });
    /*MonsterItemView end.*/

    /*MonsterProgressBar start.*/
    Bridge.define("MonsterProgressBar", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            countSceneMonsters: false,
            startFound: 0,
            total: 0,
            fill: null,
            countText: null,
            icon: null,
            fillSpeed: 0,
            found: 0,
            shown: 0,
            bump: 0
        },
        props: {
            Found: {
                get: function () {
if ( TRACE ) { TRACE( "MonsterProgressBar#Found#get", this ); }

                    return this.found;
                }
            },
            Total: {
                get: function () {
if ( TRACE ) { TRACE( "MonsterProgressBar#Total#get", this ); }

                    return this.total;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MonsterProgressBar#init", this ); }

                this.countSceneMonsters = true;
                this.startFound = 0;
                this.total = 39;
                this.fillSpeed = 1.5;
                this.bump = -1;
            }
        },
        methods: {
            /*MonsterProgressBar.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "MonsterProgressBar#Awake", this ); }

                FindMonsterEvent.addMonsterFound(Bridge.fn.cacheBind(this, this.OnMonsterFound));
                this.Init();
            },
            /*MonsterProgressBar.Awake end.*/

            /*MonsterProgressBar.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "MonsterProgressBar#Start", this ); }

                // FindMonsterManager is set up in its Awake; read the real count once everything exists
                if (this.countSceneMonsters) {
                    this.Init();
                }
            },
            /*MonsterProgressBar.Start end.*/

            /*MonsterProgressBar.Init start.*/
            Init: function () {
if ( TRACE ) { TRACE( "MonsterProgressBar#Init", this ); }

                if (this.countSceneMonsters && UnityEngine.Object.op_Implicit(FindMonsterManager.Instance)) {
                    this.total = FindMonsterManager.Instance.Total;
                    this.startFound = 0;
                }
                this.found = Math.max(0, Math.min(((this.startFound + (UnityEngine.Object.op_Implicit(FindMonsterManager.Instance) ? FindMonsterManager.Instance.Collected : 0)) | 0), this.total));
                this.shown = this.total > 0 ? this.found / this.total : 0;
                this.Refresh();
            },
            /*MonsterProgressBar.Init end.*/

            /*MonsterProgressBar.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "MonsterProgressBar#OnDestroy", this ); }

                FindMonsterEvent.removeMonsterFound(Bridge.fn.cacheBind(this, this.OnMonsterFound));
            },
            /*MonsterProgressBar.OnDestroy end.*/

            /*MonsterProgressBar.OnMonsterFound start.*/
            OnMonsterFound: function (so) {
if ( TRACE ) { TRACE( "MonsterProgressBar#OnMonsterFound", this ); }

                if (this.found >= this.total) {
                    return;
                }
                this.found = (this.found + 1) | 0;
                this.bump = 0;
                this.Refresh();
            },
            /*MonsterProgressBar.OnMonsterFound end.*/

            /*MonsterProgressBar.Refresh start.*/
            Refresh: function () {
if ( TRACE ) { TRACE( "MonsterProgressBar#Refresh", this ); }

                if (UnityEngine.Object.op_Implicit(this.countText)) {
                    this.countText.text = this.found + "/" + this.total;
                }
                if (UnityEngine.Object.op_Implicit(this.fill)) {
                    this.fill.fillAmount = this.shown;
                }
            },
            /*MonsterProgressBar.Refresh end.*/

            /*MonsterProgressBar.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MonsterProgressBar#Update", this ); }

                var target = this.total > 0 ? this.found / this.total : 0;
                if (!UnityEngine.Mathf.Approximately(this.shown, target)) {
                    this.shown = UnityEngine.Mathf.MoveTowards(this.shown, target, this.fillSpeed * UnityEngine.Time.unscaledDeltaTime * 0.2);
                    if (UnityEngine.Object.op_Implicit(this.fill)) {
                        this.fill.fillAmount = this.shown;
                    }
                }
                // Icon bump when the count goes up
                if (this.bump >= 0 && UnityEngine.Object.op_Implicit(this.icon)) {
                    this.bump += UnityEngine.Time.unscaledDeltaTime;
                    var k = Math.max(0, Math.min(1, this.bump / 0.4));
                    this.icon.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (1 + Math.sin(k * UnityEngine.Mathf.PI) * 0.3) );
                    if (k >= 1) {
                        this.bump = -1;
                        this.icon.localScale = new pc.Vec3( 1, 1, 1 );
                    }
                }
            },
            /*MonsterProgressBar.Update end.*/


        }
    });
    /*MonsterProgressBar end.*/

    /*MonsterSO start.*/
    Bridge.define("MonsterSO", {
        inherits: [UnityEngine.ScriptableObject],
        fields: {
            id: null,
            displayName: null,
            icon: null,
            prefab: null,
            rarity: null,
            rarityColor: null,
            isOwn: false
        },
        props: {
            IsOwn: {
                get: function () {
if ( TRACE ) { TRACE( "MonsterSO#IsOwn#get", this ); }

                    return this.isOwn;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MonsterSO#init", this ); }

                this.rarityColor = new UnityEngine.Color();
                this.rarity = "Epic";
                this.rarityColor = new pc.Color( 1.0, 0.2, 1.0, 1.0 );
            }
        },
        methods: {
            /*MonsterSO.Obtain start.*/
            Obtain: function () {
if ( TRACE ) { TRACE( "MonsterSO#Obtain", this ); }

                this.isOwn = true;
            },
            /*MonsterSO.Obtain end.*/

            /*MonsterSO.ResetData start.*/
            ResetData: function () {
if ( TRACE ) { TRACE( "MonsterSO#ResetData", this ); }

                this.isOwn = false;
            },
            /*MonsterSO.ResetData end.*/


        }
    });
    /*MonsterSO end.*/

    /*MorphHuntStory start.*/
    Bridge.define("MorphHuntStory", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Instance: null
            },
            methods: {
                /*MorphHuntStory.SetMorph:static start.*/
                SetMorph: function (spot, so) {
if ( TRACE ) { TRACE( "MorphHuntStory#SetMorph", this ); }

                    if (UnityEngine.MonoBehaviour.op_Equality(spot, null) || so == null || UnityEngine.GameObject.op_Equality(so.prefab, null)) {
                        return;
                    }
                    if (Bridge.referenceEquals(spot.gameObject.name, so.id)) {
                        return;
                    } // already this morph in the scene
                    spot.gameObject.name = so.id;
                    var view = spot.transform.Find("View");
                    if (UnityEngine.Component.op_Equality(view, null)) {
                        view = spot.transform;
                    }
                    for (var i = (view.childCount - 1) | 0; i >= 0; i = (i - 1) | 0) {
                        var old = view.GetChild(i).gameObject;
                        old.SetActive(false);
                        UnityEngine.MonoBehaviour.Destroy(old);
                    }
                    var model = UnityEngine.Object.Instantiate(UnityEngine.GameObject, so.prefab, view);
                    model.transform.localPosition = pc.Vec3.ZERO.clone();
                    model.transform.localRotation = pc.Quat.IDENTITY.clone();
                    var animator = model.GetComponent(UnityEngine.Animator);
                    if (UnityEngine.Object.op_Implicit(animator)) {
                        animator.enabled = false;
                    }

                    // trigger box around the new model (local space of the spot)
                    var box = spot.GetComponent(UnityEngine.BoxCollider);
                    var renderers = model.GetComponentsInChildren(UnityEngine.Renderer);
                    if (UnityEngine.Component.op_Equality(box, null) || renderers.length === 0) {
                        return;
                    }
                    var b = new pc.BoundingBox( spot.transform.InverseTransformPoint(renderers[0].bounds.center), pc.Vec3.ZERO.clone().scale( 0.5 ) );
                    for (var i1 = 0; i1 < renderers.length; i1 = (i1 + 1) | 0) {
                        var rb = renderers[i1].bounds;
                        b.expandToPoint( spot.transform.InverseTransformPoint(rb.min) );
                        b.expandToPoint( spot.transform.InverseTransformPoint(rb.max) );
                    }
                    box.center = b.center.$clone();
                    box.size = new pc.Vec3( UnityEngine.Mathf.Max(3.0, b.halfExtents.$clone().scale( 2 ).x + 1.0), UnityEngine.Mathf.Max(4.0, b.halfExtents.$clone().scale( 2 ).y + 1.0), UnityEngine.Mathf.Max(3.0, b.halfExtents.$clone().scale( 2 ).z + 1.0) );
                },
                /*MorphHuntStory.SetMorph:static end.*/


            }
        },
        fields: {
            player: null,
            look: null,
            morphs: null,
            morphOptions: null,
            startLookAt: null,
            startPitch: 0,
            hand: null,
            handOffset: null,
            guideAnchor: null,
            arrowAnchor: null,
            guideLabel: null,
            storyText: null,
            unlockText: null,
            shine: null,
            finalPanel: null,
            introText: null,
            almostText: null,
            unlockedFormat: null,
            oneMoreText: null,
            introDelay: 0,
            handHideDistance: 0,
            almostDistance: 0,
            almostHeight: 0,
            cameraTurnDuration: 0,
            finalDuration: 0,
            step: 0,
            clock: 0,
            unlocked: 0,
            target: null,
            almostShown: false,
            arrowOnAnchor: false,
            arrowSwitchBelow: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MorphHuntStory#init", this ); }

                this.handOffset = new UnityEngine.Vector3();
                this.morphs = System.Array.init(1, null, HiddenMonster);
                this.morphOptions = System.Array.init(0, null, MonsterSO);
                this.startPitch = -15.0;
                this.handOffset = new pc.Vec3( 0, 1.5, 0 );
                this.introText = "Look! A Morph is There!";
                this.almostText = "Almost There!";
                this.unlockedFormat = "";
                this.oneMoreText = "ONE MORE TO FIND!";
                this.introDelay = 0.2;
                this.handHideDistance = 6.0;
                this.almostDistance = 9.0;
                this.almostHeight = 0.5;
                this.cameraTurnDuration = 1.2;
                this.finalDuration = 2.5;
                this.step = MorphHuntStory.Step.Intro;
                this.arrowSwitchBelow = 0.4;
            }
        },
        methods: {
            /*MorphHuntStory.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "MorphHuntStory#Awake", this ); }

                MorphHuntStory.Instance = this;
                if (UnityEngine.Object.op_Implicit(this.hand)) {
                    this.hand.gameObject.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.guideLabel)) {
                    this.guideLabel.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.shine)) {
                    this.shine.gameObject.SetActive(false);
                }
                // Texts/panels may be left switched on in the scene while editing them: start hidden.
                if (UnityEngine.Object.op_Implicit(this.storyText)) {
                    this.storyText.gameObject.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.unlockText)) {
                    this.unlockText.gameObject.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.finalPanel)) {
                    this.finalPanel.gameObject.SetActive(false);
                }
                this.ApplyMorphType();
            },
            /*MorphHuntStory.Awake end.*/

            /*MorphHuntStory.ApplyMorphType start.*/
            ApplyMorphType: function () {
if ( TRACE ) { TRACE( "MorphHuntStory#ApplyMorphType", this ); }

                if (this.morphOptions == null || this.morphOptions.length === 0 || this.morphs == null || this.morphs.length === 0) {
                    return;
                }
                var luna = UnityEngine.Object.op_Implicit(LunaController.Instance) ? LunaController.Instance : UnityEngine.Object.FindObjectOfType(LunaController);
                if (UnityEngine.MonoBehaviour.op_Equality(luna, null)) {
                    return;
                }
                var type = Math.max(0, Math.min(luna.TypeMorph1, ((this.morphOptions.length - 1) | 0)));
                MorphHuntStory.SetMorph(this.morphs[0], this.morphOptions[type]);
            },
            /*MorphHuntStory.ApplyMorphType end.*/

            /*MorphHuntStory.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "MorphHuntStory#Start", this ); }

                if (UnityEngine.Object.op_Implicit(this.look) && UnityEngine.Object.op_Implicit(this.startLookAt) && UnityEngine.Object.op_Implicit(this.player)) {
                    var d = this.startLookAt.position.$clone().sub( this.player.transform.position );
                    d.y = 0;
                    if (d.lengthSq() > 0.0001) {
                        this.look.SetView(new pc.Quat().lookRotation( d, pc.Vec3.UP ).getPositiveEulerAngles().y, this.startPitch);
                    }
                }
            },
            /*MorphHuntStory.Start end.*/

            /*MorphHuntStory.TurnToMorph start.*/
            TurnToMorph: function (morph) {
if ( TRACE ) { TRACE( "MorphHuntStory#TurnToMorph", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.look, null) || UnityEngine.MonoBehaviour.op_Equality(this.player, null) || UnityEngine.Component.op_Equality(morph, null)) {
                    return;
                }
                var d = morph.position.$clone().sub( this.player.transform.position );
                d.y = 0;
                if (d.lengthSq() < 0.0001) {
                    return;
                }
                this.look.TurnTo(new pc.Quat().lookRotation( d, pc.Vec3.UP ).getPositiveEulerAngles().y, this.startPitch, this.cameraTurnDuration);
            },
            /*MorphHuntStory.TurnToMorph end.*/

            /*MorphHuntStory.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "MorphHuntStory#OnDestroy", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(MorphHuntStory.Instance, this)) {
                    MorphHuntStory.Instance = null;
                }
            },
            /*MorphHuntStory.OnDestroy end.*/

            /*MorphHuntStory.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MorphHuntStory#Update", this ); }

                this.clock += UnityEngine.Time.deltaTime;
                switch (this.step) {
                    case MorphHuntStory.Step.Intro: 
                        // the hunt starts only after the controls tutorial (view -> move -> jump)
                        if (UnityEngine.Object.op_Implicit(ControlsTutorial.Instance) && !ControlsTutorial.Instance.Done) {
                            this.clock = 0;
                            return;
                        }
                        // the tutorial ends with a jump: wait until the player has landed before turning the camera
                        if (UnityEngine.Object.op_Implicit(this.player) && !this.player.IsGrounded()) {
                            this.clock = 0;
                            return;
                        }
                        if (this.clock < this.introDelay) {
                            return;
                        }
                        if (UnityEngine.Object.op_Implicit(this.storyText)) {
                            this.storyText.Show(this.introText);
                        }
                        var first = this.NextMorph();
                        if (UnityEngine.Object.op_Implicit(first)) {
                            this.TurnToMorph(first.transform);
                        }
                        this.GuideTo(first);
                        this.step = MorphHuntStory.Step.Hunt;
                        break;
                    case MorphHuntStory.Step.Hunt: 
                        if (UnityEngine.MonoBehaviour.op_Equality(this.player, null) || UnityEngine.Component.op_Equality(this.target, null)) {
                            return;
                        }
                        var p = this.player.transform.position.$clone();
                        // up on the wheelbarrow (or anywhere above the ground at its height): the arrow now points at the morph
                        if (this.arrowOnAnchor && UnityEngine.Object.op_Implicit(this.guideAnchor) && this.player.IsGrounded() && p.y > this.guideAnchor.position.y - this.arrowSwitchBelow) {
                            this.arrowOnAnchor = false;
                            if (UnityEngine.Object.op_Implicit(TurtorialArrow.Instance)) {
                                TurtorialArrow.Instance.StartDraw(this.target, this.player.transform);
                            }
                        }
                        // Right at the hand's target the hand would cover the player: hide it (and its label).
                        var handTarget = UnityEngine.Object.op_Implicit(this.guideAnchor) ? this.guideAnchor : this.target;
                        if (UnityEngine.Object.op_Implicit(this.hand) && this.hand.gameObject.activeSelf && (p.$clone().sub( handTarget.position )).length() < this.handHideDistance) {
                            this.HideGuide();
                        }
                        if (!this.almostShown && !System.String.isNullOrEmpty(this.almostText)) {
                            var d = this.target.position.$clone().sub( p );
                            d.y = 0;
                            // standing on the morph's level (landed on the haystack), not just jumping past it
                            if (d.length() < this.almostDistance && p.y > this.target.position.y - this.almostHeight && this.player.IsGrounded()) {
                                this.almostShown = true;
                                this.HideGuide();
                                if (UnityEngine.Object.op_Implicit(this.storyText)) {
                                    this.storyText.Show(this.almostText);
                                }
                            }
                        }
                        break;
                }
            },
            /*MorphHuntStory.Update end.*/

            /*MorphHuntStory.NextMorph start.*/
            NextMorph: function () {
if ( TRACE ) { TRACE( "MorphHuntStory#NextMorph", this ); }

                for (var i = 0; i < this.morphs.length; i = (i + 1) | 0) {
                    if (UnityEngine.Object.op_Implicit(this.morphs[i]) && !this.morphs[i].Obtained) {
                        return this.morphs[i];
                    }
                }
                return null;
            },
            /*MorphHuntStory.NextMorph end.*/

            /*MorphHuntStory.GuideTo start.*/
            GuideTo: function (morph) {
if ( TRACE ) { TRACE( "MorphHuntStory#GuideTo", this ); }

                this.target = UnityEngine.Object.op_Implicit(morph) ? morph.transform : null;
                if (UnityEngine.Component.op_Equality(this.target, null) || UnityEngine.MonoBehaviour.op_Equality(this.player, null)) {
                    return;
                }
                // the wheelbarrow guide is only for the first morph
                var handTarget = UnityEngine.Object.op_Implicit(this.guideAnchor) && this.unlocked === 0 ? this.guideAnchor : this.target;
                // the guide arrow first leads to the wheelbarrow; once the player stands on it, to the morph
                this.arrowOnAnchor = UnityEngine.Component.op_Equality(handTarget, this.guideAnchor);
                if (UnityEngine.Object.op_Implicit(TurtorialArrow.Instance)) {
                    TurtorialArrow.Instance.StartDraw(this.arrowOnAnchor ? (UnityEngine.Object.op_Implicit(this.arrowAnchor) ? this.arrowAnchor : this.guideAnchor) : this.target, this.player.transform);
                }
                if (UnityEngine.Object.op_Implicit(this.hand)) {
                    this.hand.Point(handTarget, this.handOffset);
                }
                if (UnityEngine.Object.op_Implicit(this.guideLabel) && UnityEngine.Component.op_Equality(handTarget, this.guideAnchor)) {
                    this.guideLabel.SetActive(true);
                }
            },
            /*MorphHuntStory.GuideTo end.*/

            /*MorphHuntStory.HideGuide start.*/
            HideGuide: function () {
if ( TRACE ) { TRACE( "MorphHuntStory#HideGuide", this ); }

                if (UnityEngine.Object.op_Implicit(this.hand)) {
                    this.hand.Hide();
                }
                if (UnityEngine.Object.op_Implicit(this.guideLabel)) {
                    this.guideLabel.SetActive(false);
                }
            },
            /*MorphHuntStory.HideGuide end.*/

            /*MorphHuntStory.IsMorph start.*/
            IsMorph: function (monster) {
if ( TRACE ) { TRACE( "MorphHuntStory#IsMorph", this ); }

                for (var i = 0; i < this.morphs.length; i = (i + 1) | 0) {
                    if (UnityEngine.MonoBehaviour.op_Equality(this.morphs[i], monster)) {
                        return true;
                    }
                }
                return false;
            },
            /*MorphHuntStory.IsMorph end.*/

            /*MorphHuntStory.HandleCollected start.*/
            HandleCollected: function (monster) {
if ( TRACE ) { TRACE( "MorphHuntStory#HandleCollected", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(monster, null) || !this.IsMorph(monster)) {
                    return false;
                }
                this.unlocked = (this.unlocked + 1) | 0;
                this.step = MorphHuntStory.Step.Unlocking;
                this.HideGuide();
                if (UnityEngine.Object.op_Implicit(TurtorialArrow.Instance)) {
                    TurtorialArrow.Instance.StopDraw();
                }
                if (UnityEngine.Object.op_Implicit(this.shine)) {
                    this.shine.Play(monster.transform.position.$clone().add( pc.Vec3.UP.clone().clone().scale( 1.0 ) ));
                }
                if (UnityEngine.Object.op_Implicit(this.storyText)) {
                    this.storyText.Hide();
                }
                if (UnityEngine.Object.op_Implicit(this.unlockText) && !System.String.isNullOrEmpty(this.unlockedFormat)) {
                    this.unlockText.Show(System.String.format(this.unlockedFormat, Bridge.box(this.unlocked, System.Int32), Bridge.box(this.morphs.length, System.Int32)));
                }
                this.StartCoroutine$1(this.AfterUnlock());
                return false;
            },
            /*MorphHuntStory.HandleCollected end.*/

            /*MorphHuntStory.AfterUnlock start.*/
            AfterUnlock: function () {
if ( TRACE ) { TRACE( "MorphHuntStory#AfterUnlock", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    next,
                    unlockedPanel,
                    found,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = null;
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    // the found popup opens this frame
                                    $step = 2;
                                    continue;
                                }
                                case 2: {
                                    if ( PlayableFrame.OpenCount > 0 ) {
                                            $step = 3;
                                            continue;
                                        } 
                                        $step = 5;
                                        continue;
                                }
                                case 3: {
                                    $enumerator.current = null;
                                        $step = 4;
                                        return true;
                                }
                                case 4: {
                                    
                                        $step = 2;
                                        continue;
                                }
                                case 5: {
                                    if (UnityEngine.Object.op_Implicit(this.unlockText)) {
                                            this.unlockText.Hide();
                                        }

                                        next = this.NextMorph();
                                        if (UnityEngine.Object.op_Implicit(next)) {
                                            $step = 6;
                                            continue;
                                        } 
                                        $step = 7;
                                        continue;
                                }
                                case 6: {
                                    // Turn the view towards the next morph, then guide the player there
                                        if (UnityEngine.Object.op_Implicit(this.look)) {
                                            this.look.LookTowards(next.transform.position, this.cameraTurnDuration);
                                        }
                                        if (UnityEngine.Object.op_Implicit(this.storyText)) {
                                            this.storyText.Show(this.oneMoreText);
                                        }
                                        this.almostShown = false;
                                        this.GuideTo(next);
                                        this.step = MorphHuntStory.Step.Hunt;
                                        return false;
                                    $step = 7;
                                    continue;
                                }
                                case 7: {
                                    // All found: show them together, then the end UI + end card (CTA)
                                        this.step = MorphHuntStory.Step.Final;
                                        if (UnityEngine.Object.op_Implicit(this.player)) {
                                            this.player.InputEnabled = false;
                                        }
                                        unlockedPanel = Bridge.as(this.finalPanel, MorphUnlockedPanel);
                                        if (UnityEngine.Object.op_Implicit(unlockedPanel)) {
                                            found = System.Array.init(this.morphs.length, null, MonsterSO);
                                            for (var i = 0; i < this.morphs.length; i = (i + 1) | 0) {
                                                found[i] = UnityEngine.Object.op_Implicit(this.morphs[i]) ? this.morphs[i].MonsterSo : null;
                                            }
                                            unlockedPanel.Setup(found);
                                        }
                                        // no final panel set: the end UI follows the found popup right away
                                        if (UnityEngine.Object.op_Implicit(this.finalPanel)) {
                                            $step = 8;
                                            continue;
                                        } 
                                        $step = 10;
                                        continue;
                                }
                                case 8: {
                                    this.finalPanel.Show();
                                        $enumerator.current = new UnityEngine.WaitForSeconds(this.finalDuration);
                                        $step = 9;
                                        return true;
                                }
                                case 9: {
                                    this.finalPanel.Hide();
                                    $step = 10;
                                    continue;
                                }
                                case 10: {
                                    if (UnityEngine.Object.op_Implicit(LunaController.Instance)) {
                                            LunaController.Instance.ShowEndUI();
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*MorphHuntStory.AfterUnlock end.*/


        }
    });
    /*MorphHuntStory end.*/

    /*MorphHuntStory+Step start.*/
    Bridge.define("MorphHuntStory.Step", {
        $kind: 1006,
        statics: {
            fields: {
                Intro: 0,
                Hunt: 1,
                Unlocking: 2,
                Final: 3
            }
        }
    });
    /*MorphHuntStory+Step end.*/

    /*MorphTapStory start.*/
    Bridge.define("MorphTapStory", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Instance: null
            }
        },
        fields: {
            player: null,
            look: null,
            morphs: null,
            morphOptions: null,
            progress: null,
            startLookAt: null,
            startPitch: 0,
            storyText: null,
            tapPrompt: null,
            tapButton: null,
            shine: null,
            unlockSound: null,
            showMorphCard: false,
            finalPanel: null,
            finalTitle: null,
            confetti: null,
            finalSound: null,
            introText: null,
            moreText: null,
            oneMoreText: null,
            finalText: null,
            introDelay: 0,
            tapDistance: 0,
            tapHeight: 0,
            shrinkDuration: 0,
            finalDuration: 0,
            step: 0,
            clock: 0,
            near: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MorphTapStory#init", this ); }

                this.morphs = System.Array.init(3, null, HiddenMonster);
                this.morphOptions = System.Array.init(0, null, MonsterSO);
                this.startPitch = 8.0;
                this.showMorphCard = true;
                this.introText = "Find the First Morph!";
                this.moreText = "Find the Second Morph!";
                this.oneMoreText = "Find the Third Morph!";
                this.finalText = "{0}/{1} Morphs Unlocked!";
                this.introDelay = 0.2;
                this.tapDistance = 4.0;
                this.tapHeight = 3.0;
                this.shrinkDuration = 0.35;
                this.finalDuration = 2.5;
                this.step = MorphTapStory.Step.Intro;
            }
        },
        methods: {
            /*MorphTapStory.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "MorphTapStory#Awake", this ); }

                MorphTapStory.Instance = this;
                if (UnityEngine.Object.op_Implicit(this.tapPrompt)) {
                    this.tapPrompt.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.shine)) {
                    this.shine.gameObject.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.storyText)) {
                    this.storyText.gameObject.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.finalPanel)) {
                    this.finalPanel.gameObject.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.tapButton)) {
                    this.tapButton.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnTap));
                }
                this.ApplyMorphTypes();
            },
            /*MorphTapStory.Awake end.*/

            /*MorphTapStory.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "MorphTapStory#OnDestroy", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(MorphTapStory.Instance, this)) {
                    MorphTapStory.Instance = null;
                }
            },
            /*MorphTapStory.OnDestroy end.*/

            /*MorphTapStory.ApplyMorphTypes start.*/
            ApplyMorphTypes: function () {
if ( TRACE ) { TRACE( "MorphTapStory#ApplyMorphTypes", this ); }

                if (this.morphOptions == null || this.morphOptions.length === 0 || this.morphs == null) {
                    return;
                }
                var luna = UnityEngine.Object.op_Implicit(LunaController.Instance) ? LunaController.Instance : UnityEngine.Object.FindObjectOfType(LunaController);
                if (UnityEngine.MonoBehaviour.op_Equality(luna, null)) {
                    return;
                }
                var types = System.Array.init([
                    luna.TypeMorph1, 
                    luna.TypeMorph2, 
                    luna.TypeMorph3
                ], System.Int32);
                for (var i = 0; i < this.morphs.length && i < types.length; i = (i + 1) | 0) {
                    MorphHuntStory.SetMorph(this.morphs[i], this.morphOptions[Math.max(0, Math.min(types[i], ((this.morphOptions.length - 1) | 0)))]);
                }
            },
            /*MorphTapStory.ApplyMorphTypes end.*/

            /*MorphTapStory.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "MorphTapStory#Start", this ); }

                if (UnityEngine.Object.op_Implicit(this.look) && UnityEngine.Object.op_Implicit(this.startLookAt) && UnityEngine.Object.op_Implicit(this.player)) {
                    var d = this.startLookAt.position.$clone().sub( this.player.transform.position );
                    d.y = 0;
                    if (d.lengthSq() > 0.0001) {
                        this.look.SetView(new pc.Quat().lookRotation( d, pc.Vec3.UP ).getPositiveEulerAngles().y, this.startPitch);
                    }
                }
            },
            /*MorphTapStory.Start end.*/

            /*MorphTapStory.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "MorphTapStory#Update", this ); }

                this.clock += UnityEngine.Time.deltaTime;
                if (this.step === MorphTapStory.Step.Intro) {
                    // the hunt starts only after the controls tutorial (view -> move -> jump), once the player has landed
                    if (UnityEngine.Object.op_Implicit(ControlsTutorial.Instance) && !ControlsTutorial.Instance.Done) {
                        this.clock = 0;
                        return;
                    }
                    if (UnityEngine.Object.op_Implicit(this.player) && !this.player.IsGrounded()) {
                        this.clock = 0;
                        return;
                    }
                    if (this.clock < this.introDelay) {
                        return;
                    }
                    if (UnityEngine.Object.op_Implicit(this.storyText)) {
                        this.storyText.Show(this.introText);
                    }
                    this.step = MorphTapStory.Step.Hunt;
                    this.GuideToNext();
                    return;
                }
                if (this.step !== MorphTapStory.Step.Hunt || UnityEngine.MonoBehaviour.op_Equality(this.player, null)) {
                    return;
                }
                this.SetNear(this.FindNear(this.player.transform.position));
            },
            /*MorphTapStory.Update end.*/

            /*MorphTapStory.FindNear start.*/
            FindNear: function (p) {
if ( TRACE ) { TRACE( "MorphTapStory#FindNear", this ); }

                var best = null;
                var bestDistance = this.tapDistance;
                for (var i = 0; i < this.morphs.length; i = (i + 1) | 0) {
                    var m = this.morphs[i];
                    if (UnityEngine.MonoBehaviour.op_Equality(m, null) || !m.CanUnlock) {
                        continue;
                    }
                    if (Math.abs(m.HeightOffset(p)) > this.tapHeight) {
                        continue;
                    }
                    var d = m.HorizontalDistance(p.$clone());
                    if (d <= bestDistance) {
                        bestDistance = d;
                        best = m;
                    }
                }
                return best;
            },
            /*MorphTapStory.FindNear end.*/

            /*MorphTapStory.SetNear start.*/
            SetNear: function (monster) {
if ( TRACE ) { TRACE( "MorphTapStory#SetNear", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(monster, this.near)) {
                    return;
                }
                this.near = monster;
                if (UnityEngine.Object.op_Implicit(this.tapPrompt)) {
                    this.tapPrompt.SetActive(UnityEngine.MonoBehaviour.op_Inequality(this.near, null));
                }
            },
            /*MorphTapStory.SetNear end.*/

            /*MorphTapStory.GuideToNext start.*/
            GuideToNext: function () {
if ( TRACE ) { TRACE( "MorphTapStory#GuideToNext", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(TurtorialArrow.Instance, null) || UnityEngine.MonoBehaviour.op_Equality(this.player, null)) {
                    return;
                }
                var next = null;
                for (var i = 0; i < this.morphs.length && UnityEngine.MonoBehaviour.op_Equality(next, null); i = (i + 1) | 0) {
                    if (UnityEngine.Object.op_Implicit(this.morphs[i]) && !this.morphs[i].Obtained) {
                        next = this.morphs[i];
                    }
                }
                if (UnityEngine.Object.op_Implicit(next)) {
                    TurtorialArrow.Instance.StartDraw(next.transform, this.player.transform);
                } else {
                    TurtorialArrow.Instance.StopDraw();
                }
            },
            /*MorphTapStory.GuideToNext end.*/

            /*MorphTapStory.OnTap start.*/
            OnTap: function () {
if ( TRACE ) { TRACE( "MorphTapStory#OnTap", this ); }

                if (this.step !== MorphTapStory.Step.Hunt || UnityEngine.MonoBehaviour.op_Equality(this.near, null)) {
                    return;
                }
                var monster = this.near;
                this.SetNear(null);
                monster.Unlock(); // -> FindMonsterManager.OnMonsterCollected -> HandleCollected, HUD +1
            },
            /*MorphTapStory.OnTap end.*/

            /*MorphTapStory.Remaining start.*/
            Remaining: function () {
if ( TRACE ) { TRACE( "MorphTapStory#Remaining", this ); }

                var n = 0;
                for (var i = 0; i < this.morphs.length; i = (i + 1) | 0) {
                    if (UnityEngine.Object.op_Implicit(this.morphs[i]) && !this.morphs[i].Obtained) {
                        n = (n + 1) | 0;
                    }
                }
                return n;
            },
            /*MorphTapStory.Remaining end.*/

            /*MorphTapStory.IsMorph start.*/
            IsMorph: function (monster) {
if ( TRACE ) { TRACE( "MorphTapStory#IsMorph", this ); }

                for (var i = 0; i < this.morphs.length; i = (i + 1) | 0) {
                    if (UnityEngine.MonoBehaviour.op_Equality(this.morphs[i], monster)) {
                        return true;
                    }
                }
                return false;
            },
            /*MorphTapStory.IsMorph end.*/

            /*MorphTapStory.HandleCollected start.*/
            HandleCollected: function (monster) {
if ( TRACE ) { TRACE( "MorphTapStory#HandleCollected", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(monster, null) || !this.IsMorph(monster)) {
                    return false;
                }
                if (UnityEngine.Object.op_Implicit(monster.CheckMark)) {
                    monster.CheckMark.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.shine)) {
                    this.shine.Play(monster.transform.position.$clone().add( pc.Vec3.UP.clone().clone().scale( 1.5 ) ));
                }
                if (!this.showMorphCard && this.unlockSound != null) {
                    this.unlockSound.Play();
                }
                this.StartCoroutine$1(this.Shrink(monster));
                if (UnityEngine.Object.op_Implicit(TurtorialArrow.Instance)) {
                    TurtorialArrow.Instance.StopDraw();
                }
                if (UnityEngine.Object.op_Implicit(this.storyText)) {
                    this.storyText.Hide();
                }

                var last = this.Remaining() === 0;
                this.step = last ? MorphTapStory.Step.Final : MorphTapStory.Step.Unlocking;
                this.StartCoroutine$1(this.AfterUnlock(last));
                return !this.showMorphCard;
            },
            /*MorphTapStory.HandleCollected end.*/

            /*MorphTapStory.AfterUnlock start.*/
            AfterUnlock: function (last) {
if ( TRACE ) { TRACE( "MorphTapStory#AfterUnlock", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    left,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if (last && UnityEngine.Object.op_Implicit(this.player)) {
                                            this.player.InputEnabled = false;
                                        }
                                        $enumerator.current = null;
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    // the card opens this frame
                                        if (UnityEngine.Object.op_Implicit(TurtorialArrow.Instance)) {
                                            TurtorialArrow.Instance.StopDraw();
                                        } // the manager may have drawn it again
                                    $step = 2;
                                    continue;
                                }
                                case 2: {
                                    if ( PlayableFrame.OpenCount > 0 ) {
                                            $step = 3;
                                            continue;
                                        } 
                                        $step = 5;
                                        continue;
                                }
                                case 3: {
                                    $enumerator.current = null;
                                        $step = 4;
                                        return true;
                                }
                                case 4: {
                                    
                                        $step = 2;
                                        continue;
                                }
                                case 5: {
                                    if (last) {
                                            $step = 6;
                                            continue;
                                        } 
                                        $step = 7;
                                        continue;
                                }
                                case 6: {
                                    this.StartCoroutine$1(this.Final());
                                        return false;
                                    $step = 7;
                                    continue;
                                }
                                case 7: {
                                    if (this.step === MorphTapStory.Step.Final) {
                                            $step = 8;
                                            continue;
                                        } 
                                        $step = 9;
                                        continue;
                                }
                                case 8: {
                                    return false;
                                }
                                case 9: {
                                    // the last one was unlocked meanwhile
                                        left = this.Remaining();
                                        if (UnityEngine.Object.op_Implicit(this.storyText)) {
                                            this.storyText.Show(left === 1 ? this.oneMoreText : System.String.format(this.moreText, [Bridge.box(left, System.Int32)]));
                                        }
                                        this.GuideToNext();
                                        this.step = MorphTapStory.Step.Hunt;

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*MorphTapStory.AfterUnlock end.*/

            /*MorphTapStory.Shrink start.*/
            Shrink: function (monster) {
if ( TRACE ) { TRACE( "MorphTapStory#Shrink", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    view,
                    from,
                    t,
                    k,
                    s,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    view = monster.transform.Find("View");
                                        if (UnityEngine.Component.op_Equality(view, null)) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 2;
                                        continue;
                                }
                                case 1: {
                                    return false;
                                }
                                case 2: {
                                    from = view.localScale.$clone();
                                        t = 0;
                                    $step = 3;
                                    continue;
                                }
                                case 3: {
                                    if ( t < this.shrinkDuration ) {
                                            $step = 4;
                                            continue;
                                        } 
                                        $step = 6;
                                        continue;
                                }
                                case 4: {
                                    t += UnityEngine.Time.deltaTime;
                                        k = Math.max(0, Math.min(1, t / this.shrinkDuration));
                                        // small pop up first, then down to zero
                                        s = k < 0.3 ? pc.math.lerp(1.0, 1.2, k / 0.3) : pc.math.lerp(1.2, 0.0, (k - 0.3) / 0.7);
                                        view.localScale = from.$clone().clone().scale( s );
                                        $enumerator.current = null;
                                        $step = 5;
                                        return true;
                                }
                                case 5: {
                                    
                                        $step = 3;
                                        continue;
                                }
                                case 6: {
                                    view.gameObject.SetActive(false);

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*MorphTapStory.Shrink end.*/

            /*MorphTapStory.Final start.*/
            Final: function () {
if ( TRACE ) { TRACE( "MorphTapStory#Final", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    found,
                    total,
                    text,
                    unlocked,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if (UnityEngine.Object.op_Implicit(this.player)) {
                                            this.player.InputEnabled = false;
                                        }
                                        if (!this.showMorphCard) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 3;
                                        continue;
                                }
                                case 1: {
                                    $enumerator.current = new UnityEngine.WaitForSeconds(this.shrinkDuration);
                                        $step = 2;
                                        return true;
                                }
                                case 2: {
                                    $step = 3;
                                    continue;
                                }
                                case 3: {
                                    found = UnityEngine.Object.op_Implicit(this.progress) ? this.progress.Found : this.morphs.length;
                                        total = UnityEngine.Object.op_Implicit(this.progress) ? this.progress.Total : this.morphs.length;
                                        text = System.String.format(this.finalText, Bridge.box(found, System.Int32), Bridge.box(total, System.Int32));
                                        if (UnityEngine.Object.op_Implicit(this.finalPanel)) {
                                            unlocked = System.Array.init(this.morphs.length, null, MonsterSO);
                                            for (var i = 0; i < this.morphs.length; i = (i + 1) | 0) {
                                                unlocked[i] = UnityEngine.Object.op_Implicit(this.morphs[i]) ? this.morphs[i].MonsterSo : null;
                                            }
                                            this.finalPanel.Setup(unlocked);
                                            if (UnityEngine.Object.op_Implicit(this.finalTitle)) {
                                                this.finalTitle.text = text;
                                            }
                                            this.finalPanel.Show();
                                        } else if (UnityEngine.Object.op_Implicit(this.storyText)) {
                                            this.storyText.Show(text);
                                        }
                                        if (UnityEngine.Object.op_Implicit(this.confetti)) {
                                            this.confetti.Play();
                                        }
                                        if (this.finalSound != null) {
                                            this.finalSound.Play();
                                        }
                                        $enumerator.current = new UnityEngine.WaitForSeconds(this.finalDuration);
                                        $step = 4;
                                        return true;
                                }
                                case 4: {
                                    if (UnityEngine.Object.op_Implicit(this.finalPanel)) {
                                            this.finalPanel.Hide();
                                        }
                                        if (UnityEngine.Object.op_Implicit(this.storyText)) {
                                            this.storyText.Hide();
                                        }
                                        if (UnityEngine.Object.op_Implicit(LunaController.Instance)) {
                                            LunaController.Instance.ShowEndUI();
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*MorphTapStory.Final end.*/


        }
    });
    /*MorphTapStory end.*/

    /*MorphTapStory+Step start.*/
    Bridge.define("MorphTapStory.Step", {
        $kind: 1006,
        statics: {
            fields: {
                Intro: 0,
                Hunt: 1,
                Unlocking: 2,
                Final: 3
            }
        }
    });
    /*MorphTapStory+Step end.*/

    /*MorphUnlockedPanel+Card start.*/
    Bridge.define("MorphUnlockedPanel.Card", {
        $kind: 1002,
        fields: {
            background: null,
            icon: null,
            nameText: null,
            rarityText: null
        }
    });
    /*MorphUnlockedPanel+Card end.*/

    /*PlayableAudio start.*/
    Bridge.define("PlayableAudio", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Instance: null
            },
            methods: {
                /*PlayableAudio.Play:static start.*/
                Play: function (clip, volume) {
if ( TRACE ) { TRACE( "PlayableAudio#Play", this ); }

                    if (volume === void 0) { volume = 1.0; }
                    if (UnityEngine.MonoBehaviour.op_Equality(PlayableAudio.Instance, null) || UnityEngine.Component.op_Equality(PlayableAudio.Instance.source, null) || clip == null) {
                        return;
                    }
                    PlayableAudio.Instance.source.PlayOneShot$1(clip, volume <= 0 ? 1 : volume);
                },
                /*PlayableAudio.Play:static end.*/

                /*PlayableAudio.PlayButtonClick:static start.*/
                PlayButtonClick: function () {
if ( TRACE ) { TRACE( "PlayableAudio#PlayButtonClick", this ); }

                    if (UnityEngine.MonoBehaviour.op_Inequality(PlayableAudio.Instance, null)) {
                        PlayableAudio.Play(PlayableAudio.Instance.buttonClick);
                    }
                },
                /*PlayableAudio.PlayButtonClick:static end.*/


            }
        },
        fields: {
            source: null,
            buttonClick: null
        },
        methods: {
            /*PlayableAudio.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "PlayableAudio#Awake", this ); }

                PlayableAudio.Instance = this;
                if (UnityEngine.Component.op_Equality(this.source, null)) {
                    this.source = this.GetComponent(UnityEngine.AudioSource);
                }
            },
            /*PlayableAudio.Awake end.*/

            /*PlayableAudio.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "PlayableAudio#OnDestroy", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(PlayableAudio.Instance, this)) {
                    PlayableAudio.Instance = null;
                }
            },
            /*PlayableAudio.OnDestroy end.*/


        }
    });
    /*PlayableAudio end.*/

    /*PlayableJoystick start.*/
    Bridge.define("PlayableJoystick", {
        inherits: [UnityEngine.MonoBehaviour,UnityEngine.EventSystems.IPointerDownHandler,UnityEngine.EventSystems.IDragHandler,UnityEngine.EventSystems.IPointerUpHandler],
        fields: {
            handleRange: 0,
            deadZone: 0,
            floating: false,
            background: null,
            knob: null,
            Value: null,
            area: null,
            initialBackgroundPosition: null,
            pointerId: 0
        },
        alias: [
            "OnPointerDown", "UnityEngine$EventSystems$IPointerDownHandler$OnPointerDown",
            "OnDrag", "UnityEngine$EventSystems$IDragHandler$OnDrag",
            "OnPointerUp", "UnityEngine$EventSystems$IPointerUpHandler$OnPointerUp"
        ],
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PlayableJoystick#init", this ); }

                this.Value = new UnityEngine.Vector2();
                this.initialBackgroundPosition = new UnityEngine.Vector2();
                this.handleRange = 1;
                this.deadZone = 0;
                this.floating = false;
                this.pointerId = -2147483648;
            }
        },
        methods: {
            /*PlayableJoystick.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "PlayableJoystick#Awake", this ); }

                this.area = Bridge.cast(this.transform, UnityEngine.RectTransform);
                if (UnityEngine.Object.op_Implicit(this.background)) {
                    this.initialBackgroundPosition = this.background.anchoredPosition.$clone();
                }
            },
            /*PlayableJoystick.Awake end.*/

            /*PlayableJoystick.OnPointerDown start.*/
            OnPointerDown: function (e) {
if ( TRACE ) { TRACE( "PlayableJoystick#OnPointerDown", this ); }

                if (this.pointerId !== -2147483648 || UnityEngine.Component.op_Equality(this.background, null)) {
                    return;
                }
                this.pointerId = e.pointerId;
                var world = { v : new UnityEngine.Vector3() };
                if (this.floating && UnityEngine.RectTransformUtility.ScreenPointToWorldPointInRectangle(this.area, e.position, e.pressEventCamera, world)) {
                    // Centre the ring on the finger (whatever its pivot).
                    var centerOffset = this.background.TransformPoint$1(UnityEngine.Vector3.FromVector2(this.background.rect.center)).sub( this.background.position );
                    this.background.position = world.v.$clone().sub( centerOffset );
                }
                this.OnDrag(e);
            },
            /*PlayableJoystick.OnPointerDown end.*/

            /*PlayableJoystick.OnDrag start.*/
            OnDrag: function (e) {
if ( TRACE ) { TRACE( "PlayableJoystick#OnDrag", this ); }

                if (e.pointerId !== this.pointerId || UnityEngine.Component.op_Equality(this.background, null)) {
                    return;
                }
                var local = { v : new UnityEngine.Vector2() };
                if (!UnityEngine.RectTransformUtility.ScreenPointToLocalPointInRectangle(this.background, e.position, e.pressEventCamera, local)) {
                    return;
                }
                var radius = this.background.rect.size.$clone().scale( 0.5 );
                var center = this.background.rect.center.$clone();
                var input = new pc.Vec2( (local.v.x - center.x) / UnityEngine.Mathf.Max(1, radius.x), (local.v.y - center.y) / UnityEngine.Mathf.Max(1, radius.y) );
                if (input.length() < this.deadZone) {
                    input = pc.Vec2.ZERO.clone();
                } else {
                    if (input.length() > 1) {
                        input.normalize();
                    }
                }
                this.Value = input.$clone();
                if (UnityEngine.Object.op_Implicit(this.knob)) {
                    this.knob.anchoredPosition = new pc.Vec2( input.x * radius.x, input.y * radius.y ).scale( this.handleRange );
                }
            },
            /*PlayableJoystick.OnDrag end.*/

            /*PlayableJoystick.OnPointerUp start.*/
            OnPointerUp: function (e) {
if ( TRACE ) { TRACE( "PlayableJoystick#OnPointerUp", this ); }

                if (e.pointerId === this.pointerId) {
                    this.ResetInput();
                }
            },
            /*PlayableJoystick.OnPointerUp end.*/

            /*PlayableJoystick.ResetInput start.*/
            ResetInput: function () {
if ( TRACE ) { TRACE( "PlayableJoystick#ResetInput", this ); }

                this.pointerId = -2147483648;
                this.Value = pc.Vec2.ZERO.clone();
                if (UnityEngine.Object.op_Implicit(this.knob)) {
                    this.knob.anchoredPosition = pc.Vec2.ZERO.clone();
                }
                if (UnityEngine.Object.op_Implicit(this.background) && this.floating) {
                    this.background.anchoredPosition = this.initialBackgroundPosition.$clone();
                }
            },
            /*PlayableJoystick.ResetInput end.*/

            /*PlayableJoystick.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "PlayableJoystick#OnDisable", this ); }

                this.ResetInput();
            },
            /*PlayableJoystick.OnDisable end.*/


        }
    });
    /*PlayableJoystick end.*/

    /*PlayerSO start.*/
    Bridge.define("PlayerSO", {
        inherits: [UnityEngine.ScriptableObject],
        fields: {
            maxSpeed: 0,
            jumpImpulse: 0
        },
        props: {
            MaxSpeed: {
                get: function () {
if ( TRACE ) { TRACE( "PlayerSO#MaxSpeed#get", this ); }

                    return this.maxSpeed;
                }
            },
            JumpImpulse: {
                get: function () {
if ( TRACE ) { TRACE( "PlayerSO#JumpImpulse#get", this ); }

                    return this.jumpImpulse;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PlayerSO#init", this ); }

                this.maxSpeed = 5;
                this.jumpImpulse = 10;
            }
        }
    });
    /*PlayerSO end.*/

    /*PointerHand start.*/
    Bridge.define("PointerHand", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                KeyT: null,
                MoveK: null,
                ScaleK: null,
                RotK: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "PointerHand#init", this ); }

                    this.KeyT = System.Array.init([
                        0.0, 
                        0.4, 
                        0.55, 
                        0.68, 
                        1.0
                    ], System.Single);
                    this.MoveK = System.Array.init([
                        0.0, 
                        -1.0, 
                        0.15, 
                        0.0, 
                        0.0
                    ], System.Single);
                    this.ScaleK = System.Array.init([
                        1.0, 
                        1.06, 
                        0.92, 
                        1.0, 
                        1.0
                    ], System.Single);
                    this.RotK = System.Array.init([
                        0.0, 
                        6.0, 
                        -4.0, 
                        0.0, 
                        0.0
                    ], System.Single);
                }
            },
            methods: {
                /*PointerHand.Sample:static start.*/
                Sample: function (v, time) {
if ( TRACE ) { TRACE( "PointerHand#Sample", this ); }

                    if (time <= PointerHand.KeyT[0]) {
                        return v[0];
                    }
                    for (var i = 1; i < PointerHand.KeyT.length; i = (i + 1) | 0) {
                        if (time > PointerHand.KeyT[i]) {
                            continue;
                        }
                        var k = (time - PointerHand.KeyT[((i - 1) | 0)]) / (PointerHand.KeyT[i] - PointerHand.KeyT[((i - 1) | 0)]);
                        k = k * k * (3 - 2 * k);
                        return pc.math.lerp(v[((i - 1) | 0)], v[i], k);
                    }
                    return v[((v.length - 1) | 0)];
                },
                /*PointerHand.Sample:static end.*/


            }
        },
        fields: {
            pivot: null,
            visual: null,
            ripple: null,
            height: 0,
            fingerDirection: null,
            cycle: 0,
            pause: 0,
            liftDistance: 0,
            rippleScale: 0,
            appearDuration: 0,
            bob: false,
            target: null,
            offset: null,
            cam: null,
            clock: 0,
            pivotBase: null,
            pivotScale: null,
            visualScale: null,
            rippleBaseScale: null,
            rippleColor: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PointerHand#init", this ); }

                this.fingerDirection = new UnityEngine.Vector2();
                this.offset = new UnityEngine.Vector3();
                this.pivotBase = new UnityEngine.Vector3();
                this.pivotScale = new UnityEngine.Vector3();
                this.visualScale = new UnityEngine.Vector3();
                this.rippleBaseScale = new UnityEngine.Vector3();
                this.rippleColor = new UnityEngine.Color();
                this.height = 0.0;
                this.fingerDirection = new pc.Vec2( -0.546, 0.838 );
                this.cycle = 0.9;
                this.pause = 0.2;
                this.liftDistance = 0.6;
                this.rippleScale = 0.9;
                this.appearDuration = 0.3;
                this.bob = false;
                this.pivotScale = new pc.Vec3( 1, 1, 1 );
                this.visualScale = new pc.Vec3( 1, 1, 1 );
                this.rippleBaseScale = new pc.Vec3( 1, 1, 1 );
                this.rippleColor = new pc.Color( 1, 1, 1, 1 );
            }
        },
        methods: {
            /*PointerHand.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "PointerHand#Awake", this ); }

                if (UnityEngine.Object.op_Implicit(this.pivot)) {
                    this.pivotBase = this.pivot.localPosition.$clone();
                    this.pivotScale = this.pivot.localScale.$clone();
                }
                if (UnityEngine.Object.op_Implicit(this.visual)) {
                    this.visualScale = this.visual.localScale.$clone();
                }
                if (UnityEngine.Object.op_Implicit(this.ripple)) {
                    this.rippleBaseScale = this.ripple.transform.localScale.$clone();
                    this.rippleColor = this.ripple.color.$clone();
                }
            },
            /*PointerHand.Awake end.*/

            /*PointerHand.Point start.*/
            Point: function (newTarget, newOffset) {
if ( TRACE ) { TRACE( "PointerHand#Point", this ); }

                this.target = newTarget;
                this.offset = newOffset.$clone();
                this.clock = 0;
                this.gameObject.SetActive(true);
                this.LateUpdate();
            },
            /*PointerHand.Point end.*/

            /*PointerHand.Hide start.*/
            Hide: function () {
if ( TRACE ) { TRACE( "PointerHand#Hide", this ); }

                this.target = null;
                this.gameObject.SetActive(false);
            },
            /*PointerHand.Hide end.*/

            /*PointerHand.LateUpdate start.*/
            LateUpdate: function () {
if ( TRACE ) { TRACE( "PointerHand#LateUpdate", this ); }

                var $t;
                if (UnityEngine.Component.op_Equality(this.target, null)) {
                    return;
                }
                if (UnityEngine.Component.op_Equality(this.cam, null)) {
                    this.cam = UnityEngine.Camera.main;
                }
                this.clock += UnityEngine.Time.deltaTime;

                this.transform.position = this.target.position.$clone().add( this.target.rotation.transformVector( this.offset ) ).add( this.target.up.$clone().clone().scale( this.height ) );
                if (UnityEngine.Object.op_Implicit(this.cam)) {
                    this.transform.rotation = new pc.Quat().lookRotation( this.transform.position.$clone().sub( this.cam.transform.position ), this.cam.transform.up );
                }

                var u = Math.max(0, Math.min(1, ($t = this.cycle + this.pause, this.clock - Math.floor(this.clock / $t) * $t) / this.cycle));
                var dir = this.fingerDirection.lengthSq() > 0.0001 ? this.fingerDirection.clone().normalize().$clone() : pc.Vec2.UP.clone();
                if (this.bob) {
                    // smooth up/down: back along the finger and towards the target again
                    var k = 0.5 - 0.5 * Math.cos(this.clock / UnityEngine.Mathf.Max(0.01, this.cycle) * UnityEngine.Mathf.PI * 2.0);
                    if (UnityEngine.Object.op_Implicit(this.pivot)) {
                        this.pivot.localPosition = this.pivotBase.$clone().sub( UnityEngine.Vector3.FromVector2((dir.$clone().scale( k ).scale( this.liftDistance ))) );
                        this.pivot.localRotation = pc.Quat.IDENTITY.clone();
                        this.pivot.localScale = this.pivotScale.$clone();
                    }
                    if (UnityEngine.Object.op_Implicit(this.visual)) {
                        this.visual.localScale = this.visualScale.$clone().clone().scale( pc.math.smoothstep(0, 1, Math.max(0, Math.min(1, this.clock / this.appearDuration))) );
                    }
                    if (UnityEngine.Object.op_Implicit(this.ripple)) {
                        var rc = this.rippleColor.$clone();
                        rc.a = 0;
                        this.ripple.color = rc.$clone();
                    }
                    return;
                }
                if (UnityEngine.Object.op_Implicit(this.pivot)) {
                    this.pivot.localPosition = this.pivotBase.$clone().add( UnityEngine.Vector3.FromVector2((dir.$clone().scale( PointerHand.Sample(PointerHand.MoveK, u) ).scale( this.liftDistance ))) );
                    this.pivot.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, PointerHand.Sample(PointerHand.RotK, u) );
                    this.pivot.localScale = this.pivotScale.$clone().clone().scale( PointerHand.Sample(PointerHand.ScaleK, u) );
                }
                if (UnityEngine.Object.op_Implicit(this.visual)) {
                    var k1 = Math.max(0, Math.min(1, this.clock / this.appearDuration));
                    this.visual.localScale = this.visualScale.$clone().clone().scale( pc.math.smoothstep(0, 1, k1) );
                }
                if (UnityEngine.Object.op_Implicit(this.ripple)) {
                    // ring at the finger tip right after the press
                    var a = u < 0.5 ? 0 : u < 0.62 ? (u - 0.5) / 0.12 : u < 0.9 ? 1 - (u - 0.62) / 0.28 : 0;
                    var c = this.rippleColor.$clone();
                    c.a = this.rippleColor.a * a;
                    this.ripple.color = c.$clone();
                    var s = u < 0.5 ? 0.4 : pc.math.lerp(0.4, 1.0, (u - 0.5) / 0.4);
                    this.ripple.transform.localScale = this.rippleBaseScale.$clone().clone().scale( s ).clone().scale( this.rippleScale );
                }
            },
            /*PointerHand.LateUpdate end.*/


        }
    });
    /*PointerHand end.*/

    /*PopupSuggest start.*/
    Bridge.define("PopupSuggest", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            cappingTime: 0,
            panel: null,
            timer: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PopupSuggest#init", this ); }

                this.cappingTime = 120;
            }
        },
        methods: {
            /*PopupSuggest.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "PopupSuggest#Start", this ); }

                this.timer = this.cappingTime;
            },
            /*PopupSuggest.Start end.*/

            /*PopupSuggest.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "PopupSuggest#Update", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.panel, null) || this.cappingTime <= 0) {
                    return;
                }
                if (PlayableFrame.OpenCount > 0) {
                    return;
                }
                this.timer -= UnityEngine.Time.deltaTime;
                if (this.timer <= 0) {
                    this.panel.Show();
                    this.timer = this.cappingTime;
                }
            },
            /*PopupSuggest.Update end.*/


        }
    });
    /*PopupSuggest end.*/

    /*PortalGlow start.*/
    Bridge.define("PortalGlow", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            surface: null,
            swirl: null,
            glowColor: null,
            pulseSpeed: 0,
            pulseScale: 0,
            rampDuration: 0,
            baseColor: null,
            baseScale: null,
            clock: 0,
            faces: null
        },
        props: {
            Active: {
                get: function () {
if ( TRACE ) { TRACE( "PortalGlow#Active#get", this ); }

                    return this.clock >= 0;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PortalGlow#init", this ); }

                this.glowColor = new UnityEngine.Color();
                this.baseColor = new UnityEngine.Color();
                this.baseScale = new UnityEngine.Vector3();
                this.glowColor = new pc.Color( 1.0, 0.6, 1.0, 1.0 );
                this.pulseSpeed = 6.0;
                this.pulseScale = 0.12;
                this.rampDuration = 0.5;
                this.baseColor = new pc.Color( 1, 1, 1, 1 );
                this.baseScale = new pc.Vec3( 1, 1, 1 );
                this.clock = -1;
                this.faces = System.Array.init(0, null, UnityEngine.SpriteRenderer);
            }
        },
        methods: {
            /*PortalGlow.SetColor start.*/
            SetColor: function (color) {
if ( TRACE ) { TRACE( "PortalGlow#SetColor", this ); }

                for (var i = 0; i < this.faces.length; i = (i + 1) | 0) {
                    if (UnityEngine.Object.op_Implicit(this.faces[i])) {
                        this.faces[i].color = color.$clone();
                    }
                }
            },
            /*PortalGlow.SetColor end.*/

            /*PortalGlow.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "PortalGlow#Awake", this ); }

                if (UnityEngine.Object.op_Implicit(this.surface)) {
                    this.baseColor = this.surface.color.$clone();
                    this.baseScale = this.surface.transform.localScale.$clone();
                    this.faces = this.surface.GetComponentsInChildren$1(UnityEngine.SpriteRenderer, true);
                }
                if (UnityEngine.Object.op_Implicit(this.swirl)) {
                    this.swirl.Stop$2(true, UnityEngine.ParticleSystemStopBehavior.StopEmittingAndClear);
                    this.swirl.gameObject.SetActive(false);
                }
            },
            /*PortalGlow.Awake end.*/

            /*PortalGlow.Activate start.*/
            Activate: function () {
if ( TRACE ) { TRACE( "PortalGlow#Activate", this ); }

                if (this.clock >= 0) {
                    return;
                }
                this.clock = 0;
                if (UnityEngine.Object.op_Implicit(this.swirl)) {
                    this.swirl.gameObject.SetActive(true);
                    this.swirl.Play$1(true);
                }
            },
            /*PortalGlow.Activate end.*/

            /*PortalGlow.Deactivate start.*/
            Deactivate: function () {
if ( TRACE ) { TRACE( "PortalGlow#Deactivate", this ); }

                this.clock = -1;
                if (UnityEngine.Object.op_Implicit(this.surface)) {
                    this.SetColor(this.baseColor);
                    this.surface.transform.localScale = this.baseScale.$clone();
                }
                if (UnityEngine.Object.op_Implicit(this.swirl)) {
                    this.swirl.Stop$2(true, UnityEngine.ParticleSystemStopBehavior.StopEmitting);
                }
            },
            /*PortalGlow.Deactivate end.*/

            /*PortalGlow.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "PortalGlow#Update", this ); }

                if (this.clock < 0 || UnityEngine.Component.op_Equality(this.surface, null)) {
                    return;
                }
                this.clock += UnityEngine.Time.deltaTime;
                var ramp = Math.max(0, Math.min(1, this.clock / this.rampDuration));
                var pulse = (Math.sin(this.clock * this.pulseSpeed) + 1) * 0.5;
                this.SetColor(pc.Color.lerp( this.baseColor, this.glowColor, ramp * (0.6 + 0.4 * pulse) ));
                this.surface.transform.localScale = this.baseScale.$clone().clone().scale( (1 + ramp * this.pulseScale * (0.5 + pulse)) );
            },
            /*PortalGlow.Update end.*/


        }
    });
    /*PortalGlow end.*/

    /*PortalStory start.*/
    Bridge.define("PortalStory", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Instance: null
            }
        },
        fields: {
            player: null,
            portal: null,
            portalAnchor: null,
            portalGlow: null,
            secretMonster: null,
            secretModel: null,
            hand: null,
            portalHandOffset: null,
            storyText: null,
            unlockTextView: null,
            shine: null,
            appearFx: null,
            awaitText: null,
            enterText: null,
            unlockedText: null,
            introDelay: 0,
            nearDistance: 0,
            handHideDistance: 0,
            appearDuration: 0,
            endCardDelay: 0,
            step: 0,
            clock: 0,
            secretModelScale: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PortalStory#init", this ); }

                this.portalHandOffset = new UnityEngine.Vector3();
                this.secretModelScale = new UnityEngine.Vector3();
                this.portalHandOffset = new pc.Vec3( 0, 1.0, 3.0 );
                this.awaitText = "ONE MORE MORPH AWAITS!";
                this.enterText = "ENTER THE PORTAL!";
                this.unlockedText = "SECRET MORPH UNLOCKED!";
                this.introDelay = 0.8;
                this.nearDistance = 12.0;
                this.handHideDistance = 5.0;
                this.appearDuration = 0.5;
                this.endCardDelay = 2.0;
                this.step = PortalStory.Step.Intro;
                this.secretModelScale = new pc.Vec3( 1, 1, 1 );
            }
        },
        methods: {
            /*PortalStory.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "PortalStory#Awake", this ); }

                PortalStory.Instance = this;
                FindMonsterEvent.addTeleported(Bridge.fn.cacheBind(this, this.OnTeleported));
                FindMonsterEvent.addTeleportStarted(Bridge.fn.cacheBind(this, this.OnTeleportStarted));
                if (UnityEngine.Object.op_Implicit(this.secretModel)) {
                    this.secretModelScale = this.secretModel.localScale.$clone();
                }
                if (UnityEngine.Object.op_Implicit(this.secretMonster)) {
                    this.secretMonster.gameObject.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.hand)) {
                    this.hand.gameObject.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.shine)) {
                    this.shine.gameObject.SetActive(false);
                }
                // Texts may be left switched on in the scene while editing them: start hidden.
                if (UnityEngine.Object.op_Implicit(this.storyText)) {
                    this.storyText.gameObject.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.unlockTextView)) {
                    this.unlockTextView.gameObject.SetActive(false);
                }
            },
            /*PortalStory.Awake end.*/

            /*PortalStory.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "PortalStory#OnDestroy", this ); }

                FindMonsterEvent.removeTeleported(Bridge.fn.cacheBind(this, this.OnTeleported));
                FindMonsterEvent.removeTeleportStarted(Bridge.fn.cacheBind(this, this.OnTeleportStarted));
                if (UnityEngine.MonoBehaviour.op_Equality(PortalStory.Instance, this)) {
                    PortalStory.Instance = null;
                }
            },
            /*PortalStory.OnDestroy end.*/

            /*PortalStory.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "PortalStory#Update", this ); }

                this.clock += UnityEngine.Time.deltaTime;
                switch (this.step) {
                    case PortalStory.Step.Intro: 
                        // the portal guide starts only after the controls tutorial (view -> move -> jump)
                        if (UnityEngine.Object.op_Implicit(ControlsTutorial.Instance) && !ControlsTutorial.Instance.Done) {
                            this.clock = 0;
                            return;
                        }
                        if (this.clock < this.introDelay) {
                            return;
                        }
                        if (UnityEngine.Object.op_Implicit(this.hand) && UnityEngine.Object.op_Implicit(this.portalAnchor)) {
                            this.hand.Point(this.portalAnchor, this.portalHandOffset);
                        }
                        if (UnityEngine.Object.op_Implicit(this.storyText)) {
                            this.storyText.Show(this.awaitText);
                        }
                        if (UnityEngine.Object.op_Implicit(TurtorialArrow.Instance) && UnityEngine.Object.op_Implicit(this.portalAnchor) && UnityEngine.Object.op_Implicit(this.player) && !TurtorialArrow.Instance.Active) {
                            TurtorialArrow.Instance.StartDraw(this.portalAnchor, this.player.transform);
                        }
                        this.step = PortalStory.Step.GoToPortal;
                        break;
                    case PortalStory.Step.GoToPortal: 
                        if (UnityEngine.MonoBehaviour.op_Equality(this.player, null) || UnityEngine.Component.op_Equality(this.portalAnchor, null)) {
                            return;
                        }
                        var d = this.player.transform.position.$clone().sub( this.portalAnchor.position );
                        d.y = 0;
                        if (d.length() > this.nearDistance) {
                            return;
                        }
                        if (UnityEngine.Object.op_Implicit(this.portalGlow)) {
                            this.portalGlow.Activate();
                        }
                        if (UnityEngine.Object.op_Implicit(this.storyText)) {
                            this.storyText.Show(this.enterText);
                        }
                        this.step = PortalStory.Step.EnterPortal;
                        break;
                    case PortalStory.Step.EnterPortal: 
                        // Right at the portal the hand would cover the player: hide it.
                        if (UnityEngine.Object.op_Implicit(this.hand) && this.hand.gameObject.activeSelf && UnityEngine.Object.op_Implicit(this.player) && UnityEngine.Object.op_Implicit(this.portalAnchor)) {
                            var e = this.player.transform.position.$clone().sub( this.portalAnchor.position );
                            e.y = 0;
                            if (e.length() < this.handHideDistance) {
                                this.hand.Hide();
                            }
                        }
                        break;
                }
            },
            /*PortalStory.Update end.*/

            /*PortalStory.OnTeleportStarted start.*/
            OnTeleportStarted: function (used) {
if ( TRACE ) { TRACE( "PortalStory#OnTeleportStarted", this ); }

                if (UnityEngine.Object.op_Implicit(this.hand)) {
                    this.hand.Hide();
                }
                if (UnityEngine.MonoBehaviour.op_Equality(used, this.portal) && UnityEngine.Object.op_Implicit(ControlsTutorial.Instance) && !ControlsTutorial.Instance.Done) {
                    ControlsTutorial.Instance.Skip();
                }
            },
            /*PortalStory.OnTeleportStarted end.*/

            /*PortalStory.OnTeleported start.*/
            OnTeleported: function (used) {
if ( TRACE ) { TRACE( "PortalStory#OnTeleported", this ); }

                // Back from the moon without the secret morph: the start-of-game guide runs again
                // (hand + "ONE MORE MORPH AWAITS!", guide arrow to the portal, glow when near).
                if (this.step === PortalStory.Step.FindSecret && UnityEngine.MonoBehaviour.op_Inequality(used, this.portal)) {
                    if (UnityEngine.Object.op_Implicit(TurtorialArrow.Instance)) {
                        TurtorialArrow.Instance.StopDraw();
                    }
                    if (UnityEngine.Object.op_Implicit(TurtorialArrow.Instance) && UnityEngine.Object.op_Implicit(this.portalAnchor) && UnityEngine.Object.op_Implicit(this.player)) {
                        TurtorialArrow.Instance.StartDraw(this.portalAnchor, this.player.transform);
                    }
                    if (UnityEngine.Object.op_Implicit(this.portalGlow)) {
                        this.portalGlow.Deactivate();
                    }
                    this.clock = 0;
                    this.step = PortalStory.Step.Intro;
                    return;
                }
                // Entering the portal counts at any point before the unlock, even before its guide has started.
                if (this.step !== PortalStory.Step.Intro && this.step !== PortalStory.Step.GoToPortal && this.step !== PortalStory.Step.EnterPortal) {
                    return;
                }
                if (UnityEngine.MonoBehaviour.op_Inequality(used, this.portal)) {
                    return;
                }
                // On the moon the goal text stays on screen until the secret morph is unlocked
                if (UnityEngine.Object.op_Implicit(this.storyText)) {
                    this.storyText.Show(this.awaitText);
                }
                if (UnityEngine.Object.op_Implicit(this.portalGlow)) {
                    this.portalGlow.Deactivate();
                }
                if (UnityEngine.Object.op_Implicit(this.hand)) {
                    this.hand.Hide();
                }
                if (UnityEngine.Object.op_Implicit(TurtorialArrow.Instance) && UnityEngine.Component.op_Equality(TurtorialArrow.Instance.CurrentTarget, this.portalAnchor)) {
                    TurtorialArrow.Instance.StopDraw();
                }
                this.step = PortalStory.Step.FindSecret;
                this.StartCoroutine$1(this.AppearRoutine());
            },
            /*PortalStory.OnTeleported end.*/

            /*PortalStory.AppearRoutine start.*/
            AppearRoutine: function () {
if ( TRACE ) { TRACE( "PortalStory#AppearRoutine", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    fx,
                    ps,
                    t,
                    k,
                    c1,
                    c3,
                    e,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    if (UnityEngine.MonoBehaviour.op_Equality(this.secretMonster, null)) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 2;
                                        continue;
                                }
                                case 1: {
                                    return false;
                                }
                                case 2: {
                                    // Second visit: the secret morph is already there, only the guide arrow comes back
                                        if (this.secretMonster.gameObject.activeSelf) {
                                            $step = 3;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 3: {
                                    if (UnityEngine.Object.op_Implicit(TurtorialArrow.Instance) && UnityEngine.Object.op_Implicit(this.player)) {
                                            TurtorialArrow.Instance.StartDraw(this.secretMonster.transform, this.player.transform);
                                        }
                                        return false;
                                    $step = 4;
                                    continue;
                                }
                                case 4: {
                                    this.secretMonster.gameObject.SetActive(true);
                                        if (UnityEngine.Object.op_Implicit(this.appearFx)) {
                                            // Luna can only clone GameObjects (or script components), not a ParticleSystem reference
                                            fx = UnityEngine.Object.Instantiate$2(UnityEngine.GameObject, this.appearFx.gameObject, this.secretMonster.transform.position, this.secretMonster.transform.rotation);
                                            ps = fx.GetComponent(UnityEngine.ParticleSystem);
                                            if (UnityEngine.Object.op_Implicit(ps)) {
                                                ps.Play();
                                            }
                                            this.Destroy(fx, 3.0);
                                        }
                                        t = 0;
                                    $step = 5;
                                    continue;
                                }
                                case 5: {
                                    if ( t < this.appearDuration ) {
                                            $step = 6;
                                            continue;
                                        } 
                                        $step = 8;
                                        continue;
                                }
                                case 6: {
                                    t += UnityEngine.Time.deltaTime;
                                        k = Math.max(0, Math.min(1, t / this.appearDuration));
                                        c1 = 1.70158;
                                        c3 = 2.70158;
                                        e = 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2);
                                        if (UnityEngine.Object.op_Implicit(this.secretModel)) {
                                            this.secretModel.localScale = this.secretModelScale.$clone().clone().scale( UnityEngine.Mathf.LerpUnclamped(0.0, 1.0, e) );
                                        }
                                        $enumerator.current = null;
                                        $step = 7;
                                        return true;
                                }
                                case 7: {
                                    
                                        $step = 5;
                                        continue;
                                }
                                case 8: {
                                    if (UnityEngine.Object.op_Implicit(this.secretModel)) {
                                            this.secretModel.localScale = this.secretModelScale.$clone();
                                        }
                                        // On the moon the guide is the arrow line under the player's feet (not the hand)
                                        if (this.step === PortalStory.Step.FindSecret && UnityEngine.Object.op_Implicit(TurtorialArrow.Instance) && UnityEngine.Object.op_Implicit(this.player)) {
                                            TurtorialArrow.Instance.StartDraw(this.secretMonster.transform, this.player.transform);
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*PortalStory.AppearRoutine end.*/

            /*PortalStory.HandleCollected start.*/
            HandleCollected: function (monster) {
if ( TRACE ) { TRACE( "PortalStory#HandleCollected", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(monster, null) || UnityEngine.MonoBehaviour.op_Inequality(monster, this.secretMonster)) {
                    return false;
                }
                this.step = PortalStory.Step.Unlocked;
                if (UnityEngine.Object.op_Implicit(this.hand)) {
                    this.hand.Hide();
                }
                if (UnityEngine.Object.op_Implicit(this.shine)) {
                    this.shine.Play(monster.transform.position.$clone().add( monster.transform.up.$clone().clone().scale( 1.0 ) ));
                }
                if (UnityEngine.Object.op_Implicit(this.storyText)) {
                    this.storyText.Hide();
                }
                if (UnityEngine.Object.op_Implicit(this.unlockTextView)) {
                    this.unlockTextView.Show(this.unlockedText);
                }
                this.StartCoroutine$1(this.UnlockRoutine());
                return false;
            },
            /*PortalStory.HandleCollected end.*/

            /*PortalStory.UnlockRoutine start.*/
            UnlockRoutine: function () {
if ( TRACE ) { TRACE( "PortalStory#UnlockRoutine", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    $enumerator.current = null;
                                        $step = 1;
                                        return true;
                                }
                                case 1: {
                                    // the found popup opens this frame
                                    $step = 2;
                                    continue;
                                }
                                case 2: {
                                    if ( PlayableFrame.OpenCount > 0 ) {
                                            $step = 3;
                                            continue;
                                        } 
                                        $step = 5;
                                        continue;
                                }
                                case 3: {
                                    $enumerator.current = null;
                                        $step = 4;
                                        return true;
                                }
                                case 4: {
                                    
                                        $step = 2;
                                        continue;
                                }
                                case 5: {
                                    // Popup closed with its Morph button: the player morphs; end card after a moment.
                                        if (UnityEngine.Object.op_Implicit(this.unlockTextView)) {
                                            this.unlockTextView.Hide();
                                        }
                                        $enumerator.current = new UnityEngine.WaitForSeconds(this.endCardDelay);
                                        $step = 6;
                                        return true;
                                }
                                case 6: {
                                    if (UnityEngine.Object.op_Implicit(this.player)) {
                                            this.player.InputEnabled = false;
                                        }
                                        if (UnityEngine.Object.op_Implicit(LunaController.Instance)) {
                                            LunaController.Instance.ShowEndUI();
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*PortalStory.UnlockRoutine end.*/


        }
    });
    /*PortalStory end.*/

    /*PortalStory+Step start.*/
    Bridge.define("PortalStory.Step", {
        $kind: 1006,
        statics: {
            fields: {
                Intro: 0,
                GoToPortal: 1,
                EnterPortal: 2,
                FindSecret: 3,
                Unlocked: 4
            }
        }
    });
    /*PortalStory+Step end.*/

    /*RadarButton start.*/
    Bridge.define("RadarButton", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            adIcon: null,
            hint: null,
            hintDelay: 0,
            allCollectedDialog: null,
            button: null,
            activeCount: 0,
            hintClock: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "RadarButton#init", this ); }

                this.hintDelay = 45.0;
            }
        },
        methods: {
            /*RadarButton.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "RadarButton#Awake", this ); }

                this.button = this.GetComponent(UnityEngine.UI.Button);
                if (UnityEngine.Object.op_Implicit(this.button)) {
                    this.button.onClick.AddListener(Bridge.fn.cacheBind(this, this.OnClick));
                }
                if (UnityEngine.Object.op_Implicit(this.adIcon)) {
                    this.adIcon.SetActive(false);
                }
                if (UnityEngine.Object.op_Implicit(this.hint)) {
                    this.hint.SetActive(false);
                }
            },
            /*RadarButton.Awake end.*/

            /*RadarButton.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "RadarButton#Update", this ); }

                if (this.activeCount > 0 || UnityEngine.GameObject.op_Equality(this.hint, null) || this.hint.activeSelf) {
                    return;
                }
                this.hintClock += UnityEngine.Time.deltaTime;
                if (this.hintClock >= this.hintDelay) {
                    this.hint.SetActive(true);
                }
            },
            /*RadarButton.Update end.*/

            /*RadarButton.OnClick start.*/
            OnClick: function () {
if ( TRACE ) { TRACE( "RadarButton#OnClick", this ); }

                if (UnityEngine.Object.op_Implicit(this.hint)) {
                    this.hint.SetActive(false);
                }
                var manager = FindMonsterManager.Instance;
                if (UnityEngine.MonoBehaviour.op_Equality(manager, null)) {
                    return;
                }
                if (UnityEngine.Object.op_Implicit(TurtorialArrow.Instance) && TurtorialArrow.Instance.Active) {
                    return;
                }
                if (manager.AvailableMonsters() <= 0) {
                    if (UnityEngine.Object.op_Implicit(this.allCollectedDialog)) {
                        this.allCollectedDialog.Show();
                    }
                    return;
                }
                if (this.activeCount > 0) {
                    LunaController.Rewarded(Bridge.fn.cacheBind(this, this.Radar));
                } else {
                    this.Radar();
                    if (UnityEngine.Object.op_Implicit(this.adIcon)) {
                        this.adIcon.SetActive(true);
                    }
                }
            },
            /*RadarButton.OnClick end.*/

            /*RadarButton.Radar start.*/
            Radar: function () {
if ( TRACE ) { TRACE( "RadarButton#Radar", this ); }

                this.activeCount = (this.activeCount + 1) | 0;
                FindMonsterManager.Instance.ShowNearestMonster();
            },
            /*RadarButton.Radar end.*/


        }
    });
    /*RadarButton end.*/

    /*ResetMorphButton start.*/
    Bridge.define("ResetMorphButton", {
        inherits: [UnityEngine.MonoBehaviour],
        methods: {
            /*ResetMorphButton.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "ResetMorphButton#Awake", this ); }

                var button = this.GetComponent(UnityEngine.UI.Button);
                if (UnityEngine.Object.op_Implicit(button)) {
                    button.onClick.AddListener(FindMonsterEvent.DispatchResetMorph);
                }
            },
            /*ResetMorphButton.Awake end.*/


        }
    });
    /*ResetMorphButton end.*/

    /*ScaleYoyo start.*/
    Bridge.define("ScaleYoyo", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            delay: 0,
            duration: 0,
            easeType: 0,
            loops: 0,
            loopType: 0,
            animationType: 0,
            endValueV3: null,
            isRelative: false,
            autoPlay: false,
            startScale: null,
            startEuler: null,
            startRotation: null,
            time: 0,
            playing: false
        },
        props: {
            IsRotate: {
                get: function () {
if ( TRACE ) { TRACE( "ScaleYoyo#IsRotate#get", this ); }

                    return this.animationType === 3 || this.animationType === 4;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ScaleYoyo#init", this ); }

                this.endValueV3 = new UnityEngine.Vector3();
                this.startScale = new UnityEngine.Vector3();
                this.startEuler = new UnityEngine.Vector3();
                this.startRotation = new UnityEngine.Quaternion();
                this.duration = 0.5;
                this.easeType = 6;
                this.loops = -1;
                this.loopType = 1;
                this.animationType = 5;
                this.endValueV3 = new pc.Vec3( 1, 1, 1 );
                this.autoPlay = true;
            }
        },
        methods: {
            /*ScaleYoyo.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "ScaleYoyo#Awake", this ); }

                this.startScale = this.transform.localScale.$clone();
                this.startRotation = this.animationType === 3 ? this.transform.rotation.$clone() : this.transform.localRotation.$clone();
                this.startEuler = this.startRotation.getPositiveEulerAngles().$clone();
            },
            /*ScaleYoyo.Awake end.*/

            /*ScaleYoyo.OnEnable start.*/
            OnEnable: function () {
if ( TRACE ) { TRACE( "ScaleYoyo#OnEnable", this ); }

                this.time = -this.delay;
                this.playing = this.autoPlay && (this.animationType === 5 || this.IsRotate) && this.duration > 0;
                if (!this.playing) {
                    return;
                }
                this.Restore();
            },
            /*ScaleYoyo.OnEnable end.*/

            /*ScaleYoyo.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "ScaleYoyo#OnDisable", this ); }

                this.Restore();
            },
            /*ScaleYoyo.OnDisable end.*/

            /*ScaleYoyo.Restore start.*/
            Restore: function () {
if ( TRACE ) { TRACE( "ScaleYoyo#Restore", this ); }

                if (this.animationType === 5) {
                    this.transform.localScale = this.startScale.$clone();
                } else {
                    if (this.animationType === 3) {
                        this.transform.rotation = this.startRotation.$clone();
                    } else {
                        if (this.animationType === 4) {
                            this.transform.localRotation = this.startRotation.$clone();
                        }
                    }
                }
            },
            /*ScaleYoyo.Restore end.*/

            /*ScaleYoyo.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "ScaleYoyo#Update", this ); }

                var $t, $t1;
                if (!this.playing) {
                    return;
                }
                this.time += UnityEngine.Time.deltaTime;
                if (this.time < 0) {
                    return;
                }
                var cycles = this.time / this.duration;
                if (this.loops >= 0 && cycles >= UnityEngine.Mathf.Max(1, this.loops)) {
                    this.playing = false;
                    cycles = UnityEngine.Mathf.Max(1, this.loops);
                }
                var index = Math.floor(cycles);
                var t = cycles - index;
                if (!this.playing) {
                    t = 1;
                    index = UnityEngine.Mathf.Max(0, ((index - 1) | 0));
                }
                if (this.loopType === 1 && (index & 1) === 1 && this.playing) {
                    t = 1 - t;
                }
                var e = this.Ease(t);
                // Incremental: every loop starts where the previous one ended
                var steps = this.loopType === 2 ? index : 0;

                if (this.animationType === 5) {
                    var delta = (this.isRelative ? this.endValueV3.$clone() : this.endValueV3.$clone().sub( this.startScale ));
                    this.transform.localScale = this.startScale.$clone().add( delta.$clone().clone().scale( (steps + e) ) );
                } else {
                    var delta1 = this.isRelative ? this.endValueV3.$clone() : this.endValueV3.$clone().sub( this.startEuler );
                    // shortest way for absolute rotations, like DOTween's default rotate mode
                    if (!this.isRelative) {
                        delta1 = new pc.Vec3( UnityEngine.Mathf.DeltaAngle(0, delta1.x), UnityEngine.Mathf.DeltaAngle(0, delta1.y), UnityEngine.Mathf.DeltaAngle(0, delta1.z) );
                    }
                    if (this.loopType === 2 && !this.isRelative) {
                        delta1 = this.endValueV3.$clone();
                    } // incremental absolute: DOTween adds the end value each loop
                    var rot = ($t = this.startEuler.$clone().add( delta1.$clone().clone().scale( (steps + e) ) ), new pc.Quat().setFromEulerAngles_Unity( $t.x, $t.y, $t.z ));
                    if (this.animationType === 3) {
                        this.transform.rotation = rot.$clone();
                    } else {
                        this.transform.localRotation = rot.$clone();
                    }
                    if (this.loopType === 2) {
                        this.time = ($t1 = this.duration * 360.0, this.time - Math.floor(this.time / $t1) * $t1);
                    } // keep the clock small on endless spins
                }
            },
            /*ScaleYoyo.Update end.*/

            /*ScaleYoyo.Ease start.*/
            Ease: function (t) {
if ( TRACE ) { TRACE( "ScaleYoyo#Ease", this ); }

                switch (this.easeType) {
                    case 2: 
                        return 1 - Math.cos(t * UnityEngine.Mathf.PI * 0.5);
                    case 3: 
                        return Math.sin(t * UnityEngine.Mathf.PI * 0.5);
                    case 4: 
                        return -(Math.cos(UnityEngine.Mathf.PI * t) - 1) * 0.5;
                    case 5: 
                        return t * t;
                    case 6: 
                        return 1 - (1 - t) * (1 - t);
                    case 7: 
                        return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) * 0.5;
                    default: 
                        return t;
                }
            },
            /*ScaleYoyo.Ease end.*/


        }
    });
    /*ScaleYoyo end.*/

    /*ScreenDeltaInputSystem start.*/
    Bridge.define("ScreenDeltaInputSystem", {
        inherits: [UnityEngine.MonoBehaviour,UnityEngine.EventSystems.IPointerDownHandler,UnityEngine.EventSystems.IDragHandler,UnityEngine.EventSystems.IPointerUpHandler],
        fields: {
            delta: null,
            pointerId: 0
        },
        alias: [
            "OnPointerDown", "UnityEngine$EventSystems$IPointerDownHandler$OnPointerDown",
            "OnDrag", "UnityEngine$EventSystems$IDragHandler$OnDrag",
            "OnPointerUp", "UnityEngine$EventSystems$IPointerUpHandler$OnPointerUp"
        ],
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ScreenDeltaInputSystem#init", this ); }

                this.delta = new UnityEngine.Vector2();
                this.pointerId = -2147483648;
            }
        },
        methods: {
            /*ScreenDeltaInputSystem.OnPointerDown start.*/
            OnPointerDown: function (e) {
if ( TRACE ) { TRACE( "ScreenDeltaInputSystem#OnPointerDown", this ); }

                if (this.pointerId === -2147483648) {
                    this.pointerId = e.pointerId;
                }
            },
            /*ScreenDeltaInputSystem.OnPointerDown end.*/

            /*ScreenDeltaInputSystem.OnDrag start.*/
            OnDrag: function (e) {
if ( TRACE ) { TRACE( "ScreenDeltaInputSystem#OnDrag", this ); }

                if (e.pointerId === this.pointerId) {
                    this.delta = this.delta.$clone().add( e.delta.$clone() );
                }
            },
            /*ScreenDeltaInputSystem.OnDrag end.*/

            /*ScreenDeltaInputSystem.OnPointerUp start.*/
            OnPointerUp: function (e) {
if ( TRACE ) { TRACE( "ScreenDeltaInputSystem#OnPointerUp", this ); }

                if (e.pointerId === this.pointerId) {
                    this.pointerId = -2147483648;
                }
            },
            /*ScreenDeltaInputSystem.OnPointerUp end.*/

            /*ScreenDeltaInputSystem.ConsumeDelta start.*/
            ConsumeDelta: function () {
if ( TRACE ) { TRACE( "ScreenDeltaInputSystem#ConsumeDelta", this ); }

                var d = this.delta.$clone();
                this.delta = pc.Vec2.ZERO.clone();
                return d.$clone();
            },
            /*ScreenDeltaInputSystem.ConsumeDelta end.*/

            /*ScreenDeltaInputSystem.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "ScreenDeltaInputSystem#OnDisable", this ); }

                this.pointerId = -2147483648;
                this.delta = pc.Vec2.ZERO.clone();
            },
            /*ScreenDeltaInputSystem.OnDisable end.*/


        }
    });
    /*ScreenDeltaInputSystem end.*/

    /*ScreenTransition start.*/
    Bridge.define("ScreenTransition", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Instance: null
            }
        },
        fields: {
            overlay: null,
            glow: null,
            swirl: null,
            swirlInner: null,
            flash: null,
            sparkles: null,
            vortex: null,
            vortexArms: null,
            coverDuration: 0,
            holdDuration: 0,
            revealDuration: 0,
            swirlSpeed: 0,
            swirlMaxScale: 0,
            sparkleRadius: 0,
            sparkleInnerRadius: 0,
            overlayPulseColor: null,
            vortexSpeed: 0,
            sparkleSpin: 0,
            warpCamera: null,
            warpFov: 0,
            cameraRig: null,
            rollDegrees: 0,
            layers: null,
            sparkleAngle: null,
            sparkleDist: null,
            sparkleSpeed: null,
            sparklePhase: null,
            overlayBaseColor: null,
            baseFov: 0,
            clock: 0,
            elapsed: 0,
            vortexAngle: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ScreenTransition#init", this ); }

                this.overlayPulseColor = new UnityEngine.Color();
                this.overlayBaseColor = new UnityEngine.Color();
                this.sparkles = new (System.Collections.Generic.List$1(UnityEngine.UI.Image)).ctor();
                this.vortexArms = new (System.Collections.Generic.List$1(UnityEngine.UI.Image)).ctor();
                this.coverDuration = 0.75;
                this.holdDuration = 0.5;
                this.revealDuration = 0.9;
                this.swirlSpeed = 420.0;
                this.swirlMaxScale = 4.0;
                this.sparkleRadius = 900.0;
                this.sparkleInnerRadius = 260.0;
                this.overlayPulseColor = new pc.Color( 0.75, 0.2, 0.95, 1.0 );
                this.vortexSpeed = 720.0;
                this.sparkleSpin = 120.0;
                this.warpFov = 80.0;
                this.rollDegrees = 720.0;
                this.layers = new (System.Collections.Generic.Dictionary$2(UnityEngine.UI.Image,ScreenTransition.Layer)).ctor();
                this.baseFov = -1;
            }
        },
        methods: {
            /*ScreenTransition.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "ScreenTransition#Awake", this ); }

                ScreenTransition.Instance = this;
                if (UnityEngine.Component.op_Equality(this.warpCamera, null)) {
                    this.warpCamera = UnityEngine.Camera.main;
                }
                this.Register(this.overlay);
                this.Register(this.glow);
                this.Register(this.swirl);
                this.Register(this.swirlInner);
                this.Register(this.flash);
                for (var i = 0; i < this.sparkles.Count; i = (i + 1) | 0) {
                    this.Register(this.sparkles.getItem(i));
                }
                for (var i1 = 0; i1 < this.vortexArms.Count; i1 = (i1 + 1) | 0) {
                    this.Register(this.vortexArms.getItem(i1));
                }
                if (UnityEngine.MonoBehaviour.op_Equality(this.cameraRig, null) && UnityEngine.Object.op_Implicit(this.warpCamera)) {
                    this.cameraRig = this.FindCameraRig();
                }
                if (UnityEngine.Object.op_Implicit(this.overlay)) {
                    this.overlayBaseColor = this.overlay.color.$clone();
                }
                var n = this.sparkles.Count;
                this.sparkleAngle = System.Array.init(n, 0, System.Single);
                this.sparkleDist = System.Array.init(n, 0, System.Single);
                this.sparkleSpeed = System.Array.init(n, 0, System.Single);
                this.sparklePhase = System.Array.init(n, 0, System.Single);
                for (var i2 = 0; i2 < n; i2 = (i2 + 1) | 0) {
                    this.sparkleAngle[i2] = i2 * (360.0 / UnityEngine.Mathf.Max(1, n)) + UnityEngine.Random.Range$1(-10.0, 10.0);
                    this.sparkleDist[i2] = UnityEngine.Random.Range$1(0.55, 1.0);
                    this.sparkleSpeed[i2] = UnityEngine.Random.Range$1(0.7, 1.3);
                    this.sparklePhase[i2] = UnityEngine.Random.Range$1(0.0, 6.28318548);
                }
                this.HideAll();
            },
            /*ScreenTransition.Awake end.*/

            /*ScreenTransition.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "ScreenTransition#OnDestroy", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(ScreenTransition.Instance, this)) {
                    ScreenTransition.Instance = null;
                }
            },
            /*ScreenTransition.OnDestroy end.*/

            /*ScreenTransition.FindCameraRig start.*/
            FindCameraRig: function () {
if ( TRACE ) { TRACE( "ScreenTransition#FindCameraRig", this ); }

                var character = UnityEngine.Object.op_Implicit(FindMonsterManager.Instance) ? FindMonsterManager.Instance.PlayerTransform.GetComponent(FMCharacter) : null;
                return UnityEngine.Object.op_Implicit(character) ? character.GetComponent(FM3rdInput) : null;
            },
            /*ScreenTransition.FindCameraRig end.*/

            /*ScreenTransition.Register start.*/
            Register: function (image) {
if ( TRACE ) { TRACE( "ScreenTransition#Register", this ); }

                var $t;
                if (UnityEngine.MonoBehaviour.op_Equality(image, null) || this.layers.containsKey(image)) {
                    return;
                }
                image.raycastTarget = false;
                this.layers.setItem(image, ($t = new ScreenTransition.Layer(), $t.image = image, $t.alpha = image.color.a, $t.scale = image.rectTransform.localScale.$clone(), $t));
            },
            /*ScreenTransition.Register end.*/

            /*ScreenTransition.SetAlpha start.*/
            SetAlpha: function (image, k) {
if ( TRACE ) { TRACE( "ScreenTransition#SetAlpha", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(image, null)) {
                    return;
                }
                var l = { };
                if (!this.layers.tryGetValue(image, l)) {
                    return;
                }
                var c = image.color.$clone();
                c.a = l.v.alpha * Math.max(0, Math.min(1, k));
                image.color = c.$clone();
                image.enabled = k > 0.001;
            },
            /*ScreenTransition.SetAlpha end.*/

            /*ScreenTransition.SetScale start.*/
            SetScale: function (image, s) {
if ( TRACE ) { TRACE( "ScreenTransition#SetScale", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(image, null)) {
                    return;
                }
                var l = { };
                if (!this.layers.tryGetValue(image, l)) {
                    return;
                }
                image.rectTransform.localScale = l.v.scale.$clone().clone().scale( s );
            },
            /*ScreenTransition.SetScale end.*/

            /*ScreenTransition.HideAll start.*/
            HideAll: function () {
if ( TRACE ) { TRACE( "ScreenTransition#HideAll", this ); }

                var $t;
                $t = Bridge.getEnumerator(this.layers.Values);
                try {
                    while ($t.moveNext()) {
                        var l = $t.Current;
                        this.SetAlpha(l.image, 0);
                    }
                } finally {
                    if (Bridge.is($t, System.IDisposable)) {
                        $t.System$IDisposable$Dispose();
                    }
                }
            },
            /*ScreenTransition.HideAll end.*/

            /*ScreenTransition.Animate start.*/
            Animate: function (phase, dt) {
if ( TRACE ) { TRACE( "ScreenTransition#Animate", this ); }

                var $t;
                this.clock += dt;
                this.elapsed += dt;
                var cover = Math.max(0, Math.min(1, phase));
                var reveal = Math.max(0, Math.min(1, phase - 1.0));
                var shown = phase <= 1 ? cover : 1 - reveal;

                // Veil: ease in, pulsing between the base and a brighter magenta
                if (UnityEngine.Object.op_Implicit(this.overlay)) {
                    this.SetAlpha(this.overlay, shown * shown * (3 - 2 * shown));
                    var pulse = (Math.sin(this.clock * 7.0) + 1) * 0.5;
                    var c = pc.Color.lerp( this.overlayBaseColor, this.overlayPulseColor, pulse * 0.6 );
                    c.a = this.overlay.color.a;
                    this.overlay.color = c.$clone();
                }
                // Breathing glow behind the rings
                this.SetAlpha(this.glow, Math.max(0, Math.min(1, shown * 1.5)));
                this.SetScale(this.glow, pc.math.lerp(0.6, 1.6, cover) * (1 + Math.sin(this.clock * 5.0) * 0.08) + reveal * 1.5);

                // Counter-rotating energy rings
                var ringScale = phase <= 1 ? pc.math.lerp(0.2, this.swirlMaxScale * 0.55, cover) : pc.math.lerp(this.swirlMaxScale * 0.55, this.swirlMaxScale * 1.2, reveal);
                this.SetAlpha(this.swirl, Math.max(0, Math.min(1, cover * 2.0)) * (1 - reveal * reveal));
                this.SetScale(this.swirl, ringScale * (1 + Math.sin(this.clock * 9.0) * 0.05));
                if (UnityEngine.Object.op_Implicit(this.swirl)) {
                    this.swirl.rectTransform.Rotate(0, 0, -this.swirlSpeed * dt);
                }
                this.SetAlpha(this.swirlInner, Math.max(0, Math.min(1, cover * 2.0 - 0.3)) * (1 - reveal));
                this.SetScale(this.swirlInner, ringScale * 0.55 * (1 + Math.sin(this.clock * 11.0 + 1.0) * 0.08));
                if (UnityEngine.Object.op_Implicit(this.swirlInner)) {
                    this.swirlInner.rectTransform.Rotate(0, 0, this.swirlSpeed * 1.6 * dt);
                }

                // Vortex arms: a spinning whirl that speeds up while covering and keeps turning as it opens out
                var spin = phase <= 1 ? pc.math.lerp(0.3, 1.0, cover) : pc.math.lerp(1.0, 0.4, reveal);
                this.vortexAngle -= this.vortexSpeed * spin * dt;
                if (UnityEngine.Object.op_Implicit(this.vortex)) {
                    this.vortex.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, this.vortexAngle );
                    this.vortex.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( (phase <= 1 ? pc.math.lerp(1.6, 0.9, cover) : pc.math.lerp(0.9, 2.2, reveal)) );
                }
                for (var i = 0; i < this.vortexArms.Count; i = (i + 1) | 0) {
                    this.SetAlpha(this.vortexArms.getItem(i), Math.max(0, Math.min(1, cover * 1.6)) * (1 - reveal) * (0.75 + 0.25 * Math.sin(this.clock * 8.0 + i)));
                }

                // Camera spin: eases in, peaks around the jump, eases out upright
                if (UnityEngine.Object.op_Implicit(this.cameraRig)) {
                    var total = this.coverDuration + this.holdDuration + this.revealDuration;
                    var u = Math.max(0, Math.min(1, this.elapsed / UnityEngine.Mathf.Max(0.01, total)));
                    var e = u * u * u * (u * (u * 6 - 15) + 10); // smootherstep
                    this.cameraRig.extraRoll = ($t = this.rollDegrees * e + 180.0, $t - Math.floor($t / 360.0) * 360.0) - 180.0;
                }

                // Sparkles: spiral inward while covering, burst outward on arrival, twinkling all the time
                for (var i1 = 0; i1 < this.sparkles.Count; i1 = (i1 + 1) | 0) {
                    var s = this.sparkles.getItem(i1);
                    if (UnityEngine.MonoBehaviour.op_Equality(s, null)) {
                        continue;
                    }
                    var r;
                    if (phase <= 1) {
                        r = pc.math.lerp(this.sparkleRadius * this.sparkleDist[i1], this.sparkleInnerRadius * this.sparkleDist[i1], Math.pow(cover, 0.8));
                    } else {
                        r = pc.math.lerp(this.sparkleInnerRadius * this.sparkleDist[i1], this.sparkleRadius * 1.3 * this.sparkleDist[i1], 1 - (1 - reveal) * (1 - reveal));
                    }
                    // whirlpool: the closer to the centre, the faster they turn; every other one turns the other way
                    var dir = (i1 & 1) === 0 ? 1.0 : -0.6;
                    this.sparkleAngle[i1] += dir * this.sparkleSpin * this.sparkleSpeed[i1] * Math.max(1.0, Math.min(this.sparkleRadius / UnityEngine.Mathf.Max(r, 80.0), 5.0)) * dt;
                    var a = this.sparkleAngle[i1] * UnityEngine.Mathf.Deg2Rad;
                    s.rectTransform.anchoredPosition = new pc.Vec2( Math.cos(a), Math.sin(a) ).scale( r );
                    s.rectTransform.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, this.clock * 90.0 * this.sparkleSpeed[i1] );
                    var twinkle = 0.55 + 0.45 * Math.sin(this.clock * 14.0 * this.sparkleSpeed[i1] + this.sparklePhase[i1]);
                    this.SetScale(s, twinkle * (phase <= 1 ? 0.6 + cover * 0.6 : 1.2 - reveal * 0.6));
                    this.SetAlpha(s, Math.max(0, Math.min(1, cover * 2.5)) * (1 - reveal) * (0.4 + 0.6 * twinkle));
                }

                // Camera pulled into the portal, then released
                if (UnityEngine.Object.op_Implicit(this.warpCamera)) {
                    if (this.baseFov < 0) {
                        this.baseFov = this.warpCamera.fieldOfView;
                    }
                    var w = phase <= 1 ? cover * cover : 1 - reveal;
                    this.warpCamera.fieldOfView = pc.math.lerp(this.baseFov, this.warpFov, w);
                }
            },
            /*ScreenTransition.Animate end.*/

            /*ScreenTransition.Flash start.*/
            Flash: function (k) {
if ( TRACE ) { TRACE( "ScreenTransition#Flash", this ); }

                this.SetAlpha(this.flash, k);
            },
            /*ScreenTransition.Flash end.*/

            /*ScreenTransition.Cover start.*/
            Cover: function () {
if ( TRACE ) { TRACE( "ScreenTransition#Cover", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    t,
                    dt,
                    h,
                    dt1,
                    k,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    this.clock = 0;
                                        this.elapsed = 0;
                                        if (UnityEngine.MonoBehaviour.op_Equality(this.cameraRig, null)) {
                                            this.cameraRig = this.FindCameraRig();
                                        }
                                        if (UnityEngine.Object.op_Implicit(this.warpCamera)) {
                                            this.baseFov = this.warpCamera.fieldOfView;
                                        }
                                        t = 0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( t < this.coverDuration ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    dt = UnityEngine.Time.unscaledDeltaTime;
                                        t += dt;
                                        this.Animate(Math.max(0, Math.min(1, t / this.coverDuration)), dt);
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    // Hold: fully covered, rings keep spinning; a white flash peaks in the middle (the jump happens after)
                                        h = 0;
                                    $step = 5;
                                    continue;
                                }
                                case 5: {
                                    if ( h < this.holdDuration ) {
                                            $step = 6;
                                            continue;
                                        } 
                                        $step = 8;
                                        continue;
                                }
                                case 6: {
                                    dt1 = UnityEngine.Time.unscaledDeltaTime;
                                        h += dt1;
                                        this.Animate(1, dt1);
                                        k = Math.max(0, Math.min(1, h / this.holdDuration));
                                        this.Flash(Math.sin(k * UnityEngine.Mathf.PI) * 0.85);
                                        $enumerator.current = null;
                                        $step = 7;
                                        return true;
                                }
                                case 7: {
                                    
                                        $step = 5;
                                        continue;
                                }
                                case 8: {
                                    this.Flash(0);

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*ScreenTransition.Cover end.*/

            /*ScreenTransition.Reveal start.*/
            Reveal: function () {
if ( TRACE ) { TRACE( "ScreenTransition#Reveal", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    t,
                    dt,
                    k,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    t = 0;
                                    $step = 1;
                                    continue;
                                }
                                case 1: {
                                    if ( t < this.revealDuration ) {
                                            $step = 2;
                                            continue;
                                        } 
                                        $step = 4;
                                        continue;
                                }
                                case 2: {
                                    dt = UnityEngine.Time.unscaledDeltaTime;
                                        t += dt;
                                        k = Math.max(0, Math.min(1, t / this.revealDuration));
                                        this.Animate(1 + k, dt);
                                        this.Flash(k < 0.15 ? (1 - k / 0.15) * 0.5 : 0);
                                        $enumerator.current = null;
                                        $step = 3;
                                        return true;
                                }
                                case 3: {
                                    
                                        $step = 1;
                                        continue;
                                }
                                case 4: {
                                    this.HideAll();
                                        if (UnityEngine.Object.op_Implicit(this.warpCamera) && this.baseFov > 0) {
                                            this.warpCamera.fieldOfView = this.baseFov;
                                        }
                                        if (UnityEngine.Object.op_Implicit(this.cameraRig)) {
                                            this.cameraRig.extraRoll = 0;
                                        }

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*ScreenTransition.Reveal end.*/


        }
    });
    /*ScreenTransition end.*/

    /*ScreenTransition+Layer start.*/
    Bridge.define("ScreenTransition.Layer", {
        $kind: 1002,
        fields: {
            image: null,
            alpha: 0,
            scale: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ScreenTransition.Layer#init", this ); }

                this.scale = new UnityEngine.Vector3();
            }
        }
    });
    /*ScreenTransition+Layer end.*/

    /*ShineBurst start.*/
    Bridge.define("ShineBurst", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            sprite: null,
            duration: 0,
            startScale: 0,
            endScale: 0,
            clock: 0,
            baseColor: null,
            cam: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ShineBurst#init", this ); }

                this.baseColor = new UnityEngine.Color();
                this.duration = 0.9;
                this.startScale = 0.5;
                this.endScale = 8.0;
                this.clock = -1;
                this.baseColor = new pc.Color( 1, 1, 1, 1 );
            }
        },
        methods: {
            /*ShineBurst.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "ShineBurst#Awake", this ); }

                if (UnityEngine.Component.op_Equality(this.sprite, null)) {
                    this.sprite = this.GetComponentInChildren(UnityEngine.SpriteRenderer, true);
                }
                if (UnityEngine.Object.op_Implicit(this.sprite)) {
                    this.baseColor = this.sprite.color.$clone();
                }
            },
            /*ShineBurst.Awake end.*/

            /*ShineBurst.Play start.*/
            Play: function (position) {
if ( TRACE ) { TRACE( "ShineBurst#Play", this ); }

                this.transform.position = position.$clone();
                this.gameObject.SetActive(true);
                this.clock = 0;
                this.Update();
            },
            /*ShineBurst.Play end.*/

            /*ShineBurst.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "ShineBurst#Update", this ); }

                if (this.clock < 0) {
                    return;
                }
                if (UnityEngine.Component.op_Equality(this.cam, null)) {
                    this.cam = UnityEngine.Camera.main;
                }
                this.clock += UnityEngine.Time.deltaTime;
                var k = Math.max(0, Math.min(1, this.clock / this.duration));
                var e = 1 - (1 - k) * (1 - k);
                this.transform.localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( pc.math.lerp(this.startScale, this.endScale, e) );
                if (UnityEngine.Object.op_Implicit(this.cam)) {
                    this.transform.rotation = new pc.Quat().lookRotation( this.transform.position.$clone().sub( this.cam.transform.position ), this.cam.transform.up );
                }
                if (UnityEngine.Object.op_Implicit(this.sprite)) {
                    var c = this.baseColor.$clone();
                    c.a = this.baseColor.a * (k < 0.2 ? k / 0.2 : 1 - (k - 0.2) / 0.8);
                    this.sprite.color = c.$clone();
                }
                if (k >= 1) {
                    this.clock = -1;
                    this.gameObject.SetActive(false);
                }
            },
            /*ShineBurst.Update end.*/


        }
    });
    /*ShineBurst end.*/

    /*SolidBox start.*/
    Bridge.define("SolidBox", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                All: null
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "SolidBox#init", this ); }

                    this.All = new (System.Collections.Generic.List$1(SolidBox)).ctor();
                }
            },
            methods: {
                /*SolidBox.PushOut:static start.*/
                PushOut: function (controller) {
if ( TRACE ) { TRACE( "SolidBox#PushOut", this ); }

                    if (UnityEngine.Component.op_Equality(controller, null) || SolidBox.All.Count === 0) {
                        return;
                    }
                    var t = controller.transform;
                    for (var i = 0; i < SolidBox.All.Count; i = (i + 1) | 0) {
                        var push = { v : new UnityEngine.Vector3() };
                        if (UnityEngine.Object.op_Implicit(SolidBox.All.getItem(i)) && UnityEngine.Object.op_Implicit(SolidBox.All.getItem(i).box) && SolidBox.All.getItem(i).Penetration(t.position, controller, push)) {
                            controller.enabled = false;
                            t.position = t.position.$clone().add( push.v );
                            controller.enabled = true;
                        }
                    }
                },
                /*SolidBox.PushOut:static end.*/


            }
        },
        fields: {
            liftOntoTop: 0,
            box: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "SolidBox#init", this ); }

                this.liftOntoTop = 0.4;
            }
        },
        methods: {
            /*SolidBox.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "SolidBox#Awake", this ); }

                this.box = this.GetComponent(UnityEngine.BoxCollider);
            },
            /*SolidBox.Awake end.*/

            /*SolidBox.OnEnable start.*/
            OnEnable: function () {
if ( TRACE ) { TRACE( "SolidBox#OnEnable", this ); }

                if (!SolidBox.All.contains(this)) {
                    SolidBox.All.add(this);
                }
            },
            /*SolidBox.OnEnable end.*/

            /*SolidBox.OnDisable start.*/
            OnDisable: function () {
if ( TRACE ) { TRACE( "SolidBox#OnDisable", this ); }

                SolidBox.All.remove(this);
            },
            /*SolidBox.OnDisable end.*/

            /*SolidBox.Penetration start.*/
            Penetration: function (position, controller, push) {
if ( TRACE ) { TRACE( "SolidBox#Penetration", this ); }

                push.v = pc.Vec3.ZERO.clone();
                var half = this.box.size.$clone().clone().scale( 0.5 );
                var radius = controller.radius;
                var feet = position.y + controller.center.y - controller.height * 0.5;
                var head = feet + controller.height;
                var centre = this.transform.TransformPoint$1(this.box.center);
                var top = centre.y + half.y, bottom = centre.y - half.y;
                if (feet >= top - 0.05 || head <= bottom) {
                    return false;
                }

                // horizontal position in the box's own axes
                var local = this.transform.rotation.clone().invert().transformVector( (position.$clone().sub( centre )) );
                var dx = half.x + radius - Math.abs(local.x);
                var dz = half.z + radius - Math.abs(local.z);
                if (dx <= 0.0 || dz <= 0.0) {
                    return false;
                }

                var up = top - feet;
                if (up <= this.liftOntoTop && up < dx && up < dz) {
                    push.v = pc.Vec3.UP.clone().clone().scale( (up + 0.01) );
                    return true;
                }
                var localPush = dx < dz ? new pc.Vec3( (local.x >= 0.0 ? 1.0 : -1.0) * (dx + 0.01), 0.0, 0.0 ) : new pc.Vec3( 0.0, 0.0, (local.z >= 0.0 ? 1.0 : -1.0) * (dz + 0.01) );
                push.v = this.transform.rotation.transformVector( localPush );
                return true;
            },
            /*SolidBox.Penetration end.*/


        }
    });
    /*SolidBox end.*/

    /*StoryTextView start.*/
    Bridge.define("StoryTextView", {
        inherits: [UnityEngine.MonoBehaviour],
        fields: {
            label: null,
            popDuration: 0,
            pulseAmount: 0,
            pulseSpeed: 0,
            fadeDuration: 0,
            clock: 0,
            fadeClock: 0,
            baseAlpha: 0,
            baseScale: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "StoryTextView#init", this ); }

                this.baseScale = new UnityEngine.Vector3();
                this.popDuration = 0.35;
                this.pulseAmount = 0.05;
                this.pulseSpeed = 4.0;
                this.fadeDuration = 0.25;
                this.clock = -1;
                this.fadeClock = -1;
                this.baseAlpha = 1;
                this.baseScale = new pc.Vec3( 1, 1, 1 );
            }
        },
        methods: {
            /*StoryTextView.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "StoryTextView#Awake", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(this.label, null)) {
                    this.label = this.GetComponent(TMPro.TMP_Text);
                }
                this.baseScale = this.transform.localScale.$clone();
                if (UnityEngine.Object.op_Implicit(this.label)) {
                    this.baseAlpha = this.label.color.a;
                }
                // The object starts inactive in the scene; Show() turns it on.
            },
            /*StoryTextView.Awake end.*/

            /*StoryTextView.Show start.*/
            Show: function (text) {
if ( TRACE ) { TRACE( "StoryTextView#Show", this ); }

                if (UnityEngine.Object.op_Implicit(this.label)) {
                    this.label.text = text;
                    this.SetAlpha(1);
                }
                this.gameObject.SetActive(true);
                this.clock = 0;
                this.fadeClock = -1;
                this.transform.localScale = this.baseScale.$clone().clone().scale( 0.3 );
            },
            /*StoryTextView.Show end.*/

            /*StoryTextView.Hide start.*/
            Hide: function () {
if ( TRACE ) { TRACE( "StoryTextView#Hide", this ); }

                if (!this.gameObject.activeSelf) {
                    return;
                }
                this.fadeClock = 0;
            },
            /*StoryTextView.Hide end.*/

            /*StoryTextView.SetAlpha start.*/
            SetAlpha: function (k) {
if ( TRACE ) { TRACE( "StoryTextView#SetAlpha", this ); }

                if (!UnityEngine.Object.op_Implicit(this.label)) {
                    return;
                }
                var c = this.label.color.$clone();
                c.a = this.baseAlpha * k;
                this.label.color = c.$clone();
            },
            /*StoryTextView.SetAlpha end.*/

            /*StoryTextView.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "StoryTextView#Update", this ); }

                if (this.clock < 0) {
                    return;
                }
                this.clock += UnityEngine.Time.unscaledDeltaTime;
                var t = Math.max(0, Math.min(1, this.clock / this.popDuration));
                var c1 = 1.70158, c3 = 2.70158;
                var pop = 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
                var pulse = t >= 1 ? 1 + Math.sin((this.clock - this.popDuration) * this.pulseSpeed) * this.pulseAmount : 1;
                this.transform.localScale = this.baseScale.$clone().clone().scale( UnityEngine.Mathf.LerpUnclamped(0.3, 1.0, pop) ).clone().scale( pulse );

                if (this.fadeClock >= 0) {
                    this.fadeClock += UnityEngine.Time.unscaledDeltaTime;
                    var f = Math.max(0, Math.min(1, this.fadeClock / this.fadeDuration));
                    this.SetAlpha(1 - f);
                    if (f >= 1) {
                        this.clock = -1;
                        this.fadeClock = -1;
                        this.transform.localScale = this.baseScale.$clone();
                        this.gameObject.SetActive(false);
                    }
                }
            },
            /*StoryTextView.Update end.*/


        }
    });
    /*StoryTextView end.*/

    /*TeleportPortal start.*/
    Bridge.define("TeleportPortal", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Cooldown: 0,
                lastTeleportTime: 0,
                busy: false
            },
            ctors: {
                init: function () {
if ( TRACE ) { TRACE( "TeleportPortal#init", this ); }

                    this.Cooldown = 1.0;
                    this.lastTeleportTime = -10.0;
                }
            }
        },
        fields: {
            planet: null,
            pos: null,
            isPlanet: false,
            touchPadding: null,
            teleportSound: null,
            volume: null,
            hasVolume: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "TeleportPortal#init", this ); }

                this.touchPadding = new UnityEngine.Vector3();
                this.volume = new UnityEngine.Bounds();
                this.isPlanet = true;
                this.touchPadding = new pc.Vec3( 1.0, 1.0, 1.0 );
            }
        },
        methods: {
            /*TeleportPortal.Start start.*/
            Start: function () {
if ( TRACE ) { TRACE( "TeleportPortal#Start", this ); }

                var c = this.GetComponent(UnityEngine.Collider);
                if (UnityEngine.Object.op_Implicit(c)) {
                    // A copy: in Luna Bounds is a reference type and collider bounds are live.
                    this.volume = new pc.BoundingBox( c.bounds.center.$clone(), c.bounds.halfExtents.$clone().scale( 2 ).$clone().add( this.touchPadding ).scale( 0.5 ) );
                    this.hasVolume = true;
                    c.enabled = false;
                }
            },
            /*TeleportPortal.Start end.*/

            /*TeleportPortal.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "TeleportPortal#OnDestroy", this ); }

                TeleportPortal.busy = false;
            },
            /*TeleportPortal.OnDestroy end.*/

            /*TeleportPortal.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "TeleportPortal#Update", this ); }

                if (TeleportPortal.busy || !this.hasVolume || UnityEngine.Component.op_Equality(this.pos, null) || UnityEngine.MonoBehaviour.op_Equality(FindMonsterManager.Instance, null)) {
                    return;
                }
                if (UnityEngine.Time.time - TeleportPortal.lastTeleportTime < TeleportPortal.Cooldown) {
                    return;
                }
                var player = FindMonsterManager.Instance.PlayerTransform;
                if (UnityEngine.Component.op_Equality(player, null)) {
                    return;
                }
                if (!this.volume.containsPoint( player.position.$clone() ) && !this.volume.containsPoint( player.position.$clone().add( player.up ) )) {
                    return;
                }

                var character = player.GetComponent(FMCharacter);
                if (UnityEngine.MonoBehaviour.op_Equality(character, null)) {
                    return;
                }
                this.StartCoroutine$1(this.TeleportRoutine(character));
            },
            /*TeleportPortal.Update end.*/

            /*TeleportPortal.TeleportRoutine start.*/
            TeleportRoutine: function (character) {
if ( TRACE ) { TRACE( "TeleportPortal#TeleportRoutine", this ); }

                var $step = 0,
                    $jumpFromFinally,
                    $returnValue,
                    transition,
                    input,
                    $async_e;

                var $enumerator = new Bridge.GeneratorEnumerator(Bridge.fn.bind(this, function () {
                    try {
                        for (;;) {
                            switch ($step) {
                                case 0: {
                                    TeleportPortal.busy = true;
                                        if (this.teleportSound != null) {
                                            this.teleportSound.Play();
                                        }
                                        FindMonsterEvent.DispatchTeleportStarted(this);
                                        transition = ScreenTransition.Instance;
                                        if (UnityEngine.Object.op_Implicit(transition)) {
                                            $step = 1;
                                            continue;
                                        } 
                                        $step = 3;
                                        continue;
                                }
                                case 1: {
                                    character.InputEnabled = false;
                                        $enumerator.current = this.StartCoroutine$1(transition.Cover());
                                        $step = 2;
                                        return true;
                                }
                                case 2: {
                                    $step = 3;
                                    continue;
                                }
                                case 3: {
                                    TeleportPortal.lastTeleportTime = UnityEngine.Time.time;
                                        character.EnablePlanet(this.planet, this.isPlanet);
                                        character.SetPosition(this.pos.position);
                                        character.SetRotation(this.pos.rotation);
                                        input = character.GetComponent(FM3rdInput);
                                        if (UnityEngine.Object.op_Implicit(input)) {
                                            input.EnablePlanet(this.planet, this.isPlanet);
                                            input.ResetCameraToPlayerBack();
                                        }
                                        if (UnityEngine.Object.op_Implicit(FindMonsterManager.Instance)) {
                                            FindMonsterManager.Instance.OnTeleported(this.transform);
                                        }
                                        FindMonsterEvent.DispatchTeleported(this);

                                        if (UnityEngine.Object.op_Implicit(transition)) {
                                            $step = 4;
                                            continue;
                                        } 
                                        $step = 6;
                                        continue;
                                }
                                case 4: {
                                    $enumerator.current = this.StartCoroutine$1(transition.Reveal());
                                        $step = 5;
                                        return true;
                                }
                                case 5: {
                                    character.InputEnabled = true;
                                    $step = 6;
                                    continue;
                                }
                                case 6: {
                                    TeleportPortal.lastTeleportTime = UnityEngine.Time.time;
                                        TeleportPortal.busy = false;

                                }
                                default: {
                                    return false;
                                }
                            }
                        }
                    } catch($async_e1) {
                        $async_e = System.Exception.create($async_e1);
                        throw $async_e;
                    }
                }));
                return $enumerator;
            },
            /*TeleportPortal.TeleportRoutine end.*/


        }
    });
    /*TeleportPortal end.*/

    /*TurtorialArrow start.*/
    Bridge.define("TurtorialArrow", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            fields: {
                Instance: null
            }
        },
        fields: {
            lineRenderer: null,
            offset: null,
            planetSegments: 0,
            positionDraws: null,
            arc: null,
            currentTarget: null,
            characterTrans: null,
            character: null,
            active: false,
            baseRotation: null
        },
        props: {
            Active: {
                get: function () {
if ( TRACE ) { TRACE( "TurtorialArrow#Active#get", this ); }

                    return this.active;
                }
            },
            CurrentTarget: {
                get: function () {
if ( TRACE ) { TRACE( "TurtorialArrow#CurrentTarget#get", this ); }

                    return this.currentTarget;
                }
            }
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "TurtorialArrow#init", this ); }

                this.offset = new UnityEngine.Vector3();
                this.baseRotation = new UnityEngine.Quaternion();
                this.planetSegments = 16;
                this.positionDraws = System.Array.init(2, function (){
                    return new UnityEngine.Vector3();
                }, UnityEngine.Vector3);
            }
        },
        methods: {
            /*TurtorialArrow.Awake start.*/
            Awake: function () {
if ( TRACE ) { TRACE( "TurtorialArrow#Awake", this ); }

                TurtorialArrow.Instance = this;
                this.baseRotation = this.transform.rotation.$clone();
                if (UnityEngine.Object.op_Implicit(this.lineRenderer)) {
                    this.lineRenderer.positionCount = 0;
                }
            },
            /*TurtorialArrow.Awake end.*/

            /*TurtorialArrow.OnDestroy start.*/
            OnDestroy: function () {
if ( TRACE ) { TRACE( "TurtorialArrow#OnDestroy", this ); }

                if (UnityEngine.MonoBehaviour.op_Equality(TurtorialArrow.Instance, this)) {
                    TurtorialArrow.Instance = null;
                }
            },
            /*TurtorialArrow.OnDestroy end.*/

            /*TurtorialArrow.StartDraw start.*/
            StartDraw: function (target, start) {
if ( TRACE ) { TRACE( "TurtorialArrow#StartDraw", this ); }

                this.active = true;
                this.enabled = true;
                this.currentTarget = target;
                this.characterTrans = start;
                this.character = UnityEngine.Object.op_Implicit(start) ? start.GetComponent(FMCharacter) : null;
            },
            /*TurtorialArrow.StartDraw end.*/

            /*TurtorialArrow.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "TurtorialArrow#Update", this ); }

                if (UnityEngine.Component.op_Equality(this.lineRenderer, null)) {
                    return;
                }
                if (UnityEngine.Component.op_Equality(this.currentTarget, null) || UnityEngine.Component.op_Equality(this.characterTrans, null)) {
                    this.lineRenderer.positionCount = 0;
                    return;
                }

                if (UnityEngine.Object.op_Implicit(this.character) && this.character.IsOnPlanet && this.character.PlanetRadius > 0) {
                    var c = this.character.PlanetCenter.$clone();
                    var r = this.character.PlanetRadius + this.offset.y;
                    var a = (this.characterTrans.position.$clone().sub( c )).clone().normalize().$clone();
                    var b = (this.currentTarget.position.$clone().sub( c )).clone().normalize().$clone();
                    var n = UnityEngine.Mathf.Max(2, this.planetSegments);
                    if (this.arc == null || this.arc.length !== n) {
                        this.arc = System.Array.init(n, function (){
                            return new UnityEngine.Vector3();
                        }, UnityEngine.Vector3);
                    }
                    for (var i = 0; i < n; i = (i + 1) | 0) {
                        this.arc[i] = c.$clone().add( new pc.Vec3().slerp( a, b, i / (((n - 1) | 0)) ).clone().normalize().$clone().clone().scale( r ) );
                    }
                    this.lineRenderer.positionCount = n;
                    this.lineRenderer.SetPositions(this.arc);
                    // the line lies flat in its local plane: tilt that plane to the surface under the middle of the arc
                    this.transform.rotation = new pc.Quat().fromToQuaternion( pc.Vec3.UP.clone(), new pc.Vec3().slerp( a, b, 0.5 ).clone().normalize() ).clone().mul( this.baseRotation );
                    return;
                }

                this.transform.rotation = this.baseRotation.$clone();
                this.lineRenderer.positionCount = this.positionDraws.length;
                this.positionDraws[0] = this.characterTrans.position.$clone().add( this.offset );
                this.positionDraws[1] = this.currentTarget.position.$clone().add( this.offset );
                this.lineRenderer.SetPositions(this.positionDraws);
            },
            /*TurtorialArrow.Update end.*/

            /*TurtorialArrow.StopDraw start.*/
            StopDraw: function () {
if ( TRACE ) { TRACE( "TurtorialArrow#StopDraw", this ); }

                this.active = false;
                if (UnityEngine.Object.op_Implicit(this.lineRenderer)) {
                    this.lineRenderer.positionCount = 0;
                }
                this.currentTarget = null;
            },
            /*TurtorialArrow.StopDraw end.*/


        }
    });
    /*TurtorialArrow end.*/

    /*UIRays start.*/
    Bridge.define("UIRays", {
        inherits: [UnityEngine.MonoBehaviour],
        statics: {
            methods: {
                /*UIRays.SetAlpha:static start.*/
                SetAlpha: function (ray, a) {
if ( TRACE ) { TRACE( "UIRays#SetAlpha", this ); }

                    var c = ray.color.$clone();
                    c.a = a;
                    ray.color = c.$clone();
                },
                /*UIRays.SetAlpha:static end.*/


            }
        },
        fields: {
            rays: null,
            lifetime: 0,
            rate: 0,
            startScale: 0,
            maxAlpha: 0,
            age: null,
            spawnClock: 0,
            next: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "UIRays#init", this ); }

                this.rays = System.Array.init(0, null, UnityEngine.UI.Graphic);
                this.lifetime = 1.7;
                this.rate = 24.0;
                this.startScale = 0.51;
                this.maxAlpha = 1.0;
                this.age = System.Array.init(0, 0, System.Single);
            }
        },
        methods: {
            /*UIRays.EnsureAges start.*/
            EnsureAges: function () {
if ( TRACE ) { TRACE( "UIRays#EnsureAges", this ); }

                if (this.age == null || this.age.length !== this.rays.length) {
                    this.age = System.Array.init(this.rays.length, 0, System.Single);
                    for (var i = 0; i < this.age.length; i = (i + 1) | 0) {
                        this.age[i] = -1;
                    }
                }
            },
            /*UIRays.EnsureAges end.*/

            /*UIRays.OnEnable start.*/
            OnEnable: function () {
if ( TRACE ) { TRACE( "UIRays#OnEnable", this ); }

                this.EnsureAges();
                this.spawnClock = 0;
                for (var i = 0; i < this.rays.length; i = (i + 1) | 0) {
                    this.age[i] = -1;
                    var ray = this.rays[i];
                    if (UnityEngine.MonoBehaviour.op_Equality(ray, null)) {
                        continue;
                    }
                    if (!ray.gameObject.activeSelf) {
                        ray.gameObject.SetActive(true);
                    }
                    UIRays.SetAlpha(ray, 0);
                    ray.enabled = false;
                }
            },
            /*UIRays.OnEnable end.*/

            /*UIRays.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "UIRays#Update", this ); }

                this.EnsureAges();
                var dt = UnityEngine.Time.unscaledDeltaTime;

                this.spawnClock += dt * this.rate;
                while (this.spawnClock >= 1) {
                    this.spawnClock -= 1;
                    this.Spawn();
                }

                for (var i = 0; i < this.rays.length; i = (i + 1) | 0) {
                    var ray = this.rays[i];
                    if (this.age[i] < 0 || UnityEngine.MonoBehaviour.op_Equality(ray, null)) {
                        continue;
                    }
                    this.age[i] += dt;
                    var t = this.age[i] / this.lifetime;
                    if (t >= 1) {
                        this.age[i] = -1;
                        UIRays.SetAlpha(ray, 0);
                        ray.enabled = false;
                        continue;
                    }
                    // alpha 0 -> 1 -> 0, size startScale -> 1 (the particle's colour/size over lifetime)
                    var a = t < 0.5 ? t * 2 : (1 - t) * 2;
                    UIRays.SetAlpha(ray, a * this.maxAlpha);
                    var s = pc.math.lerp(this.startScale, 1, t);
                    ray.rectTransform.localScale = new pc.Vec3( s, s, 1 );
                }
            },
            /*UIRays.Update end.*/

            /*UIRays.Spawn start.*/
            Spawn: function () {
if ( TRACE ) { TRACE( "UIRays#Spawn", this ); }

                if (this.rays.length === 0) {
                    return;
                }
                // reuse a free ray, or the oldest one when all are busy
                var index = -1;
                for (var k = 0; k < this.rays.length; k = (k + 1) | 0) {
                    var i = (((this.next + k) | 0)) % this.rays.length;
                    if (this.age[i] < 0) {
                        index = i;
                        break;
                    }
                }
                if (index < 0) {
                    index = this.next;
                }
                this.next = (((index + 1) | 0)) % this.rays.length;

                var ray = this.rays[index];
                if (UnityEngine.MonoBehaviour.op_Equality(ray, null)) {
                    return;
                }
                this.age[index] = 0;
                ray.rectTransform.localRotation = new pc.Quat().setFromEulerAngles_Unity( 0, 0, UnityEngine.Random.Range$1(0.0, 360.0) );
                ray.rectTransform.localScale = new pc.Vec3( this.startScale, this.startScale, 1 );
                UIRays.SetAlpha(ray, 0);
                ray.enabled = true;
            },
            /*UIRays.Spawn end.*/


        }
    });
    /*UIRays end.*/

    /*BoostJumpButton start.*/
    Bridge.define("BoostJumpButton", {
        inherits: [BoostButton],
        methods: {
            /*BoostJumpButton.Dispatch start.*/
            Dispatch: function () {
if ( TRACE ) { TRACE( "BoostJumpButton#Dispatch", this ); }

                FindMonsterEvent.DispatchBoostJump();
            },
            /*BoostJumpButton.Dispatch end.*/


        }
    });
    /*BoostJumpButton end.*/

    /*BoostSpeedButton start.*/
    Bridge.define("BoostSpeedButton", {
        inherits: [BoostButton],
        methods: {
            /*BoostSpeedButton.Dispatch start.*/
            Dispatch: function () {
if ( TRACE ) { TRACE( "BoostSpeedButton#Dispatch", this ); }

                FindMonsterEvent.DispatchBoostSpeed();
            },
            /*BoostSpeedButton.Dispatch end.*/


        }
    });
    /*BoostSpeedButton end.*/

    /*HiddenMonsterPanel start.*/
    Bridge.define("HiddenMonsterPanel", {
        inherits: [PlayableFrame],
        fields: {
            icon: null,
            nameText: null,
            rarityText: null,
            card: null,
            openSound: null,
            autoHide: 0,
            tutorFinger: null,
            monsterSO: null,
            shownTime: 0,
            fingerShown: false
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "HiddenMonsterPanel#init", this ); }

                this.autoHide = 4.0;
            }
        },
        methods: {
            /*HiddenMonsterPanel.Setup start.*/
            Setup: function (so) {
if ( TRACE ) { TRACE( "HiddenMonsterPanel#Setup", this ); }

                this.monsterSO = so;
                if (UnityEngine.Object.op_Implicit(this.icon) && UnityEngine.Object.op_Implicit(so)) {
                    this.icon.sprite = so.icon;
                }
                if (UnityEngine.Object.op_Implicit(this.nameText) && UnityEngine.Object.op_Implicit(so)) {
                    this.nameText.text = so.displayName;
                }
                if (UnityEngine.Object.op_Implicit(this.rarityText) && UnityEngine.Object.op_Implicit(so)) {
                    this.rarityText.text = so.rarity;
                    this.rarityText.color = so.rarityColor.$clone();
                }
                if (UnityEngine.Object.op_Implicit(this.card) && UnityEngine.Object.op_Implicit(so)) {
                    this.card.color = so.rarityColor.$clone();
                }
                if (UnityEngine.Object.op_Implicit(this.tutorFinger)) {
                    this.tutorFinger.SetActive(!this.fingerShown);
                    this.fingerShown = true;
                }
                this.shownTime = 0;
                this.Show();
                if (this.openSound != null) {
                    this.openSound.Play();
                }
            },
            /*HiddenMonsterPanel.Setup end.*/

            /*HiddenMonsterPanel.Morph start.*/
            Morph: function () {
if ( TRACE ) { TRACE( "HiddenMonsterPanel#Morph", this ); }

                if (UnityEngine.Object.op_Implicit(this.monsterSO)) {
                    FindMonsterEvent.DispatchMorph(this.monsterSO);
                }
                this.Hide();
            },
            /*HiddenMonsterPanel.Morph end.*/

            /*HiddenMonsterPanel.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "HiddenMonsterPanel#Update", this ); }

                PlayableFrame.prototype.Update.call(this);
                if (this.autoHide <= 0) {
                    return;
                }
                this.shownTime += UnityEngine.Time.unscaledDeltaTime;
                if (this.shownTime >= this.autoHide) {
                    this.Hide();
                }
            },
            /*HiddenMonsterPanel.Update end.*/


        }
    });
    /*HiddenMonsterPanel end.*/

    /*ListMonsterPanel start.*/
    Bridge.define("ListMonsterPanel", {
        inherits: [PlayableFrame],
        fields: {
            monsterItemView: null,
            root: null,
            views: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "ListMonsterPanel#init", this ); }

                this.views = new (System.Collections.Generic.List$1(MonsterItemView)).ctor();
            }
        },
        methods: {
            /*ListMonsterPanel.OnShow start.*/
            OnShow: function () {
if ( TRACE ) { TRACE( "ListMonsterPanel#OnShow", this ); }

                var db = UnityEngine.Object.op_Implicit(FindMonsterManager.Instance) ? FindMonsterManager.Instance.Database : null;
                if (db == null || UnityEngine.MonoBehaviour.op_Equality(this.monsterItemView, null) || UnityEngine.Component.op_Equality(this.root, null)) {
                    return;
                }
                var all = db.GetAll();
                if (this.views.Count === 0) {
                    for (var i = 0; i < all.Count; i = (i + 1) | 0) {
                        if (all.getItem(i) == null) {
                            continue;
                        }
                        var view = UnityEngine.Object.Instantiate(UnityEngine.GameObject, this.monsterItemView.gameObject, this.root).GetComponent(MonsterItemView);
                        view.onMorph = Bridge.fn.cacheBind(this, this.Morph);
                        this.views.add(view);
                        view.SetModel(all.getItem(i));
                    }
                }
                for (var i1 = 0; i1 < this.views.Count; i1 = (i1 + 1) | 0) {
                    this.views.getItem(i1).UpdateUI();
                }
            },
            /*ListMonsterPanel.OnShow end.*/

            /*ListMonsterPanel.Morph start.*/
            Morph: function (so) {
if ( TRACE ) { TRACE( "ListMonsterPanel#Morph", this ); }

                FindMonsterEvent.DispatchMorph(so);
                this.Hide();
            },
            /*ListMonsterPanel.Morph end.*/


        }
    });
    /*ListMonsterPanel end.*/

    /*MapButton start.*/
    Bridge.define("MapButton", {
        inherits: [OpenFrameButton]
    });
    /*MapButton end.*/

    /*MapPanel start.*/
    Bridge.define("MapPanel", {
        inherits: [PlayableFrame],
        fields: {
            playerIcon: null,
            centerPos: null,
            ratio: 0,
            player: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MapPanel#init", this ); }

                this.centerPos = new UnityEngine.Vector3();
            }
        },
        methods: {
            /*MapPanel.OnShow start.*/
            OnShow: function () {
if ( TRACE ) { TRACE( "MapPanel#OnShow", this ); }

                if (UnityEngine.Component.op_Equality(this.player, null) && UnityEngine.Object.op_Implicit(FindMonsterManager.Instance)) {
                    this.player = FindMonsterManager.Instance.PlayerTransform;
                }
                if (UnityEngine.Component.op_Equality(this.player, null) || UnityEngine.Component.op_Equality(this.playerIcon, null)) {
                    return;
                }
                var mapPos = this.player.position.$clone().sub( this.centerPos );
                this.playerIcon.localPosition = new pc.Vec3( mapPos.x * this.ratio, mapPos.z * this.ratio, 0 );
            },
            /*MapPanel.OnShow end.*/


        }
    });
    /*MapPanel end.*/

    /*MonsterListButton start.*/
    Bridge.define("MonsterListButton", {
        inherits: [OpenFrameButton]
    });
    /*MonsterListButton end.*/

    /*MorphUnlockedPanel start.*/
    Bridge.define("MorphUnlockedPanel", {
        inherits: [PlayableFrame],
        fields: {
            cards: null
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "MorphUnlockedPanel#init", this ); }

                this.cards = System.Array.init(1, null, MorphUnlockedPanel.Card);
            }
        },
        methods: {
            /*MorphUnlockedPanel.Setup start.*/
            Setup: function (morphs) {
if ( TRACE ) { TRACE( "MorphUnlockedPanel#Setup", this ); }

                if (morphs == null) {
                    return;
                }
                for (var i = 0; i < morphs.length; i = (i + 1) | 0) {
                    this.Fill(i, morphs[i]);
                }
            },
            /*MorphUnlockedPanel.Setup end.*/

            /*MorphUnlockedPanel.Fill start.*/
            Fill: function (index, so) {
if ( TRACE ) { TRACE( "MorphUnlockedPanel#Fill", this ); }

                if (so == null || this.cards == null || index >= this.cards.length || this.cards[index] == null) {
                    return;
                }
                var c = this.cards[index];
                if (UnityEngine.Object.op_Implicit(c.background)) {
                    c.background.color = so.rarityColor.$clone();
                }
                if (UnityEngine.Object.op_Implicit(c.icon)) {
                    c.icon.sprite = so.icon;
                }
                if (UnityEngine.Object.op_Implicit(c.nameText)) {
                    c.nameText.text = so.displayName;
                }
                if (UnityEngine.Object.op_Implicit(c.rarityText)) {
                    c.rarityText.text = so.rarity;
                    c.rarityText.color = so.rarityColor.$clone();
                }
            },
            /*MorphUnlockedPanel.Fill end.*/


        }
    });
    /*MorphUnlockedPanel end.*/

    /*PopupSuggestPanel start.*/
    Bridge.define("PopupSuggestPanel", {
        inherits: [PlayableFrame],
        fields: {
            buttons: null,
            clock: 0
        },
        ctors: {
            init: function () {
if ( TRACE ) { TRACE( "PopupSuggestPanel#init", this ); }

                this.buttons = new (System.Collections.Generic.List$1(UnityEngine.Transform)).ctor();
                this.clock = -1;
            }
        },
        methods: {
            /*PopupSuggestPanel.OnShow start.*/
            OnShow: function () {
if ( TRACE ) { TRACE( "PopupSuggestPanel#OnShow", this ); }

                this.clock = 0;
                for (var i = 0; i < this.buttons.Count; i = (i + 1) | 0) {
                    if (UnityEngine.Object.op_Implicit(this.buttons.getItem(i))) {
                        this.buttons.getItem(i).localScale = pc.Vec3.ZERO.clone();
                    }
                }
            },
            /*PopupSuggestPanel.OnShow end.*/

            /*PopupSuggestPanel.Update start.*/
            Update: function () {
if ( TRACE ) { TRACE( "PopupSuggestPanel#Update", this ); }

                PlayableFrame.prototype.Update.call(this);
                if (this.clock < 0) {
                    return;
                }
                // Buttons pop one after another (0.5s delay, 0.5s each, OutBack) like the source sequence.
                this.clock += UnityEngine.Time.unscaledDeltaTime;
                var done = true;
                for (var i = 0; i < this.buttons.Count; i = (i + 1) | 0) {
                    if (UnityEngine.Component.op_Equality(this.buttons.getItem(i), null)) {
                        continue;
                    }
                    var t = Math.max(0, Math.min(1, (this.clock - 0.5 - i * 0.5) / 0.5));
                    var c1 = 1.70158, c3 = 2.70158;
                    var e = t <= 0 ? 0 : 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
                    this.buttons.getItem(i).localScale = new pc.Vec3( 1, 1, 1 ).clone().scale( e );
                    if (t < 1) {
                        done = false;
                    }
                }
                if (done) {
                    this.clock = -1;
                }
            },
            /*PopupSuggestPanel.Update end.*/

            /*PopupSuggestPanel.OnHide start.*/
            OnHide: function () {
if ( TRACE ) { TRACE( "PopupSuggestPanel#OnHide", this ); }

                this.clock = -1;
                for (var i = 0; i < this.buttons.Count; i = (i + 1) | 0) {
                    if (UnityEngine.Object.op_Implicit(this.buttons.getItem(i))) {
                        this.buttons.getItem(i).localScale = new pc.Vec3( 1, 1, 1 );
                    }
                }
            },
            /*PopupSuggestPanel.OnHide end.*/

            /*PopupSuggestPanel.HideButton start.*/
            HideButton: function () {
if ( TRACE ) { TRACE( "PopupSuggestPanel#HideButton", this ); }

                this.Hide();
            },
            /*PopupSuggestPanel.HideButton end.*/

            /*PopupSuggestPanel.BoostSpeed start.*/
            BoostSpeed: function () {
if ( TRACE ) { TRACE( "PopupSuggestPanel#BoostSpeed", this ); }

                LunaController.Rewarded(Bridge.fn.bind(this, function () {
                    FindMonsterEvent.DispatchBoostSpeed();
                    this.Hide();
                }));
            },
            /*PopupSuggestPanel.BoostSpeed end.*/

            /*PopupSuggestPanel.BoostJump start.*/
            BoostJump: function () {
if ( TRACE ) { TRACE( "PopupSuggestPanel#BoostJump", this ); }

                LunaController.Rewarded(Bridge.fn.bind(this, function () {
                    FindMonsterEvent.DispatchBoostJump();
                    this.Hide();
                }));
            },
            /*PopupSuggestPanel.BoostJump end.*/

            /*PopupSuggestPanel.BoostRadar start.*/
            BoostRadar: function () {
if ( TRACE ) { TRACE( "PopupSuggestPanel#BoostRadar", this ); }

                LunaController.Rewarded(Bridge.fn.bind(this, function () {
                    if (UnityEngine.Object.op_Implicit(FindMonsterManager.Instance)) {
                        FindMonsterManager.Instance.ShowNearestMonster();
                    }
                    this.Hide();
                }));
            },
            /*PopupSuggestPanel.BoostRadar end.*/


        }
    });
    /*PopupSuggestPanel end.*/

    if ( MODULE_reflection ) {
    var $m = Bridge.setMetadata,
        $n = ["System","UnityEngine","System.Collections.Generic","System.Collections","TMPro","UnityEngine.UI","UnityEngine.EventSystems"];

    /*Billboard start.*/
    $m("Billboard", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"cameraTransform","t":4,"rt":$n[1].Transform,"sn":"cameraTransform"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"distanceToBillborad","t":4,"rt":$n[0].Single,"sn":"distanceToBillborad","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"sqrDistance","t":4,"rt":$n[0].Single,"sn":"sqrDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*Billboard end.*/

    /*CharacterFootstep start.*/
    $m("CharacterFootstep", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"audioSource","t":4,"rt":FMAudio,"sn":"audioSource"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"ecmCharacter","t":4,"rt":FMCharacter,"sn":"ecmCharacter"},{"a":1,"n":"remainingToNextStep","t":4,"rt":$n[0].Single,"sn":"remainingToNextStep","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"speed","t":4,"rt":$n[0].Single,"sn":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*CharacterFootstep end.*/

    /*ControlsTutorial start.*/
    $m("ControlsTutorial", function () { return {"nested":[ControlsTutorial.Step],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"Begin","t":8,"pi":[{"n":"s","pt":ControlsTutorial.Step,"ps":0}],"sn":"Begin","rt":$n[0].Void,"p":[ControlsTutorial.Step]},{"a":1,"n":"Finish","t":8,"pi":[{"n":"next","pt":ControlsTutorial.Step,"ps":0}],"sn":"Finish","rt":$n[0].Void,"p":[ControlsTutorial.Step]},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":2,"n":"Skip","t":8,"sn":"Skip","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Done","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Done","t":8,"rt":$n[0].Boolean,"fg":"Done","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"Done"},{"a":2,"n":"Instance","is":true,"t":16,"rt":ControlsTutorial,"g":{"a":2,"n":"get_Instance","t":8,"rt":ControlsTutorial,"fg":"Instance","is":true},"s":{"a":1,"n":"set_Instance","t":8,"p":[ControlsTutorial],"rt":$n[0].Void,"fs":"Instance","is":true},"fn":"Instance"},{"a":1,"n":"canvas","t":4,"rt":$n[1].Canvas,"sn":"canvas"},{"a":1,"n":"clock","t":4,"rt":$n[0].Single,"sn":"clock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("UI (tutorial canvas)"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hand","t":4,"rt":$n[1].RectTransform,"sn":"hand"},{"a":1,"n":"handScale","t":4,"rt":$n[1].Vector3,"sn":"handScale"},{"at":[new UnityEngine.HeaderAttribute("HUD targets"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"joystickRing","t":4,"rt":$n[1].RectTransform,"sn":"joystickRing"},{"at":[new UnityEngine.TooltipAttribute("Joystick swipe length, in canvas units (scaled with the canvas)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"joystickSwipe","t":4,"rt":$n[0].Single,"sn":"joystickSwipe","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"jumpButton","t":4,"rt":$n[1].RectTransform,"sn":"jumpButton"},{"a":1,"n":"jumpStart","t":4,"rt":$n[0].Int32,"sn":"jumpStart","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.TooltipAttribute("Off: the tutorial ends after the move step (the Jump button is hidden)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"jumpStep","t":4,"rt":$n[0].Boolean,"sn":"jumpStep","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"jumpText","t":4,"rt":$n[0].String,"sn":"jumpText"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"jumps","t":4,"rt":$n[0].Int32,"sn":"jumps","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"look","t":4,"rt":FM3rdInput,"sn":"look"},{"at":[new UnityEngine.HeaderAttribute("Goals"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lookDegrees","t":4,"rt":$n[0].Single,"sn":"lookDegrees","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"lookStart","t":4,"rt":$n[0].Single,"sn":"lookStart","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"moveDistance","t":4,"rt":$n[0].Single,"sn":"moveDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"moveStart","t":4,"rt":$n[0].Single,"sn":"moveStart","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"moveText","t":4,"rt":$n[0].String,"sn":"moveText"},{"a":1,"n":"nextStep","t":4,"rt":ControlsTutorial.Step,"sn":"nextStep","box":function ($v) { return Bridge.box($v, ControlsTutorial.Step, System.Enum.toStringFn(ControlsTutorial.Step));}},{"at":[new UnityEngine.HeaderAttribute("Player"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"player","t":4,"rt":FMCharacter,"sn":"player"},{"at":[new UnityEngine.HeaderAttribute("Timing"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"startDelay","t":4,"rt":$n[0].Single,"sn":"startDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"step","t":4,"rt":ControlsTutorial.Step,"sn":"step","box":function ($v) { return Bridge.box($v, ControlsTutorial.Step, System.Enum.toStringFn(ControlsTutorial.Step));}},{"a":1,"n":"stepClock","t":4,"rt":$n[0].Single,"sn":"stepClock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"stepGap","t":4,"rt":$n[0].Single,"sn":"stepGap","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"swipeDuration","t":4,"rt":$n[0].Single,"sn":"swipeDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"text","t":4,"rt":StoryTextView,"sn":"text"},{"at":[new UnityEngine.TooltipAttribute("View swipe goes back and forth between these two markers."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"viewFrom","t":4,"rt":$n[1].RectTransform,"sn":"viewFrom"},{"at":[new UnityEngine.HeaderAttribute("Texts"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"viewText","t":4,"rt":$n[0].String,"sn":"viewText"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"viewTo","t":4,"rt":$n[1].RectTransform,"sn":"viewTo"},{"a":1,"backing":true,"n":"<Instance>k__BackingField","is":true,"t":4,"rt":ControlsTutorial,"sn":"Instance"}]}; }, $n);
    /*ControlsTutorial end.*/

    /*ControlsTutorial+Step start.*/
    $m("ControlsTutorial.Step", function () { return {"td":ControlsTutorial,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Done","is":true,"t":4,"rt":ControlsTutorial.Step,"sn":"Done","box":function ($v) { return Bridge.box($v, ControlsTutorial.Step, System.Enum.toStringFn(ControlsTutorial.Step));}},{"a":2,"n":"Jump","is":true,"t":4,"rt":ControlsTutorial.Step,"sn":"Jump","box":function ($v) { return Bridge.box($v, ControlsTutorial.Step, System.Enum.toStringFn(ControlsTutorial.Step));}},{"a":2,"n":"Move","is":true,"t":4,"rt":ControlsTutorial.Step,"sn":"Move","box":function ($v) { return Bridge.box($v, ControlsTutorial.Step, System.Enum.toStringFn(ControlsTutorial.Step));}},{"a":2,"n":"View","is":true,"t":4,"rt":ControlsTutorial.Step,"sn":"View","box":function ($v) { return Bridge.box($v, ControlsTutorial.Step, System.Enum.toStringFn(ControlsTutorial.Step));}},{"a":2,"n":"Wait","is":true,"t":4,"rt":ControlsTutorial.Step,"sn":"Wait","box":function ($v) { return Bridge.box($v, ControlsTutorial.Step, System.Enum.toStringFn(ControlsTutorial.Step));}}]}; }, $n);
    /*ControlsTutorial+Step end.*/

    /*FindMonsterDatabase start.*/
    $m("FindMonsterDatabase", function () { return {"att":1048577,"a":2,"at":[Bridge.apply(new UnityEngine.CreateAssetMenuAttribute(), {
        fileName: "MonsterDatabase", menuName: "FindMonster/MonsterDatabase", order: 0
    } )],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"GetAll","t":8,"sn":"GetAll","rt":$n[2].List$1(MonsterSO)},{"a":2,"n":"GetMonster","t":8,"pi":[{"n":"id","pt":$n[0].String,"ps":0}],"sn":"GetMonster","rt":MonsterSO,"p":[$n[0].String]},{"a":2,"n":"ResetData","t":8,"sn":"ResetData","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"database","t":4,"rt":$n[2].List$1(MonsterSO),"sn":"database"}]}; }, $n);
    /*FindMonsterDatabase end.*/

    /*FindMonsterEvent start.*/
    $m("FindMonsterEvent", function () { return {"att":1048961,"a":2,"s":true,"m":[{"a":2,"n":"Clear","is":true,"t":8,"sn":"Clear","rt":$n[0].Void},{"a":2,"n":"DispatchBoostJump","is":true,"t":8,"sn":"DispatchBoostJump","rt":$n[0].Void},{"a":2,"n":"DispatchBoostSpeed","is":true,"t":8,"sn":"DispatchBoostSpeed","rt":$n[0].Void},{"a":2,"n":"DispatchMonsterFound","is":true,"t":8,"pi":[{"n":"so","pt":MonsterSO,"ps":0}],"sn":"DispatchMonsterFound","rt":$n[0].Void,"p":[MonsterSO]},{"a":2,"n":"DispatchMorph","is":true,"t":8,"pi":[{"n":"so","pt":MonsterSO,"ps":0}],"sn":"DispatchMorph","rt":$n[0].Void,"p":[MonsterSO]},{"a":2,"n":"DispatchResetMorph","is":true,"t":8,"sn":"DispatchResetMorph","rt":$n[0].Void},{"a":2,"n":"DispatchTeleportStarted","is":true,"t":8,"pi":[{"n":"portal","pt":TeleportPortal,"ps":0}],"sn":"DispatchTeleportStarted","rt":$n[0].Void,"p":[TeleportPortal]},{"a":2,"n":"DispatchTeleported","is":true,"t":8,"pi":[{"n":"portal","pt":TeleportPortal,"ps":0}],"sn":"DispatchTeleported","rt":$n[0].Void,"p":[TeleportPortal]},{"a":2,"n":"BoostJump","is":true,"t":2,"ad":{"a":2,"n":"add_BoostJump","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"addBoostJump","rt":$n[0].Void,"p":[Function]},"r":{"a":2,"n":"remove_BoostJump","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"removeBoostJump","rt":$n[0].Void,"p":[Function]}},{"a":2,"n":"BoostSpeed","is":true,"t":2,"ad":{"a":2,"n":"add_BoostSpeed","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"addBoostSpeed","rt":$n[0].Void,"p":[Function]},"r":{"a":2,"n":"remove_BoostSpeed","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"removeBoostSpeed","rt":$n[0].Void,"p":[Function]}},{"a":2,"n":"MonsterFound","is":true,"t":2,"ad":{"a":2,"n":"add_MonsterFound","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"addMonsterFound","rt":$n[0].Void,"p":[Function]},"r":{"a":2,"n":"remove_MonsterFound","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"removeMonsterFound","rt":$n[0].Void,"p":[Function]}},{"a":2,"n":"Morph","is":true,"t":2,"ad":{"a":2,"n":"add_Morph","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"addMorph","rt":$n[0].Void,"p":[Function]},"r":{"a":2,"n":"remove_Morph","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"removeMorph","rt":$n[0].Void,"p":[Function]}},{"a":2,"n":"ResetMorph","is":true,"t":2,"ad":{"a":2,"n":"add_ResetMorph","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"addResetMorph","rt":$n[0].Void,"p":[Function]},"r":{"a":2,"n":"remove_ResetMorph","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"removeResetMorph","rt":$n[0].Void,"p":[Function]}},{"a":2,"n":"TeleportStarted","is":true,"t":2,"ad":{"a":2,"n":"add_TeleportStarted","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"addTeleportStarted","rt":$n[0].Void,"p":[Function]},"r":{"a":2,"n":"remove_TeleportStarted","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"removeTeleportStarted","rt":$n[0].Void,"p":[Function]}},{"a":2,"n":"Teleported","is":true,"t":2,"ad":{"a":2,"n":"add_Teleported","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"addTeleported","rt":$n[0].Void,"p":[Function]},"r":{"a":2,"n":"remove_Teleported","is":true,"t":8,"pi":[{"n":"value","pt":Function,"ps":0}],"sn":"removeTeleported","rt":$n[0].Void,"p":[Function]}}]}; }, $n);
    /*FindMonsterEvent end.*/

    /*FindMonsterManager start.*/
    $m("FindMonsterManager", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"AvailableMonsters","t":8,"sn":"AvailableMonsters","rt":$n[0].Int32,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"DisableUnusedTriggers","t":8,"sn":"DisableUnusedTriggers","rt":$n[0].Void},{"a":2,"n":"GetPositionRespawn","t":8,"pi":[{"n":"currentPosition","pt":$n[1].Transform,"ps":0}],"sn":"GetPositionRespawn","rt":$n[1].Vector3,"p":[$n[1].Transform]},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":2,"n":"OnMonsterCollected","t":8,"pi":[{"n":"monster","pt":HiddenMonster,"ps":0}],"sn":"OnMonsterCollected","rt":$n[0].Void,"p":[HiddenMonster]},{"a":2,"n":"OnTeleported","t":8,"pi":[{"n":"portal","pt":$n[1].Transform,"ps":0}],"sn":"OnTeleported","rt":$n[0].Void,"p":[$n[1].Transform]},{"a":2,"n":"Register","t":8,"pi":[{"n":"monster","pt":HiddenMonster,"ps":0}],"sn":"Register","rt":$n[0].Void,"p":[HiddenMonster]},{"a":2,"n":"ShowNearestMonster","t":8,"sn":"ShowNearestMonster","rt":$n[0].Int32,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":2,"n":"Collected","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_Collected","t":8,"rt":$n[0].Int32,"fg":"Collected","box":function ($v) { return Bridge.box($v, System.Int32);}},"fn":"Collected"},{"a":2,"n":"Database","t":16,"rt":FindMonsterDatabase,"g":{"a":2,"n":"get_Database","t":8,"rt":FindMonsterDatabase,"fg":"Database"},"fn":"Database"},{"a":2,"n":"PlayerTouchSize","t":16,"rt":$n[1].Vector3,"g":{"a":2,"n":"get_PlayerTouchSize","t":8,"rt":$n[1].Vector3,"fg":"PlayerTouchSize"},"fn":"PlayerTouchSize"},{"a":2,"n":"PlayerTransform","t":16,"rt":$n[1].Transform,"g":{"a":2,"n":"get_PlayerTransform","t":8,"rt":$n[1].Transform,"fg":"PlayerTransform"},"fn":"PlayerTransform"},{"a":2,"n":"Total","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_Total","t":8,"rt":$n[0].Int32,"fg":"Total","box":function ($v) { return Bridge.box($v, System.Int32);}},"fn":"Total"},{"a":2,"n":"Instance","is":true,"t":4,"rt":FindMonsterManager,"sn":"Instance"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"arrowTut","t":4,"rt":TurtorialArrow,"sn":"arrowTut"},{"a":1,"n":"collected","t":4,"rt":$n[0].Int32,"sn":"collected","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"database","t":4,"rt":FindMonsterDatabase,"sn":"database"},{"at":[new UnityEngine.TooltipAttribute("After each monster found, the guide line points at the nearest one still hidden."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"guideToNext","t":4,"rt":$n[0].Boolean,"sn":"guideToNext","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.HeaderAttribute("UI"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hiddenMonsterPanel","t":4,"rt":HiddenMonsterPanel,"sn":"hiddenMonsterPanel"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"listRespawn","t":4,"rt":$n[2].List$1(UnityEngine.Transform),"sn":"listRespawn"},{"at":[new UnityEngine.HeaderAttribute("Hidden Monster"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"monsters","t":4,"rt":$n[2].List$1(HiddenMonster),"sn":"monsters"},{"at":[new UnityEngine.TooltipAttribute("Extra size added to each monster's trigger box when testing the player's position."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"playerTouchSize","t":4,"rt":$n[1].Vector3,"sn":"playerTouchSize"},{"at":[new UnityEngine.HeaderAttribute("Tutorial"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"playerTransform","t":4,"rt":$n[1].Transform,"sn":"playerTransform"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"targetTutorial","t":4,"rt":$n[1].Transform,"sn":"targetTutorial"},{"a":1,"n":"tutorialComplete","t":4,"rt":$n[0].Boolean,"sn":"tutorialComplete","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}}]}; }, $n);
    /*FindMonsterManager end.*/

    /*FindMonsterPlayerControl start.*/
    $m("FindMonsterPlayerControl", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"BoostJump","t":8,"sn":"BoostJump","rt":$n[0].Void},{"a":1,"n":"BoostSpeed","t":8,"sn":"BoostSpeed","rt":$n[0].Void},{"a":1,"n":"ClearMorph","t":8,"sn":"ClearMorph","rt":$n[0].Void},{"a":1,"n":"JumpRoutine","t":8,"sn":"JumpRoutine","rt":$n[3].IEnumerator},{"a":2,"n":"MakeSkin","is":true,"t":8,"pi":[{"n":"skin","pt":$n[1].GameObject,"ps":0}],"sn":"MakeSkin","rt":$n[0].Void,"p":[$n[1].GameObject]},{"a":2,"n":"Morph","t":8,"pi":[{"n":"so","pt":MonsterSO,"ps":0}],"sn":"Morph","rt":$n[0].Void,"p":[MonsterSO]},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":1,"n":"PlayPoof","t":8,"sn":"PlayPoof","rt":$n[0].Void},{"a":1,"n":"ResetMorph","t":8,"sn":"ResetMorph","rt":$n[0].Void},{"a":1,"n":"SpeedRoutine","t":8,"sn":"SpeedRoutine","rt":$n[3].IEnumerator},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"BoostDuration","is":true,"t":4,"rt":$n[0].Single,"sn":"BoostDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("The player's own animator (on playerBase), used again after a reset. The player may start in a costume."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"baseAnimator","t":4,"rt":$n[1].Animator,"sn":"baseAnimator"},{"a":1,"n":"character","t":4,"rt":FMCharacter,"sn":"character"},{"a":1,"n":"jumpRoutine","t":4,"rt":$n[1].Coroutine,"sn":"jumpRoutine"},{"a":2,"n":"morphRoot","t":4,"rt":$n[1].Transform,"sn":"morphRoot"},{"at":[new UnityEngine.HeaderAttribute("Player")],"a":2,"n":"playerBase","t":4,"rt":$n[1].GameObject,"sn":"playerBase"},{"at":[new UnityEngine.HeaderAttribute("Data")],"a":2,"n":"playerSO","t":4,"rt":PlayerSO,"sn":"playerSO"},{"at":[new UnityEngine.HeaderAttribute("Fx")],"a":2,"n":"poopFx","t":4,"rt":$n[1].ParticleSystem,"sn":"poopFx"},{"a":2,"n":"poopRoot","t":4,"rt":$n[1].Transform,"sn":"poopRoot"},{"at":[new UnityEngine.HeaderAttribute("Audio"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"popSound","t":4,"rt":FMAudio,"sn":"popSound"},{"a":1,"n":"speedRoutine","t":4,"rt":$n[1].Coroutine,"sn":"speedRoutine"},{"a":2,"n":"trailSpeed","t":4,"rt":$n[1].ParticleSystem,"sn":"trailSpeed"}]}; }, $n);
    /*FindMonsterPlayerControl end.*/

    /*FM3rdInput start.*/
    $m("FM3rdInput", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"AddControlPitchInput","t":8,"pi":[{"n":"value","pt":$n[0].Single,"ps":0}],"sn":"AddControlPitchInput","rt":$n[0].Void,"p":[$n[0].Single]},{"v":true,"a":2,"n":"AddControlYawInput","t":8,"pi":[{"n":"value","pt":$n[0].Single,"ps":0}],"sn":"AddControlYawInput","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"EnablePlanet","t":8,"pi":[{"n":"newPlanetTransform","pt":$n[1].Transform,"ps":0},{"n":"enable","pt":$n[0].Boolean,"ps":1}],"sn":"EnablePlanet","rt":$n[0].Void,"p":[$n[1].Transform,$n[0].Boolean]},{"a":1,"n":"HandleAutoReturn","t":8,"pi":[{"n":"look","pt":$n[1].Vector2,"ps":0}],"sn":"HandleAutoReturn","rt":$n[0].Void,"p":[$n[1].Vector2]},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":2,"n":"LookTowards","t":8,"pi":[{"n":"point","pt":$n[1].Vector3,"ps":0},{"n":"duration","pt":$n[0].Single,"ps":1}],"sn":"LookTowards","rt":$n[0].Void,"p":[$n[1].Vector3,$n[0].Single]},{"a":2,"n":"ResetCameraToPlayerBack","t":8,"sn":"ResetCameraToPlayerBack","rt":$n[0].Void},{"a":2,"n":"SetView","t":8,"pi":[{"n":"newYaw","pt":$n[0].Single,"ps":0},{"n":"newPitch","pt":$n[0].Single,"ps":1}],"sn":"SetView","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Single]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":2,"n":"TurnTo","t":8,"pi":[{"n":"newYaw","pt":$n[0].Single,"ps":0},{"n":"newPitch","pt":$n[0].Single,"ps":1},{"n":"duration","pt":$n[0].Single,"ps":2}],"sn":"TurnTo","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Single,$n[0].Single]},{"v":true,"a":2,"n":"UpdateCamera","t":8,"sn":"UpdateCamera","rt":$n[0].Void},{"a":1,"n":"UpdateTurn","t":8,"sn":"UpdateTurn","rt":$n[0].Void},{"a":2,"n":"IsTurning","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsTurning","t":8,"rt":$n[0].Boolean,"fg":"IsTurning","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsTurning"},{"a":2,"n":"LookAccumulated","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_LookAccumulated","t":8,"rt":$n[0].Single,"fg":"LookAccumulated","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"s":{"a":1,"n":"set_LookAccumulated","t":8,"p":[$n[0].Single],"rt":$n[0].Void,"fs":"LookAccumulated"},"fn":"LookAccumulated"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"autoReturnDelay","t":4,"rt":$n[0].Single,"sn":"autoReturnDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"autoReturnSpeed","t":4,"rt":$n[0].Single,"sn":"autoReturnSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"autoReturning","t":4,"rt":$n[0].Boolean,"sn":"autoReturning","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"backwardSpeedMultiplier","t":4,"rt":$n[0].Single,"sn":"backwardSpeedMultiplier","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"cam","t":4,"rt":$n[1].Camera,"sn":"cam"},{"at":[new UnityEngine.TooltipAttribute("Camera distance from the follow target (Cinemachine 3rd Person Follow CameraDistance in the source).")],"a":2,"n":"cameraDistance","t":4,"rt":$n[0].Single,"sn":"cameraDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"cameraRadius","t":4,"rt":$n[0].Single,"sn":"cameraRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("How fast the camera goes back out after an obstacle pulled it in (units per second).")],"a":2,"n":"cameraReturnSpeed","t":4,"rt":$n[0].Single,"sn":"cameraReturnSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"character","t":4,"rt":FMCharacter,"sn":"character"},{"a":1,"n":"currentDistance","t":4,"rt":$n[0].Single,"sn":"currentDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"defaultPitch","t":4,"rt":$n[0].Single,"sn":"defaultPitch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"enableAutoReturn","t":4,"rt":$n[0].Boolean,"sn":"enableAutoReturn","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.HideInInspector()],"a":2,"n":"extraRoll","t":4,"rt":$n[0].Single,"sn":"extraRoll","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"followDistance","t":4,"rt":$n[0].Single,"sn":"followDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"followMaxDistance","t":4,"rt":$n[0].Single,"sn":"followMaxDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"followMinDistance","t":4,"rt":$n[0].Single,"sn":"followMinDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"followTarget","t":4,"rt":$n[1].GameObject,"sn":"followTarget"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"forwardSpeedMultiplier","t":4,"rt":$n[0].Single,"sn":"forwardSpeedMultiplier","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"invertLook","t":4,"rt":$n[0].Boolean,"sn":"invertLook","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"lastLookInputTime","t":4,"rt":$n[0].Single,"sn":"lastLookInputTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"lookArea","t":4,"rt":ScreenDeltaInputSystem,"sn":"lookArea"},{"a":2,"n":"lookSensitivity","t":4,"rt":$n[1].Vector2,"sn":"lookSensitivity"},{"a":2,"n":"maxPitch","t":4,"rt":$n[0].Single,"sn":"maxPitch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"minPitch","t":4,"rt":$n[0].Single,"sn":"minPitch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"pitch","t":4,"rt":$n[0].Single,"sn":"pitch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"planetForward","t":4,"rt":$n[1].Vector3,"sn":"planetForward"},{"a":1,"n":"planetMode","t":4,"rt":$n[0].Boolean,"sn":"planetMode","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SpaceAttribute.$ctor1(15.0)],"a":2,"n":"planetTransform","t":4,"rt":$n[1].Transform,"sn":"planetTransform"},{"a":1,"n":"turnClock","t":4,"rt":$n[0].Single,"sn":"turnClock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"turnDuration","t":4,"rt":$n[0].Single,"sn":"turnDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"turnFromPitch","t":4,"rt":$n[0].Single,"sn":"turnFromPitch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"turnFromYaw","t":4,"rt":$n[0].Single,"sn":"turnFromYaw","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"turnToPitch","t":4,"rt":$n[0].Single,"sn":"turnToPitch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"turnToYaw","t":4,"rt":$n[0].Single,"sn":"turnToYaw","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"viewSet","t":4,"rt":$n[0].Boolean,"sn":"viewSet","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"yaw","t":4,"rt":$n[0].Single,"sn":"yaw","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"backing":true,"n":"<LookAccumulated>k__BackingField","t":4,"rt":$n[0].Single,"sn":"LookAccumulated","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*FM3rdInput end.*/

    /*FMAudio start.*/
    $m("FMAudio", function () { return {"att":1056769,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Play","t":8,"sn":"Play","rt":$n[0].Void},{"a":2,"n":"PlayAtPosition","t":8,"pi":[{"n":"position","pt":$n[1].Vector3,"ps":0}],"sn":"PlayAtPosition","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":2,"n":"IsEmpty","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsEmpty","t":8,"rt":$n[0].Boolean,"fg":"IsEmpty","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsEmpty"},{"a":2,"n":"channel","t":4,"rt":$n[0].Int32,"sn":"channel","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"clip","t":4,"rt":$n[1].AudioClip,"sn":"clip"},{"a":2,"n":"volume","t":4,"rt":$n[0].Single,"sn":"volume","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*FMAudio end.*/

    /*FMCharacter start.*/
    $m("FMCharacter", function () { return {"att":1048577,"a":2,"at":[new UnityEngine.RequireComponent.ctor(UnityEngine.CharacterController)],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"ClipByWalls","t":8,"pi":[{"n":"step","pt":$n[1].Vector3,"ps":0}],"sn":"ClipByWalls","rt":$n[1].Vector3,"p":[$n[1].Vector3]},{"a":2,"n":"EnablePlanet","t":8,"pi":[{"n":"newPlanetTransform","pt":$n[1].Transform,"ps":0},{"n":"enable","pt":$n[0].Boolean,"ps":1}],"sn":"EnablePlanet","rt":$n[0].Void,"p":[$n[1].Transform,$n[0].Boolean]},{"a":1,"n":"Flat","is":true,"t":8,"pi":[{"n":"v","pt":$n[1].Vector3,"ps":0}],"sn":"Flat","rt":$n[1].Vector3,"p":[$n[1].Vector3]},{"a":1,"n":"GetPlanetUp","t":8,"sn":"GetPlanetUp","rt":$n[1].Vector3},{"a":2,"n":"GetPosition","t":8,"sn":"GetPosition","rt":$n[1].Vector3},{"a":2,"n":"IsGrounded","t":8,"sn":"IsGrounded","rt":$n[0].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"IsWalking","t":8,"sn":"IsWalking","rt":$n[0].Boolean,"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"Jump","t":8,"sn":"Jump","rt":$n[0].Void},{"a":1,"n":"MoveOnPlanet","t":8,"pi":[{"n":"dt","pt":$n[0].Single,"ps":0}],"sn":"MoveOnPlanet","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"ReadMoveInput","t":8,"sn":"ReadMoveInput","rt":$n[1].Vector2},{"a":2,"n":"SetMoveAnimSpeed","t":8,"pi":[{"n":"value","pt":$n[0].Single,"ps":0}],"sn":"SetMoveAnimSpeed","rt":$n[0].Void,"p":[$n[0].Single]},{"a":2,"n":"SetPosition","t":8,"pi":[{"n":"position","pt":$n[1].Vector3,"ps":0}],"sn":"SetPosition","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":2,"n":"SetRotation","t":8,"pi":[{"n":"rotation","pt":$n[1].Quaternion,"ps":0}],"sn":"SetRotation","rt":$n[0].Void,"p":[$n[1].Quaternion]},{"a":1,"n":"StepUp","t":8,"pi":[{"n":"step","pt":$n[1].Vector3,"ps":0}],"sn":"StepUp","rt":$n[0].Boolean,"p":[$n[1].Vector3],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"AirControl","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_AirControl","t":8,"rt":$n[0].Single,"fg":"AirControl","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"AirControl"},{"a":2,"n":"BrakingDeceleration","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_BrakingDeceleration","t":8,"rt":$n[0].Single,"fg":"BrakingDeceleration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"BrakingDeceleration"},{"a":2,"n":"Camera","t":16,"rt":$n[1].Camera,"g":{"a":2,"n":"get_Camera","t":8,"rt":$n[1].Camera,"fg":"Camera"},"fn":"Camera"},{"a":2,"n":"DistanceMoved","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_DistanceMoved","t":8,"rt":$n[0].Single,"fg":"DistanceMoved","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"s":{"a":1,"n":"set_DistanceMoved","t":8,"p":[$n[0].Single],"rt":$n[0].Void,"fs":"DistanceMoved"},"fn":"DistanceMoved"},{"a":2,"n":"InputEnabled","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_InputEnabled","t":8,"rt":$n[0].Boolean,"fg":"InputEnabled","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"s":{"a":2,"n":"set_InputEnabled","t":8,"p":[$n[0].Boolean],"rt":$n[0].Void,"fs":"InputEnabled"},"fn":"InputEnabled"},{"a":2,"n":"IsOnPlanet","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsOnPlanet","t":8,"rt":$n[0].Boolean,"fg":"IsOnPlanet","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsOnPlanet"},{"a":2,"n":"JumpCount","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_JumpCount","t":8,"rt":$n[0].Int32,"fg":"JumpCount","box":function ($v) { return Bridge.box($v, System.Int32);}},"s":{"a":1,"n":"set_JumpCount","t":8,"p":[$n[0].Int32],"rt":$n[0].Void,"fs":"JumpCount"},"fn":"JumpCount"},{"a":2,"n":"MaxAcceleration","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_MaxAcceleration","t":8,"rt":$n[0].Single,"fg":"MaxAcceleration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"MaxAcceleration"},{"a":2,"n":"PlanetCenter","t":16,"rt":$n[1].Vector3,"g":{"a":2,"n":"get_PlanetCenter","t":8,"rt":$n[1].Vector3,"fg":"PlanetCenter"},"fn":"PlanetCenter"},{"a":2,"n":"PlanetRadius","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_PlanetRadius","t":8,"rt":$n[0].Single,"fg":"PlanetRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"PlanetRadius"},{"a":2,"n":"RotationRate","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_RotationRate","t":8,"rt":$n[0].Single,"fg":"RotationRate","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"s":{"a":2,"n":"set_RotationRate","t":8,"p":[$n[0].Single],"rt":$n[0].Void,"fs":"RotationRate"},"fn":"RotationRate"},{"a":2,"n":"Velocity","t":16,"rt":$n[1].Vector3,"g":{"a":2,"n":"get_Velocity","t":8,"rt":$n[1].Vector3,"fg":"Velocity"},"fn":"Velocity"},{"a":2,"n":"jumpImpulse","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_jumpImpulse","t":8,"rt":$n[0].Single,"fg":"jumpImpulse","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"s":{"a":2,"n":"set_jumpImpulse","t":8,"p":[$n[0].Single],"rt":$n[0].Void,"fs":"jumpImpulse"},"fn":"jumpImpulse"},{"a":2,"n":"maxWalkSpeed","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_maxWalkSpeed","t":8,"rt":$n[0].Single,"fg":"maxWalkSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"s":{"a":2,"n":"set_maxWalkSpeed","t":8,"p":[$n[0].Single],"rt":$n[0].Void,"fs":"maxWalkSpeed"},"fn":"maxWalkSpeed"},{"a":2,"n":"speed","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_speed","t":8,"rt":$n[0].Single,"fg":"speed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"speed"},{"a":1,"n":"GroundedParam","is":true,"t":4,"rt":$n[0].String,"sn":"GroundedParam"},{"a":1,"n":"MoveAnimSpeedParam","is":true,"t":4,"rt":$n[0].String,"sn":"MoveAnimSpeedParam"},{"a":1,"n":"SpeedParam","is":true,"t":4,"rt":$n[0].String,"sn":"SpeedParam"},{"a":1,"n":"VerticalParam","is":true,"t":4,"rt":$n[0].String,"sn":"VerticalParam"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_airControl","t":4,"rt":$n[0].Single,"sn":"_airControl","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_brakingDecelerationWalking","t":4,"rt":$n[0].Single,"sn":"_brakingDecelerationWalking","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_camera","t":4,"rt":$n[1].Camera,"sn":"_camera"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_gravity","t":4,"rt":$n[1].Vector3,"sn":"_gravity"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_gravityScale","t":4,"rt":$n[0].Single,"sn":"_gravityScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_jumpImpulse","t":4,"rt":$n[0].Single,"sn":"_jumpImpulse","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_maxAcceleration","t":4,"rt":$n[0].Single,"sn":"_maxAcceleration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_maxWalkSpeed","t":4,"rt":$n[0].Single,"sn":"_maxWalkSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"_rotationRate","t":4,"rt":$n[0].Single,"sn":"_rotationRate","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"animator","t":4,"rt":$n[1].Animator,"sn":"animator"},{"a":1,"n":"controller","t":4,"rt":$n[1].CharacterController,"sn":"controller"},{"a":1,"n":"grounded","t":4,"rt":$n[0].Boolean,"sn":"grounded","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"horizontalVelocity","t":4,"rt":$n[1].Vector3,"sn":"horizontalVelocity"},{"a":1,"n":"inputEnabled","t":4,"rt":$n[0].Boolean,"sn":"inputEnabled","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"isPlanet","t":4,"rt":$n[0].Boolean,"sn":"isPlanet","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"joystick","t":4,"rt":PlayableJoystick,"sn":"joystick"},{"a":1,"n":"jumpQueued","t":4,"rt":$n[0].Boolean,"sn":"jumpQueued","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.TooltipAttribute("Source game: GameAudio.PlayJump (jump-02, volume 0.8) from CharacterAudio.OnJumped."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"jumpSound","t":4,"rt":FMAudio,"sn":"jumpSound"},{"a":1,"n":"planetRadius","t":4,"rt":$n[0].Single,"sn":"planetRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SpaceAttribute.$ctor1(15.0)],"a":2,"n":"planetTransform","t":4,"rt":$n[1].Transform,"sn":"planetTransform"},{"a":1,"n":"runDirection","t":4,"rt":$n[1].Vector3,"sn":"runDirection"},{"at":[new UnityEngine.TooltipAttribute("Highest step climbed when walking (Luna ignores CharacterController.stepOffset). Same as the controller's stepOffset."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"stepHeight","t":4,"rt":$n[0].Single,"sn":"stepHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"verticalSpeed","t":4,"rt":$n[0].Single,"sn":"verticalSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"wallHeights","t":4,"rt":$n[0].Array.type(System.Single),"sn":"wallHeights","ro":true},{"at":[new UnityEngine.TooltipAttribute("Hits with a normal steeper than this (normal.y below it) count as walls in ClipByWalls."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"wallNormalY","t":4,"rt":$n[0].Single,"sn":"wallNormalY","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"backing":true,"n":"<DistanceMoved>k__BackingField","t":4,"rt":$n[0].Single,"sn":"DistanceMoved","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"backing":true,"n":"<JumpCount>k__BackingField","t":4,"rt":$n[0].Int32,"sn":"JumpCount","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*FMCharacter end.*/

    /*HiddenMonster start.*/
    $m("HiddenMonster", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"Collect","t":8,"sn":"Collect","rt":$n[0].Void},{"a":1,"n":"ComputeVolume","t":8,"pi":[{"n":"c","pt":$n[1].Collider,"ps":0}],"sn":"ComputeVolume","rt":$n[1].Bounds,"p":[$n[1].Collider]},{"a":2,"n":"HeightOffset","t":8,"pi":[{"n":"p","pt":$n[1].Vector3,"ps":0}],"sn":"HeightOffset","rt":$n[0].Single,"p":[$n[1].Vector3],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"HorizontalDistance","t":8,"pi":[{"n":"p","pt":$n[1].Vector3,"ps":0}],"sn":"HorizontalDistance","rt":$n[0].Single,"p":[$n[1].Vector3],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":2,"n":"Unlock","t":8,"sn":"Unlock","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"CanUnlock","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_CanUnlock","t":8,"rt":$n[0].Boolean,"fg":"CanUnlock","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"CanUnlock"},{"a":2,"n":"CheckMark","t":16,"rt":$n[1].GameObject,"g":{"a":2,"n":"get_CheckMark","t":8,"rt":$n[1].GameObject,"fg":"CheckMark"},"fn":"CheckMark"},{"a":2,"n":"ClaimFx","t":16,"rt":$n[1].ParticleSystem,"g":{"a":2,"n":"get_ClaimFx","t":8,"rt":$n[1].ParticleSystem,"fg":"ClaimFx"},"fn":"ClaimFx"},{"a":2,"n":"MonsterSo","t":16,"rt":MonsterSO,"g":{"a":2,"n":"get_MonsterSo","t":8,"rt":MonsterSO,"fg":"MonsterSo"},"fn":"MonsterSo"},{"a":2,"n":"Obtained","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Obtained","t":8,"rt":$n[0].Boolean,"fg":"Obtained","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"Obtained"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"checkMark","t":4,"rt":$n[1].GameObject,"sn":"checkMark"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"claimFx","t":4,"rt":$n[1].ParticleSystem,"sn":"claimFx"},{"at":[new UnityEngine.TooltipAttribute("Off: touching does nothing; the player unlocks it with a tap (MorphTapStory calls Unlock)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"collectOnTouch","t":4,"rt":$n[0].Boolean,"sn":"collectOnTouch","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"hasVolume","t":4,"rt":$n[0].Boolean,"sn":"hasVolume","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"monsterSO","t":4,"rt":MonsterSO,"sn":"monsterSO"},{"a":1,"n":"obtain","t":4,"rt":$n[0].Boolean,"sn":"obtain","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"volume","t":4,"rt":$n[1].Bounds,"sn":"volume"}]}; }, $n);
    /*HiddenMonster end.*/

    /*MonsterSO start.*/
    $m("MonsterSO", function () { return {"att":1048577,"a":2,"at":[Bridge.apply(new UnityEngine.CreateAssetMenuAttribute(), {
        fileName: "MonsterSO", menuName: "FindMonster/MonsterSO", order: 0
    } )],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Obtain","t":8,"sn":"Obtain","rt":$n[0].Void},{"a":2,"n":"ResetData","t":8,"sn":"ResetData","rt":$n[0].Void},{"a":2,"n":"IsOwn","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsOwn","t":8,"rt":$n[0].Boolean,"fg":"IsOwn","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsOwn"},{"a":2,"n":"displayName","t":4,"rt":$n[0].String,"sn":"displayName"},{"a":2,"n":"icon","t":4,"rt":$n[1].Sprite,"sn":"icon"},{"a":2,"n":"id","t":4,"rt":$n[0].String,"sn":"id"},{"a":1,"n":"isOwn","t":4,"rt":$n[0].Boolean,"sn":"isOwn","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"prefab","t":4,"rt":$n[1].GameObject,"sn":"prefab"},{"at":[new UnityEngine.HeaderAttribute("Rarity (found popup: label + card colour)")],"a":2,"n":"rarity","t":4,"rt":$n[0].String,"sn":"rarity"},{"a":2,"n":"rarityColor","t":4,"rt":$n[1].Color,"sn":"rarityColor"}]}; }, $n);
    /*MonsterSO end.*/

    /*MorphHuntStory start.*/
    $m("MorphHuntStory", function () { return {"nested":[MorphHuntStory.Step],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"AfterUnlock","t":8,"sn":"AfterUnlock","rt":$n[3].IEnumerator},{"a":1,"n":"ApplyMorphType","t":8,"sn":"ApplyMorphType","rt":$n[0].Void},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"GuideTo","t":8,"pi":[{"n":"morph","pt":HiddenMonster,"ps":0}],"sn":"GuideTo","rt":$n[0].Void,"p":[HiddenMonster]},{"a":2,"n":"HandleCollected","t":8,"pi":[{"n":"monster","pt":HiddenMonster,"ps":0}],"sn":"HandleCollected","rt":$n[0].Boolean,"p":[HiddenMonster],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"HideGuide","t":8,"sn":"HideGuide","rt":$n[0].Void},{"a":1,"n":"IsMorph","t":8,"pi":[{"n":"monster","pt":HiddenMonster,"ps":0}],"sn":"IsMorph","rt":$n[0].Boolean,"p":[HiddenMonster],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"NextMorph","t":8,"sn":"NextMorph","rt":HiddenMonster},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":2,"n":"SetMorph","is":true,"t":8,"pi":[{"n":"spot","pt":HiddenMonster,"ps":0},{"n":"so","pt":MonsterSO,"ps":1}],"sn":"SetMorph","rt":$n[0].Void,"p":[HiddenMonster,MonsterSO]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"TurnToMorph","t":8,"pi":[{"n":"morph","pt":$n[1].Transform,"ps":0}],"sn":"TurnToMorph","rt":$n[0].Void,"p":[$n[1].Transform]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Instance","is":true,"t":16,"rt":MorphHuntStory,"g":{"a":2,"n":"get_Instance","t":8,"rt":MorphHuntStory,"fg":"Instance","is":true},"s":{"a":1,"n":"set_Instance","t":8,"p":[MorphHuntStory],"rt":$n[0].Void,"fs":"Instance","is":true},"fn":"Instance"},{"at":[new UnityEngine.TooltipAttribute("\"Almost There!\": horizontal distance to the morph..."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"almostDistance","t":4,"rt":$n[0].Single,"sn":"almostDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("...with the player's feet at most this far below the morph's feet."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"almostHeight","t":4,"rt":$n[0].Single,"sn":"almostHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"almostShown","t":4,"rt":$n[0].Boolean,"sn":"almostShown","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.TooltipAttribute("Shown once the player is up close to the morph. Empty = none."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"almostText","t":4,"rt":$n[0].String,"sn":"almostText"},{"at":[new UnityEngine.TooltipAttribute("Optional: where the guide arrow ends while it leads to the guide anchor (e.g. the ground under the wheelbarrow)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"arrowAnchor","t":4,"rt":$n[1].Transform,"sn":"arrowAnchor"},{"a":1,"n":"arrowOnAnchor","t":4,"rt":$n[0].Boolean,"sn":"arrowOnAnchor","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.TooltipAttribute("The arrow switches from the wheelbarrow to the morph once the player stands no lower than this below the guide anchor."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"arrowSwitchBelow","t":4,"rt":$n[0].Single,"sn":"arrowSwitchBelow","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cameraTurnDuration","t":4,"rt":$n[0].Single,"sn":"cameraTurnDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"clock","t":4,"rt":$n[0].Single,"sn":"clock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"finalDuration","t":4,"rt":$n[0].Single,"sn":"finalDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Shown at the end: the morph icons + text (built in the scene)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"finalPanel","t":4,"rt":PlayableFrame,"sn":"finalPanel"},{"at":[new UnityEngine.TooltipAttribute("Optional: the hand points here instead of at the morph (e.g. the wheelbarrow to climb on)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"guideAnchor","t":4,"rt":$n[1].Transform,"sn":"guideAnchor"},{"at":[new UnityEngine.TooltipAttribute("Optional world label shown with the hand at the guide anchor (built in the scene)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"guideLabel","t":4,"rt":$n[1].GameObject,"sn":"guideLabel"},{"at":[new UnityEngine.HeaderAttribute("Feedback"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hand","t":4,"rt":PointerHand,"sn":"hand"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"handHideDistance","t":4,"rt":$n[0].Single,"sn":"handHideDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Where the hand taps, from the target's position (target's orientation)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"handOffset","t":4,"rt":$n[1].Vector3,"sn":"handOffset"},{"at":[new UnityEngine.HeaderAttribute("Timing"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"introDelay","t":4,"rt":$n[0].Single,"sn":"introDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Texts"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"introText","t":4,"rt":$n[0].String,"sn":"introText"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"look","t":4,"rt":FM3rdInput,"sn":"look"},{"at":[new UnityEngine.TooltipAttribute("Morphs that LunaController.TypeMorph picks from for the first spot (index = type value)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"morphOptions","t":4,"rt":System.Array.type(MonsterSO),"sn":"morphOptions"},{"at":[new UnityEngine.TooltipAttribute("The hidden morphs, in the order the guide shows them."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"morphs","t":4,"rt":System.Array.type(HiddenMonster),"sn":"morphs"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"oneMoreText","t":4,"rt":$n[0].String,"sn":"oneMoreText"},{"at":[new UnityEngine.HeaderAttribute("Scene"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"player","t":4,"rt":FMCharacter,"sn":"player"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"shine","t":4,"rt":ShineBurst,"sn":"shine"},{"at":[new UnityEngine.HeaderAttribute("Start view"),new UnityEngine.TooltipAttribute("At the start the camera looks towards this point (e.g. the morph on the haystack)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"startLookAt","t":4,"rt":$n[1].Transform,"sn":"startLookAt"},{"at":[new UnityEngine.TooltipAttribute("Camera pitch at the start; negative looks up."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"startPitch","t":4,"rt":$n[0].Single,"sn":"startPitch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"step","t":4,"rt":MorphHuntStory.Step,"sn":"step","box":function ($v) { return Bridge.box($v, MorphHuntStory.Step, System.Enum.toStringFn(MorphHuntStory.Step));}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"storyText","t":4,"rt":StoryTextView,"sn":"storyText"},{"a":1,"n":"target","t":4,"rt":$n[1].Transform,"sn":"target"},{"at":[new UnityEngine.TooltipAttribute("Text shown above the found popup when a morph is unlocked (its own canvas above the popup)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"unlockText","t":4,"rt":StoryTextView,"sn":"unlockText"},{"a":1,"n":"unlocked","t":4,"rt":$n[0].Int32,"sn":"unlocked","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.TooltipAttribute("{0} = morphs unlocked, {1} = total. Empty = no text over the found popup."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"unlockedFormat","t":4,"rt":$n[0].String,"sn":"unlockedFormat"},{"a":1,"backing":true,"n":"<Instance>k__BackingField","is":true,"t":4,"rt":MorphHuntStory,"sn":"Instance"}]}; }, $n);
    /*MorphHuntStory end.*/

    /*MorphHuntStory+Step start.*/
    $m("MorphHuntStory.Step", function () { return {"td":MorphHuntStory,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Final","is":true,"t":4,"rt":MorphHuntStory.Step,"sn":"Final","box":function ($v) { return Bridge.box($v, MorphHuntStory.Step, System.Enum.toStringFn(MorphHuntStory.Step));}},{"a":2,"n":"Hunt","is":true,"t":4,"rt":MorphHuntStory.Step,"sn":"Hunt","box":function ($v) { return Bridge.box($v, MorphHuntStory.Step, System.Enum.toStringFn(MorphHuntStory.Step));}},{"a":2,"n":"Intro","is":true,"t":4,"rt":MorphHuntStory.Step,"sn":"Intro","box":function ($v) { return Bridge.box($v, MorphHuntStory.Step, System.Enum.toStringFn(MorphHuntStory.Step));}},{"a":2,"n":"Unlocking","is":true,"t":4,"rt":MorphHuntStory.Step,"sn":"Unlocking","box":function ($v) { return Bridge.box($v, MorphHuntStory.Step, System.Enum.toStringFn(MorphHuntStory.Step));}}]}; }, $n);
    /*MorphHuntStory+Step end.*/

    /*MorphTapStory start.*/
    $m("MorphTapStory", function () { return {"nested":[MorphTapStory.Step],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"AfterUnlock","t":8,"pi":[{"n":"last","pt":$n[0].Boolean,"ps":0}],"sn":"AfterUnlock","rt":$n[3].IEnumerator,"p":[$n[0].Boolean]},{"a":1,"n":"ApplyMorphTypes","t":8,"sn":"ApplyMorphTypes","rt":$n[0].Void},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"Final","t":8,"sn":"Final","rt":$n[3].IEnumerator},{"a":1,"n":"FindNear","t":8,"pi":[{"n":"p","pt":$n[1].Vector3,"ps":0}],"sn":"FindNear","rt":HiddenMonster,"p":[$n[1].Vector3]},{"a":1,"n":"GuideToNext","t":8,"sn":"GuideToNext","rt":$n[0].Void},{"a":2,"n":"HandleCollected","t":8,"pi":[{"n":"monster","pt":HiddenMonster,"ps":0}],"sn":"HandleCollected","rt":$n[0].Boolean,"p":[HiddenMonster],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"IsMorph","t":8,"pi":[{"n":"monster","pt":HiddenMonster,"ps":0}],"sn":"IsMorph","rt":$n[0].Boolean,"p":[HiddenMonster],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":1,"n":"OnTap","t":8,"sn":"OnTap","rt":$n[0].Void},{"a":1,"n":"Remaining","t":8,"sn":"Remaining","rt":$n[0].Int32,"box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"SetNear","t":8,"pi":[{"n":"monster","pt":HiddenMonster,"ps":0}],"sn":"SetNear","rt":$n[0].Void,"p":[HiddenMonster]},{"a":1,"n":"Shrink","t":8,"pi":[{"n":"monster","pt":HiddenMonster,"ps":0}],"sn":"Shrink","rt":$n[3].IEnumerator,"p":[HiddenMonster]},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Instance","is":true,"t":16,"rt":MorphTapStory,"g":{"a":2,"n":"get_Instance","t":8,"rt":MorphTapStory,"fg":"Instance","is":true},"s":{"a":1,"n":"set_Instance","t":8,"p":[MorphTapStory],"rt":$n[0].Void,"fs":"Instance","is":true},"fn":"Instance"},{"a":1,"n":"clock","t":4,"rt":$n[0].Single,"sn":"clock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Paper confetti fired from both sides of the screen when all the morphs are unlocked (UI, above the final panel)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"confetti","t":4,"rt":ConfettiBurst,"sn":"confetti"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"finalDuration","t":4,"rt":$n[0].Single,"sn":"finalDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Shown at the end: the morphs unlocked on cards, under the final text (built in the scene). Empty = the final text only."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"finalPanel","t":4,"rt":MorphUnlockedPanel,"sn":"finalPanel"},{"at":[new UnityEngine.TooltipAttribute("Played once with the confetti."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"finalSound","t":4,"rt":FMAudio,"sn":"finalSound"},{"at":[new UnityEngine.TooltipAttribute("{0} = HUD count, {1} = HUD total."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"finalText","t":4,"rt":$n[0].String,"sn":"finalText"},{"at":[new UnityEngine.TooltipAttribute("Title of the final panel; gets the final text."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"finalTitle","t":4,"rt":$n[4].TMP_Text,"sn":"finalTitle"},{"at":[new UnityEngine.HeaderAttribute("Tuning"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"introDelay","t":4,"rt":$n[0].Single,"sn":"introDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Texts"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"introText","t":4,"rt":$n[0].String,"sn":"introText"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"look","t":4,"rt":FM3rdInput,"sn":"look"},{"at":[new UnityEngine.TooltipAttribute("After the first unlock while 2+ are hidden; {0} = morphs still hidden (optional)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"moreText","t":4,"rt":$n[0].String,"sn":"moreText"},{"at":[new UnityEngine.TooltipAttribute("Morphs that TypeMorph1/2/3 pick from (index = type value)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"morphOptions","t":4,"rt":System.Array.type(MonsterSO),"sn":"morphOptions"},{"at":[new UnityEngine.TooltipAttribute("The hidden morphs; LunaController.TypeMorph1/2/3 choose the model of each spot."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"morphs","t":4,"rt":System.Array.type(HiddenMonster),"sn":"morphs"},{"a":1,"n":"near","t":4,"rt":HiddenMonster,"sn":"near"},{"at":[new UnityEngine.TooltipAttribute("When one morph is left."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"oneMoreText","t":4,"rt":$n[0].String,"sn":"oneMoreText"},{"at":[new UnityEngine.HeaderAttribute("Scene"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"player","t":4,"rt":FMCharacter,"sn":"player"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"progress","t":4,"rt":MonsterProgressBar,"sn":"progress"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"shine","t":4,"rt":ShineBurst,"sn":"shine"},{"at":[new UnityEngine.TooltipAttribute("On: the morph card (FindMonsterManager's found popup) opens on every unlock, as in V05; the story goes on once it closes."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"showMorphCard","t":4,"rt":$n[0].Boolean,"sn":"showMorphCard","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"shrinkDuration","t":4,"rt":$n[0].Single,"sn":"shrinkDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Start view"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"startLookAt","t":4,"rt":$n[1].Transform,"sn":"startLookAt"},{"at":[new UnityEngine.TooltipAttribute("Camera pitch at the start; negative looks up."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"startPitch","t":4,"rt":$n[0].Single,"sn":"startPitch","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"step","t":4,"rt":MorphTapStory.Step,"sn":"step","box":function ($v) { return Bridge.box($v, MorphTapStory.Step, System.Enum.toStringFn(MorphTapStory.Step));}},{"at":[new UnityEngine.HeaderAttribute("UI (built in the scene)"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"storyText","t":4,"rt":StoryTextView,"sn":"storyText"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tapButton","t":4,"rt":$n[5].Button,"sn":"tapButton"},{"at":[new UnityEngine.TooltipAttribute("The tap prompt shows within this horizontal distance of a morph's box..."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tapDistance","t":4,"rt":$n[0].Single,"sn":"tapDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("...with the player's feet at most this far above/below the box."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tapHeight","t":4,"rt":$n[0].Single,"sn":"tapHeight","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Tap prompt shown near a morph (the button + hand)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tapPrompt","t":4,"rt":$n[1].GameObject,"sn":"tapPrompt"},{"at":[new UnityEngine.TooltipAttribute("Played on unlock when the morph card is off (the card plays its own sound)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"unlockSound","t":4,"rt":FMAudio,"sn":"unlockSound"},{"a":1,"backing":true,"n":"<Instance>k__BackingField","is":true,"t":4,"rt":MorphTapStory,"sn":"Instance"}]}; }, $n);
    /*MorphTapStory end.*/

    /*MorphTapStory+Step start.*/
    $m("MorphTapStory.Step", function () { return {"td":MorphTapStory,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Final","is":true,"t":4,"rt":MorphTapStory.Step,"sn":"Final","box":function ($v) { return Bridge.box($v, MorphTapStory.Step, System.Enum.toStringFn(MorphTapStory.Step));}},{"a":2,"n":"Hunt","is":true,"t":4,"rt":MorphTapStory.Step,"sn":"Hunt","box":function ($v) { return Bridge.box($v, MorphTapStory.Step, System.Enum.toStringFn(MorphTapStory.Step));}},{"a":2,"n":"Intro","is":true,"t":4,"rt":MorphTapStory.Step,"sn":"Intro","box":function ($v) { return Bridge.box($v, MorphTapStory.Step, System.Enum.toStringFn(MorphTapStory.Step));}},{"a":2,"n":"Unlocking","is":true,"t":4,"rt":MorphTapStory.Step,"sn":"Unlocking","box":function ($v) { return Bridge.box($v, MorphTapStory.Step, System.Enum.toStringFn(MorphTapStory.Step));}}]}; }, $n);
    /*MorphTapStory+Step end.*/

    /*PlayableAudio start.*/
    $m("PlayableAudio", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":2,"n":"Play","is":true,"t":8,"pi":[{"n":"clip","pt":$n[1].AudioClip,"ps":0},{"n":"volume","dv":1.0,"o":true,"pt":$n[0].Single,"ps":1}],"sn":"Play","rt":$n[0].Void,"p":[$n[1].AudioClip,$n[0].Single]},{"a":2,"n":"PlayButtonClick","is":true,"t":8,"sn":"PlayButtonClick","rt":$n[0].Void},{"a":2,"n":"Instance","is":true,"t":16,"rt":PlayableAudio,"g":{"a":2,"n":"get_Instance","t":8,"rt":PlayableAudio,"fg":"Instance","is":true},"s":{"a":1,"n":"set_Instance","t":8,"p":[PlayableAudio],"rt":$n[0].Void,"fs":"Instance","is":true},"fn":"Instance"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"buttonClick","t":4,"rt":$n[1].AudioClip,"sn":"buttonClick"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"source","t":4,"rt":$n[1].AudioSource,"sn":"source"},{"a":1,"backing":true,"n":"<Instance>k__BackingField","is":true,"t":4,"rt":PlayableAudio,"sn":"Instance"}]}; }, $n);
    /*PlayableAudio end.*/

    /*PlayerSO start.*/
    $m("PlayerSO", function () { return {"att":1048577,"a":2,"at":[Bridge.apply(new UnityEngine.CreateAssetMenuAttribute(), {
        fileName: "PlayerSO", menuName: "FindMonster/PlayerSO", order: 0
    } )],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"JumpImpulse","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_JumpImpulse","t":8,"rt":$n[0].Single,"fg":"JumpImpulse","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"JumpImpulse"},{"a":2,"n":"MaxSpeed","t":16,"rt":$n[0].Single,"g":{"a":2,"n":"get_MaxSpeed","t":8,"rt":$n[0].Single,"fg":"MaxSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},"fn":"MaxSpeed"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"jumpImpulse","t":4,"rt":$n[0].Single,"sn":"jumpImpulse","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"maxSpeed","t":4,"rt":$n[0].Single,"sn":"maxSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*PlayerSO end.*/

    /*PointerHand start.*/
    $m("PointerHand", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"Hide","t":8,"sn":"Hide","rt":$n[0].Void},{"a":1,"n":"LateUpdate","t":8,"sn":"LateUpdate","rt":$n[0].Void},{"a":2,"n":"Point","t":8,"pi":[{"n":"newTarget","pt":$n[1].Transform,"ps":0},{"n":"newOffset","pt":$n[1].Vector3,"ps":1}],"sn":"Point","rt":$n[0].Void,"p":[$n[1].Transform,$n[1].Vector3]},{"a":1,"n":"Sample","is":true,"t":8,"pi":[{"n":"v","pt":$n[0].Array.type(System.Single),"ps":0},{"n":"time","pt":$n[0].Single,"ps":1}],"sn":"Sample","rt":$n[0].Single,"p":[$n[0].Array.type(System.Single),$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"KeyT","is":true,"t":4,"rt":$n[0].Array.type(System.Single),"sn":"KeyT","ro":true},{"a":1,"n":"MoveK","is":true,"t":4,"rt":$n[0].Array.type(System.Single),"sn":"MoveK","ro":true},{"a":1,"n":"RotK","is":true,"t":4,"rt":$n[0].Array.type(System.Single),"sn":"RotK","ro":true},{"a":1,"n":"ScaleK","is":true,"t":4,"rt":$n[0].Array.type(System.Single),"sn":"ScaleK","ro":true},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"appearDuration","t":4,"rt":$n[0].Single,"sn":"appearDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("On: the hand just moves up and down along the finger (no press squash, no wobble, no ring)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"bob","t":4,"rt":$n[0].Boolean,"sn":"bob","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"cam","t":4,"rt":$n[1].Camera,"sn":"cam"},{"a":1,"n":"clock","t":4,"rt":$n[0].Single,"sn":"clock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Seconds per tap."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cycle","t":4,"rt":$n[0].Single,"sn":"cycle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Finger direction in the sprite (from the palm to the finger tip), in the hand's local XY."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"fingerDirection","t":4,"rt":$n[1].Vector2,"sn":"fingerDirection"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"height","t":4,"rt":$n[0].Single,"sn":"height","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("How far (world units) the hand lifts back before pressing in."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"liftDistance","t":4,"rt":$n[0].Single,"sn":"liftDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"offset","t":4,"rt":$n[1].Vector3,"sn":"offset"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pause","t":4,"rt":$n[0].Single,"sn":"pause","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pivot","t":4,"rt":$n[1].Transform,"sn":"pivot"},{"a":1,"n":"pivotBase","t":4,"rt":$n[1].Vector3,"sn":"pivotBase"},{"a":1,"n":"pivotScale","t":4,"rt":$n[1].Vector3,"sn":"pivotScale"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"ripple","t":4,"rt":$n[1].SpriteRenderer,"sn":"ripple"},{"a":1,"n":"rippleBaseScale","t":4,"rt":$n[1].Vector3,"sn":"rippleBaseScale"},{"a":1,"n":"rippleColor","t":4,"rt":$n[1].Color,"sn":"rippleColor"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rippleScale","t":4,"rt":$n[0].Single,"sn":"rippleScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"target","t":4,"rt":$n[1].Transform,"sn":"target"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"visual","t":4,"rt":$n[1].Transform,"sn":"visual"},{"a":1,"n":"visualScale","t":4,"rt":$n[1].Vector3,"sn":"visualScale"}]}; }, $n);
    /*PointerHand end.*/

    /*PopupSuggest start.*/
    $m("PopupSuggest", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cappingTime","t":4,"rt":$n[0].Single,"sn":"cappingTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"panel","t":4,"rt":PopupSuggestPanel,"sn":"panel"},{"a":1,"n":"timer","t":4,"rt":$n[0].Single,"sn":"timer","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*PopupSuggest end.*/

    /*PortalGlow start.*/
    $m("PortalGlow", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Activate","t":8,"sn":"Activate","rt":$n[0].Void},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"Deactivate","t":8,"sn":"Deactivate","rt":$n[0].Void},{"a":1,"n":"SetColor","t":8,"pi":[{"n":"color","pt":$n[1].Color,"ps":0}],"sn":"SetColor","rt":$n[0].Void,"p":[$n[1].Color]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Active","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Active","t":8,"rt":$n[0].Boolean,"fg":"Active","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"Active"},{"a":1,"n":"baseColor","t":4,"rt":$n[1].Color,"sn":"baseColor"},{"a":1,"n":"baseScale","t":4,"rt":$n[1].Vector3,"sn":"baseScale"},{"a":1,"n":"clock","t":4,"rt":$n[0].Single,"sn":"clock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"faces","t":4,"rt":System.Array.type(UnityEngine.SpriteRenderer),"sn":"faces"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"glowColor","t":4,"rt":$n[1].Color,"sn":"glowColor"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pulseScale","t":4,"rt":$n[0].Single,"sn":"pulseScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pulseSpeed","t":4,"rt":$n[0].Single,"sn":"pulseSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rampDuration","t":4,"rt":$n[0].Single,"sn":"rampDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Inner portal sprite (the purple surface)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"surface","t":4,"rt":$n[1].SpriteRenderer,"sn":"surface"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"swirl","t":4,"rt":$n[1].ParticleSystem,"sn":"swirl"}]}; }, $n);
    /*PortalGlow end.*/

    /*PortalStory start.*/
    $m("PortalStory", function () { return {"nested":[PortalStory.Step],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"AppearRoutine","t":8,"sn":"AppearRoutine","rt":$n[3].IEnumerator},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"HandleCollected","t":8,"pi":[{"n":"monster","pt":HiddenMonster,"ps":0}],"sn":"HandleCollected","rt":$n[0].Boolean,"p":[HiddenMonster],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":1,"n":"OnTeleportStarted","t":8,"pi":[{"n":"used","pt":TeleportPortal,"ps":0}],"sn":"OnTeleportStarted","rt":$n[0].Void,"p":[TeleportPortal]},{"a":1,"n":"OnTeleported","t":8,"pi":[{"n":"used","pt":TeleportPortal,"ps":0}],"sn":"OnTeleported","rt":$n[0].Void,"p":[TeleportPortal]},{"a":1,"n":"UnlockRoutine","t":8,"sn":"UnlockRoutine","rt":$n[3].IEnumerator},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Instance","is":true,"t":16,"rt":PortalStory,"g":{"a":2,"n":"get_Instance","t":8,"rt":PortalStory,"fg":"Instance","is":true},"s":{"a":1,"n":"set_Instance","t":8,"p":[PortalStory],"rt":$n[0].Void,"fs":"Instance","is":true},"fn":"Instance"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"appearDuration","t":4,"rt":$n[0].Single,"sn":"appearDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Prefab played where the secret morph appears."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"appearFx","t":4,"rt":$n[1].ParticleSystem,"sn":"appearFx"},{"at":[new UnityEngine.HeaderAttribute("Texts"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"awaitText","t":4,"rt":$n[0].String,"sn":"awaitText"},{"a":1,"n":"clock","t":4,"rt":$n[0].Single,"sn":"clock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"endCardDelay","t":4,"rt":$n[0].Single,"sn":"endCardDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"enterText","t":4,"rt":$n[0].String,"sn":"enterText"},{"at":[new UnityEngine.HeaderAttribute("Feedback"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hand","t":4,"rt":PointerHand,"sn":"hand"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"handHideDistance","t":4,"rt":$n[0].Single,"sn":"handHideDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Timing"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"introDelay","t":4,"rt":$n[0].Single,"sn":"introDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"nearDistance","t":4,"rt":$n[0].Single,"sn":"nearDistance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Scene"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"player","t":4,"rt":FMCharacter,"sn":"player"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"portal","t":4,"rt":TeleportPortal,"sn":"portal"},{"at":[new UnityEngine.TooltipAttribute("Portal root (distance test and hand anchor)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"portalAnchor","t":4,"rt":$n[1].Transform,"sn":"portalAnchor"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"portalGlow","t":4,"rt":PortalGlow,"sn":"portalGlow"},{"at":[new UnityEngine.TooltipAttribute("Hand position from the portal root, in the portal's orientation (z = towards the front/player side)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"portalHandOffset","t":4,"rt":$n[1].Vector3,"sn":"portalHandOffset"},{"at":[new UnityEngine.TooltipAttribute("Child of the secret monster that pops in when it appears."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"secretModel","t":4,"rt":$n[1].Transform,"sn":"secretModel"},{"a":1,"n":"secretModelScale","t":4,"rt":$n[1].Vector3,"sn":"secretModelScale"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"secretMonster","t":4,"rt":HiddenMonster,"sn":"secretMonster"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"shine","t":4,"rt":ShineBurst,"sn":"shine"},{"a":1,"n":"step","t":4,"rt":PortalStory.Step,"sn":"step","box":function ($v) { return Bridge.box($v, PortalStory.Step, System.Enum.toStringFn(PortalStory.Step));}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"storyText","t":4,"rt":StoryTextView,"sn":"storyText"},{"at":[new UnityEngine.TooltipAttribute("Text shown on top of the found popup when the secret morph is collected (its own canvas above the popup)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"unlockTextView","t":4,"rt":StoryTextView,"sn":"unlockTextView"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"unlockedText","t":4,"rt":$n[0].String,"sn":"unlockedText"},{"a":1,"backing":true,"n":"<Instance>k__BackingField","is":true,"t":4,"rt":PortalStory,"sn":"Instance"}]}; }, $n);
    /*PortalStory end.*/

    /*PortalStory+Step start.*/
    $m("PortalStory.Step", function () { return {"td":PortalStory,"att":259,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"EnterPortal","is":true,"t":4,"rt":PortalStory.Step,"sn":"EnterPortal","box":function ($v) { return Bridge.box($v, PortalStory.Step, System.Enum.toStringFn(PortalStory.Step));}},{"a":2,"n":"FindSecret","is":true,"t":4,"rt":PortalStory.Step,"sn":"FindSecret","box":function ($v) { return Bridge.box($v, PortalStory.Step, System.Enum.toStringFn(PortalStory.Step));}},{"a":2,"n":"GoToPortal","is":true,"t":4,"rt":PortalStory.Step,"sn":"GoToPortal","box":function ($v) { return Bridge.box($v, PortalStory.Step, System.Enum.toStringFn(PortalStory.Step));}},{"a":2,"n":"Intro","is":true,"t":4,"rt":PortalStory.Step,"sn":"Intro","box":function ($v) { return Bridge.box($v, PortalStory.Step, System.Enum.toStringFn(PortalStory.Step));}},{"a":2,"n":"Unlocked","is":true,"t":4,"rt":PortalStory.Step,"sn":"Unlocked","box":function ($v) { return Bridge.box($v, PortalStory.Step, System.Enum.toStringFn(PortalStory.Step));}}]}; }, $n);
    /*PortalStory+Step end.*/

    /*ScaleYoyo start.*/
    $m("ScaleYoyo", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"Ease","t":8,"pi":[{"n":"t","pt":$n[0].Single,"ps":0}],"sn":"Ease","rt":$n[0].Single,"p":[$n[0].Single],"box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":1,"n":"OnEnable","t":8,"sn":"OnEnable","rt":$n[0].Void},{"a":1,"n":"Restore","t":8,"sn":"Restore","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"IsRotate","t":16,"rt":$n[0].Boolean,"g":{"a":1,"n":"get_IsRotate","t":8,"rt":$n[0].Boolean,"fg":"IsRotate","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsRotate"},{"a":2,"n":"animationType","t":4,"rt":$n[0].Int32,"sn":"animationType","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"autoPlay","t":4,"rt":$n[0].Boolean,"sn":"autoPlay","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"delay","t":4,"rt":$n[0].Single,"sn":"delay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"duration","t":4,"rt":$n[0].Single,"sn":"duration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"easeType","t":4,"rt":$n[0].Int32,"sn":"easeType","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"endValueV3","t":4,"rt":$n[1].Vector3,"sn":"endValueV3"},{"a":2,"n":"isRelative","t":4,"rt":$n[0].Boolean,"sn":"isRelative","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"loopType","t":4,"rt":$n[0].Int32,"sn":"loopType","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":2,"n":"loops","t":4,"rt":$n[0].Int32,"sn":"loops","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"playing","t":4,"rt":$n[0].Boolean,"sn":"playing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"startEuler","t":4,"rt":$n[1].Vector3,"sn":"startEuler"},{"a":1,"n":"startRotation","t":4,"rt":$n[1].Quaternion,"sn":"startRotation"},{"a":1,"n":"startScale","t":4,"rt":$n[1].Vector3,"sn":"startScale"},{"a":1,"n":"time","t":4,"rt":$n[0].Single,"sn":"time","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*ScaleYoyo end.*/

    /*ShineBurst start.*/
    $m("ShineBurst", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"Play","t":8,"pi":[{"n":"position","pt":$n[1].Vector3,"ps":0}],"sn":"Play","rt":$n[0].Void,"p":[$n[1].Vector3]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"baseColor","t":4,"rt":$n[1].Color,"sn":"baseColor"},{"a":1,"n":"cam","t":4,"rt":$n[1].Camera,"sn":"cam"},{"a":1,"n":"clock","t":4,"rt":$n[0].Single,"sn":"clock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"duration","t":4,"rt":$n[0].Single,"sn":"duration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"endScale","t":4,"rt":$n[0].Single,"sn":"endScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sprite","t":4,"rt":$n[1].SpriteRenderer,"sn":"sprite"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"startScale","t":4,"rt":$n[0].Single,"sn":"startScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*ShineBurst end.*/

    /*SolidBox start.*/
    $m("SolidBox", function () { return {"att":1048577,"a":2,"at":[new UnityEngine.RequireComponent.ctor(UnityEngine.BoxCollider)],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":1,"n":"OnEnable","t":8,"sn":"OnEnable","rt":$n[0].Void},{"a":1,"n":"Penetration","t":8,"pi":[{"n":"position","pt":$n[1].Vector3,"ps":0},{"n":"controller","pt":$n[1].CharacterController,"ps":1},{"n":"push","out":true,"pt":$n[1].Vector3,"ps":2}],"sn":"Penetration","rt":$n[0].Boolean,"p":[$n[1].Vector3,$n[1].CharacterController,$n[1].Vector3],"box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":2,"n":"PushOut","is":true,"t":8,"pi":[{"n":"controller","pt":$n[1].CharacterController,"ps":0}],"sn":"PushOut","rt":$n[0].Void,"p":[$n[1].CharacterController]},{"a":1,"n":"All","is":true,"t":4,"rt":$n[2].List$1(SolidBox),"sn":"All","ro":true},{"a":1,"n":"box","t":4,"rt":$n[1].BoxCollider,"sn":"box"},{"at":[new UnityEngine.TooltipAttribute("Feet this close below the top are lifted onto it instead of being pushed out sideways."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"liftOntoTop","t":4,"rt":$n[0].Single,"sn":"liftOntoTop","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*SolidBox end.*/

    /*TeleportPortal start.*/
    $m("TeleportPortal", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"TeleportRoutine","t":8,"pi":[{"n":"character","pt":FMCharacter,"ps":0}],"sn":"TeleportRoutine","rt":$n[3].IEnumerator,"p":[FMCharacter]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"Cooldown","is":true,"t":4,"rt":$n[0].Single,"sn":"Cooldown","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"busy","is":true,"t":4,"rt":$n[0].Boolean,"sn":"busy","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"hasVolume","t":4,"rt":$n[0].Boolean,"sn":"hasVolume","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.TooltipAttribute("On: planet gravity around 'planet'. Off: back to normal gravity.")],"a":2,"n":"isPlanet","t":4,"rt":$n[0].Boolean,"sn":"isPlanet","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"lastTeleportTime","is":true,"t":4,"rt":$n[0].Single,"sn":"lastTeleportTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Planet to walk on after the teleport (its centre is the gravity centre).")],"a":2,"n":"planet","t":4,"rt":$n[1].Transform,"sn":"planet"},{"at":[new UnityEngine.TooltipAttribute("Arrival point (position and rotation).")],"a":2,"n":"pos","t":4,"rt":$n[1].Transform,"sn":"pos"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"teleportSound","t":4,"rt":FMAudio,"sn":"teleportSound"},{"at":[new UnityEngine.TooltipAttribute("Extra size added to the portal box when testing the player (the portal is thin).")],"a":2,"n":"touchPadding","t":4,"rt":$n[1].Vector3,"sn":"touchPadding"},{"a":1,"n":"volume","t":4,"rt":$n[1].Bounds,"sn":"volume"}]}; }, $n);
    /*TeleportPortal end.*/

    /*TurtorialArrow start.*/
    $m("TurtorialArrow", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":2,"n":"StartDraw","t":8,"pi":[{"n":"target","pt":$n[1].Transform,"ps":0},{"n":"start","pt":$n[1].Transform,"ps":1}],"sn":"StartDraw","rt":$n[0].Void,"p":[$n[1].Transform,$n[1].Transform]},{"a":2,"n":"StopDraw","t":8,"sn":"StopDraw","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Active","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Active","t":8,"rt":$n[0].Boolean,"fg":"Active","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"Active"},{"a":2,"n":"CurrentTarget","t":16,"rt":$n[1].Transform,"g":{"a":2,"n":"get_CurrentTarget","t":8,"rt":$n[1].Transform,"fg":"CurrentTarget"},"fn":"CurrentTarget"},{"a":2,"n":"Instance","is":true,"t":4,"rt":TurtorialArrow,"sn":"Instance"},{"a":1,"n":"active","t":4,"rt":$n[0].Boolean,"sn":"active","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"arc","t":4,"rt":System.Array.type(UnityEngine.Vector3),"sn":"arc"},{"a":1,"n":"baseRotation","t":4,"rt":$n[1].Quaternion,"sn":"baseRotation"},{"a":1,"n":"character","t":4,"rt":FMCharacter,"sn":"character"},{"a":1,"n":"characterTrans","t":4,"rt":$n[1].Transform,"sn":"characterTrans"},{"a":1,"n":"currentTarget","t":4,"rt":$n[1].Transform,"sn":"currentTarget"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lineRenderer","t":4,"rt":$n[1].LineRenderer,"sn":"lineRenderer"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"offset","t":4,"rt":$n[1].Vector3,"sn":"offset"},{"at":[new UnityEngine.TooltipAttribute("Points used for the arc on a planet."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"planetSegments","t":4,"rt":$n[0].Int32,"sn":"planetSegments","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"positionDraws","t":4,"rt":System.Array.type(UnityEngine.Vector3),"sn":"positionDraws","ro":true}]}; }, $n);
    /*TurtorialArrow end.*/

    /*LunaController start.*/
    $m("LunaController", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"ClickCTA","t":8,"sn":"ClickCTA","rt":$n[0].Void},{"a":1,"n":"EndAfterTime","t":8,"sn":"EndAfterTime","rt":$n[3].IEnumerator},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":1,"n":"PatchMeshColliderUV","is":true,"t":8,"sn":"PatchMeshColliderUV","rt":$n[0].Void},{"a":2,"n":"Rewarded","is":true,"t":8,"pi":[{"n":"onReward","pt":Function,"ps":0}],"sn":"Rewarded","rt":$n[0].Void,"p":[Function]},{"a":1,"n":"SendGameEnded","t":8,"sn":"SendGameEnded","rt":$n[0].Void},{"a":2,"n":"ShowEndCard","t":8,"sn":"ShowEndCard","rt":$n[0].Void},{"a":2,"n":"ShowEndUI","t":8,"sn":"ShowEndUI","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Clicks","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_Clicks","t":8,"rt":$n[0].Int32,"fg":"Clicks","box":function ($v) { return Bridge.box($v, System.Int32);}},"fn":"Clicks"},{"a":2,"n":"Ended","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_Ended","t":8,"rt":$n[0].Boolean,"fg":"Ended","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"Ended"},{"a":2,"n":"Instance","is":true,"t":16,"rt":LunaController,"g":{"a":2,"n":"get_Instance","t":8,"rt":LunaController,"fg":"Instance","is":true},"s":{"a":1,"n":"set_Instance","t":8,"p":[LunaController],"rt":$n[0].Void,"fs":"Instance","is":true},"fn":"Instance"},{"at":[new UnityEngine.LunaPlaygroundAssetAttribute("BGM", 0, null)],"a":2,"n":"BGM","t":4,"rt":$n[1].AudioClip,"sn":"BGM"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"CTA","t":4,"rt":$n[2].List$1(UnityEngine.UI.Button),"sn":"CTA"},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Limit Click?", -1, null, false, null)],"a":2,"n":"LimitClick","t":4,"rt":$n[0].Boolean,"sn":"LimitClick","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Limit Time Play?", -1, null, false, null)],"a":2,"n":"LimitTimePlay","t":4,"rt":$n[0].Boolean,"sn":"LimitTimePlay","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Max Click", -1, null, false, null)],"a":2,"n":"MaxClick","t":4,"rt":$n[0].Int32,"sn":"MaxClick","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Time Play", -1, null, false, null)],"a":2,"n":"TimePlay","t":4,"rt":$n[0].Single,"sn":"TimePlay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Type Morph 1: 0 -> 8", -1, null, false, null)],"a":2,"n":"TypeMorph1","t":4,"rt":$n[0].Int32,"sn":"TypeMorph1","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Type Morph 2: 0 -> 8", -1, null, false, null)],"a":2,"n":"TypeMorph2","t":4,"rt":$n[0].Int32,"sn":"TypeMorph2","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.LunaPlaygroundFieldAttribute("Type Morph 3: 0 -> 8", -1, null, false, null)],"a":2,"n":"TypeMorph3","t":4,"rt":$n[0].Int32,"sn":"TypeMorph3","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"n":"clicks","t":4,"rt":$n[0].Int32,"sn":"clicks","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.TooltipAttribute("End Card: the PLAY NOW button. Shown alone when MaxClick is reached."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"endCard","t":4,"rt":$n[1].GameObject,"sn":"endCard"},{"at":[new UnityEngine.TooltipAttribute("End UI: the end display (background, title). Shown with the End Card when the game ends."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"endUI","t":4,"rt":$n[1].GameObject,"sn":"endUI"},{"a":1,"n":"ended","t":4,"rt":$n[0].Boolean,"sn":"ended","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"gameEndedSent","t":4,"rt":$n[0].Boolean,"sn":"gameEndedSent","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"musicSource","t":4,"rt":$n[1].AudioSource,"sn":"musicSource"},{"at":[new UnityEngine.SerializeFieldAttribute(),new UnityEngine.RangeAttribute(0.0, 1.0)],"a":1,"n":"musicVolume","t":4,"rt":$n[0].Single,"sn":"musicVolume","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"backing":true,"n":"<Instance>k__BackingField","is":true,"t":4,"rt":LunaController,"sn":"Instance"}]}; }, $n);
    /*LunaController end.*/

    /*BoostButton start.*/
    $m("BoostButton", function () { return {"att":1048705,"a":2,"m":[{"a":3,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Activate","t":8,"sn":"Activate","rt":$n[0].Void},{"v":true,"a":3,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"ab":true,"a":3,"n":"Dispatch","t":8,"sn":"Dispatch","rt":$n[0].Void},{"a":1,"n":"OnClick","t":8,"sn":"OnClick","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"activate","t":4,"rt":$n[0].Boolean,"sn":"activate","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"a":1,"n":"activeCount","t":4,"rt":$n[0].Int32,"sn":"activeCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":3,"n":"adIcon","t":4,"rt":$n[1].GameObject,"sn":"adIcon"},{"a":1,"n":"button","t":4,"rt":$n[5].Button,"sn":"button"},{"a":1,"n":"left","t":4,"rt":$n[0].Single,"sn":"left","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":3,"n":"slider","t":4,"rt":$n[5].Slider,"sn":"slider"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":3,"n":"txtObj","t":4,"rt":$n[1].GameObject,"sn":"txtObj"}]}; }, $n);
    /*BoostButton end.*/

    /*BoostJumpButton start.*/
    $m("BoostJumpButton", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"ov":true,"a":3,"n":"Dispatch","t":8,"sn":"Dispatch","rt":$n[0].Void}]}; }, $n);
    /*BoostJumpButton end.*/

    /*BoostSpeedButton start.*/
    $m("BoostSpeedButton", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"ov":true,"a":3,"n":"Dispatch","t":8,"sn":"Dispatch","rt":$n[0].Void}]}; }, $n);
    /*BoostSpeedButton end.*/

    /*ConfettiBurst start.*/
    $m("ConfettiBurst", function () { return {"nested":[ConfettiBurst.Piece],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Apply","t":8,"pi":[{"n":"p","pt":ConfettiBurst.Piece,"ps":0}],"sn":"Apply","rt":$n[0].Void,"p":[ConfettiBurst.Piece]},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"Play","t":8,"sn":"Play","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.TooltipAttribute("Launch angle above the horizontal, towards the centre (degrees)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"angle","t":4,"rt":$n[1].Vector2,"sn":"angle"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"area","t":4,"rt":$n[1].RectTransform,"sn":"area"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"drag","t":4,"rt":$n[0].Single,"sn":"drag","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"fadeTime","t":4,"rt":$n[0].Single,"sn":"fadeTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"flipSpeed","t":4,"rt":$n[1].Vector2,"sn":"flipSpeed"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"gravity","t":4,"rt":$n[0].Single,"sn":"gravity","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lifetime","t":4,"rt":$n[1].Vector2,"sn":"lifetime"},{"a":1,"n":"live","t":4,"rt":$n[2].List$1(ConfettiBurst.Piece),"sn":"live","ro":true},{"at":[new UnityEngine.HeaderAttribute("Colours"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pastel","t":4,"rt":System.Array.type(UnityEngine.Color),"sn":"pastel"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pieces","t":4,"rt":$n[2].List$1(UnityEngine.UI.Image),"sn":"pieces"},{"a":1,"n":"playing","t":4,"rt":$n[0].Boolean,"sn":"playing","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.HeaderAttribute("Motion (canvas units)"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"speed","t":4,"rt":$n[1].Vector2,"sn":"speed"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"spinSpeed","t":4,"rt":$n[1].Vector2,"sn":"spinSpeed"},{"at":[new UnityEngine.TooltipAttribute("Start height on the screen edge (0 = bottom, 1 = top)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"startHeight","t":4,"rt":$n[1].Vector2,"sn":"startHeight"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"vivid","t":4,"rt":System.Array.type(UnityEngine.Color),"sn":"vivid"},{"at":[new UnityEngine.SerializeFieldAttribute(),new UnityEngine.RangeAttribute(0.0, 1.0)],"a":1,"n":"vividChance","t":4,"rt":$n[0].Single,"sn":"vividChance","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*ConfettiBurst end.*/

    /*ConfettiBurst+Piece start.*/
    $m("ConfettiBurst.Piece", function () { return {"td":ConfettiBurst,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"age","t":4,"rt":$n[0].Single,"sn":"age","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"baseScale","t":4,"rt":$n[1].Vector3,"sn":"baseScale"},{"a":2,"n":"color","t":4,"rt":$n[1].Color,"sn":"color"},{"a":2,"n":"flip","t":4,"rt":$n[0].Single,"sn":"flip","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"flipPhase","t":4,"rt":$n[0].Single,"sn":"flipPhase","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"image","t":4,"rt":$n[5].Image,"sn":"image"},{"a":2,"n":"life","t":4,"rt":$n[0].Single,"sn":"life","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"pos","t":4,"rt":$n[1].Vector2,"sn":"pos"},{"a":2,"n":"rect","t":4,"rt":$n[1].RectTransform,"sn":"rect"},{"a":2,"n":"rot","t":4,"rt":$n[0].Single,"sn":"rot","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"spin","t":4,"rt":$n[0].Single,"sn":"spin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"vel","t":4,"rt":$n[1].Vector2,"sn":"vel"}]}; }, $n);
    /*ConfettiBurst+Piece end.*/

    /*GameButton start.*/
    $m("GameButton", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"ov":true,"a":3,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"ov":true,"a":2,"n":"OnPointerClick","t":8,"pi":[{"n":"eventData","pt":$n[6].PointerEventData,"ps":0}],"sn":"OnPointerClick","rt":$n[0].Void,"p":[$n[6].PointerEventData]},{"ov":true,"a":2,"n":"OnPointerDown","t":8,"pi":[{"n":"eventData","pt":$n[6].PointerEventData,"ps":0}],"sn":"OnPointerDown","rt":$n[0].Void,"p":[$n[6].PointerEventData]},{"ov":true,"a":2,"n":"OnPointerUp","t":8,"pi":[{"n":"eventData","pt":$n[6].PointerEventData,"ps":0}],"sn":"OnPointerUp","rt":$n[0].Void,"p":[$n[6].PointerEventData]},{"a":2,"n":"SetBackground","t":8,"pi":[{"n":"sprite","pt":$n[1].Sprite,"ps":0}],"sn":"SetBackground","rt":$n[0].Void,"p":[$n[1].Sprite]},{"a":2,"n":"SetIcon","t":8,"pi":[{"n":"sprite","pt":$n[1].Sprite,"ps":0}],"sn":"SetIcon","rt":$n[0].Void,"p":[$n[1].Sprite]},{"a":2,"n":"SetTitle","t":8,"pi":[{"n":"text","pt":$n[0].String,"ps":0}],"sn":"SetTitle","rt":$n[0].Void,"p":[$n[0].String]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"background","t":4,"rt":$n[5].Image,"sn":"background"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"icon","t":4,"rt":$n[5].Image,"sn":"icon"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pressAudio","t":4,"rt":FMAudio,"sn":"pressAudio"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"scale","t":4,"rt":$n[1].Vector3,"sn":"scale"},{"a":1,"n":"targetScale","t":4,"rt":$n[1].Vector3,"sn":"targetScale"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"title","t":4,"rt":$n[4].TextMeshProUGUI,"sn":"title"}]}; }, $n);
    /*GameButton end.*/

    /*HiddenMonsterPanel start.*/
    $m("HiddenMonsterPanel", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Morph","t":8,"sn":"Morph","rt":$n[0].Void},{"a":2,"n":"Setup","t":8,"pi":[{"n":"so","pt":MonsterSO,"ps":0}],"sn":"Setup","rt":$n[0].Void,"p":[MonsterSO]},{"ov":true,"a":3,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.TooltipAttribute("Seconds before the notification hides by itself (0 = stays until the button is pressed)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"autoHide","t":4,"rt":$n[0].Single,"sn":"autoHide","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Card behind the monster, tinted with the rarity colour."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"card","t":4,"rt":$n[5].Image,"sn":"card"},{"a":1,"n":"fingerShown","t":4,"rt":$n[0].Boolean,"sn":"fingerShown","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"icon","t":4,"rt":$n[5].Image,"sn":"icon"},{"a":1,"n":"monsterSO","t":4,"rt":MonsterSO,"sn":"monsterSO"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"nameText","t":4,"rt":$n[4].TMP_Text,"sn":"nameText"},{"at":[new UnityEngine.TooltipAttribute("Played every time the popup opens (a monster was found)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"openSound","t":4,"rt":FMAudio,"sn":"openSound"},{"at":[new UnityEngine.TooltipAttribute("Rarity label above the card, coloured with the rarity colour."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rarityText","t":4,"rt":$n[4].TMP_Text,"sn":"rarityText"},{"a":1,"n":"shownTime","t":4,"rt":$n[0].Single,"sn":"shownTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Finger pointing at the button, shown on the first notification only."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"tutorFinger","t":4,"rt":$n[1].GameObject,"sn":"tutorFinger"}]}; }, $n);
    /*HiddenMonsterPanel end.*/

    /*HideButton start.*/
    $m("HideButton", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"Hide","t":8,"sn":"Hide","rt":$n[0].Void},{"a":1,"n":"button","t":4,"rt":$n[5].Button,"sn":"button"},{"a":1,"n":"frame","t":4,"rt":PlayableFrame,"sn":"frame"}]}; }, $n);
    /*HideButton end.*/

    /*JumpButton start.*/
    $m("JumpButton", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"OnPointerDown","t":8,"pi":[{"n":"eventData","pt":$n[6].PointerEventData,"ps":0}],"sn":"OnPointerDown","rt":$n[0].Void,"p":[$n[6].PointerEventData]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"character","t":4,"rt":FMCharacter,"sn":"character"}]}; }, $n);
    /*JumpButton end.*/

    /*ListMonsterPanel start.*/
    $m("ListMonsterPanel", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Morph","t":8,"pi":[{"n":"so","pt":MonsterSO,"ps":0}],"sn":"Morph","rt":$n[0].Void,"p":[MonsterSO]},{"ov":true,"a":3,"n":"OnShow","t":8,"sn":"OnShow","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"monsterItemView","t":4,"rt":MonsterItemView,"sn":"monsterItemView"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"root","t":4,"rt":$n[1].Transform,"sn":"root"},{"a":1,"n":"views","t":4,"rt":$n[2].List$1(MonsterItemView),"sn":"views","ro":true}]}; }, $n);
    /*ListMonsterPanel end.*/

    /*MapButton start.*/
    $m("MapButton", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*MapButton end.*/

    /*MapPanel start.*/
    $m("MapPanel", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"ov":true,"a":3,"n":"OnShow","t":8,"sn":"OnShow","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"centerPos","t":4,"rt":$n[1].Vector3,"sn":"centerPos"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"player","t":4,"rt":$n[1].Transform,"sn":"player"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"playerIcon","t":4,"rt":$n[1].RectTransform,"sn":"playerIcon"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"ratio","t":4,"rt":$n[0].Single,"sn":"ratio","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*MapPanel end.*/

    /*MonsterItemView start.*/
    $m("MonsterItemView", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"Morph","t":8,"sn":"Morph","rt":$n[0].Void},{"a":2,"n":"SetModel","t":8,"pi":[{"n":"model","pt":MonsterSO,"ps":0}],"sn":"SetModel","rt":$n[0].Void,"p":[MonsterSO]},{"a":2,"n":"UpdateUI","t":8,"sn":"UpdateUI","rt":$n[0].Void},{"a":2,"n":"Model","t":16,"rt":MonsterSO,"g":{"a":2,"n":"get_Model","t":8,"rt":MonsterSO,"fg":"Model"},"s":{"a":1,"n":"set_Model","t":8,"p":[MonsterSO],"rt":$n[0].Void,"fs":"Model"},"fn":"Model"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"button","t":4,"rt":GameButton,"sn":"button"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"displayName","t":4,"rt":$n[4].TMP_Text,"sn":"displayName"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"icon","t":4,"rt":$n[5].Image,"sn":"icon"},{"a":2,"n":"onMorph","t":4,"rt":Function,"sn":"onMorph"},{"a":1,"backing":true,"n":"<Model>k__BackingField","t":4,"rt":MonsterSO,"sn":"Model"}]}; }, $n);
    /*MonsterItemView end.*/

    /*MonsterListButton start.*/
    $m("MonsterListButton", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*MonsterListButton end.*/

    /*MonsterProgressBar start.*/
    $m("MonsterProgressBar", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"Init","t":8,"sn":"Init","rt":$n[0].Void},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":1,"n":"OnMonsterFound","t":8,"pi":[{"n":"so","pt":MonsterSO,"ps":0}],"sn":"OnMonsterFound","rt":$n[0].Void,"p":[MonsterSO]},{"a":1,"n":"Refresh","t":8,"sn":"Refresh","rt":$n[0].Void},{"a":1,"n":"Start","t":8,"sn":"Start","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"Found","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_Found","t":8,"rt":$n[0].Int32,"fg":"Found","box":function ($v) { return Bridge.box($v, System.Int32);}},"fn":"Found"},{"a":2,"n":"Total","t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_Total","t":8,"rt":$n[0].Int32,"fg":"Total","box":function ($v) { return Bridge.box($v, System.Int32);}},"fn":"Total"},{"a":1,"n":"bump","t":4,"rt":$n[0].Single,"sn":"bump","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"countSceneMonsters","t":4,"rt":$n[0].Boolean,"sn":"countSceneMonsters","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"countText","t":4,"rt":$n[4].TMP_Text,"sn":"countText"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"fill","t":4,"rt":$n[5].Image,"sn":"fill"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"fillSpeed","t":4,"rt":$n[0].Single,"sn":"fillSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"found","t":4,"rt":$n[0].Int32,"sn":"found","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"icon","t":4,"rt":$n[1].Transform,"sn":"icon"},{"a":1,"n":"shown","t":4,"rt":$n[0].Single,"sn":"shown","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"startFound","t":4,"rt":$n[0].Int32,"sn":"startFound","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"total","t":4,"rt":$n[0].Int32,"sn":"total","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*MonsterProgressBar end.*/

    /*MorphUnlockedPanel start.*/
    $m("MorphUnlockedPanel", function () { return {"nested":[MorphUnlockedPanel.Card],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Fill","t":8,"pi":[{"n":"index","pt":$n[0].Int32,"ps":0},{"n":"so","pt":MonsterSO,"ps":1}],"sn":"Fill","rt":$n[0].Void,"p":[$n[0].Int32,MonsterSO]},{"a":2,"n":"Setup","t":8,"pi":[{"n":"morphs","pt":System.Array.type(MonsterSO),"ps":0}],"sn":"Setup","rt":$n[0].Void,"p":[System.Array.type(MonsterSO)]},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cards","t":4,"rt":System.Array.type(MorphUnlockedPanel.Card),"sn":"cards"}]}; }, $n);
    /*MorphUnlockedPanel end.*/

    /*MorphUnlockedPanel+Card start.*/
    $m("MorphUnlockedPanel.Card", function () { return {"td":MorphUnlockedPanel,"att":1056770,"a":2,"at":[new System.SerializableAttribute()],"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"background","t":4,"rt":$n[5].Image,"sn":"background"},{"a":2,"n":"icon","t":4,"rt":$n[5].Image,"sn":"icon"},{"a":2,"n":"nameText","t":4,"rt":$n[4].TMP_Text,"sn":"nameText"},{"a":2,"n":"rarityText","t":4,"rt":$n[4].TMP_Text,"sn":"rarityText"}]}; }, $n);
    /*MorphUnlockedPanel+Card end.*/

    /*OpenFrameButton start.*/
    $m("OpenFrameButton", function () { return {"att":1048705,"a":2,"m":[{"a":3,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"v":true,"a":3,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"v":true,"a":3,"n":"OnClick","t":8,"sn":"OnClick","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":3,"n":"frame","t":4,"rt":PlayableFrame,"sn":"frame"}]}; }, $n);
    /*OpenFrameButton end.*/

    /*PlayableFrame start.*/
    $m("PlayableFrame", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"v":true,"a":3,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"Hide","t":8,"sn":"Hide","rt":$n[0].Void},{"v":true,"a":3,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"v":true,"a":3,"n":"OnHide","t":8,"sn":"OnHide","rt":$n[0].Void},{"v":true,"a":3,"n":"OnShow","t":8,"sn":"OnShow","rt":$n[0].Void},{"a":2,"n":"Show","t":8,"sn":"Show","rt":$n[0].Void},{"v":true,"a":3,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":2,"n":"IsOpen","t":16,"rt":$n[0].Boolean,"g":{"a":2,"n":"get_IsOpen","t":8,"rt":$n[0].Boolean,"fg":"IsOpen","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},"fn":"IsOpen"},{"a":2,"n":"OpenCount","is":true,"t":16,"rt":$n[0].Int32,"g":{"a":2,"n":"get_OpenCount","t":8,"rt":$n[0].Int32,"fg":"OpenCount","is":true,"box":function ($v) { return Bridge.box($v, System.Int32);}},"s":{"a":1,"n":"set_OpenCount","t":8,"p":[$n[0].Int32],"rt":$n[0].Void,"fs":"OpenCount","is":true},"fn":"OpenCount"},{"a":1,"n":"counted","t":4,"rt":$n[0].Boolean,"sn":"counted","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"popDuration","t":4,"rt":$n[0].Single,"sn":"popDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"popRoot","t":4,"rt":$n[1].Transform,"sn":"popRoot"},{"a":1,"n":"popTime","t":4,"rt":$n[0].Single,"sn":"popTime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"backing":true,"n":"<OpenCount>k__BackingField","is":true,"t":4,"rt":$n[0].Int32,"sn":"OpenCount","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*PlayableFrame end.*/

    /*PlayableJoystick start.*/
    $m("PlayableJoystick", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":2,"n":"OnDrag","t":8,"pi":[{"n":"e","pt":$n[6].PointerEventData,"ps":0}],"sn":"OnDrag","rt":$n[0].Void,"p":[$n[6].PointerEventData]},{"a":2,"n":"OnPointerDown","t":8,"pi":[{"n":"e","pt":$n[6].PointerEventData,"ps":0}],"sn":"OnPointerDown","rt":$n[0].Void,"p":[$n[6].PointerEventData]},{"a":2,"n":"OnPointerUp","t":8,"pi":[{"n":"e","pt":$n[6].PointerEventData,"ps":0}],"sn":"OnPointerUp","rt":$n[0].Void,"p":[$n[6].PointerEventData]},{"a":2,"n":"ResetInput","t":8,"sn":"ResetInput","rt":$n[0].Void},{"a":2,"n":"Value","t":16,"rt":$n[1].Vector2,"g":{"a":2,"n":"get_Value","t":8,"rt":$n[1].Vector2,"fg":"Value"},"s":{"a":1,"n":"set_Value","t":8,"p":[$n[1].Vector2],"rt":$n[0].Void,"fs":"Value"},"fn":"Value"},{"a":1,"n":"area","t":4,"rt":$n[1].RectTransform,"sn":"area"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":3,"n":"background","t":4,"rt":$n[1].RectTransform,"sn":"background"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"deadZone","t":4,"rt":$n[0].Single,"sn":"deadZone","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Off: fixed joystick (ring stays in place). On: the ring jumps to the touch point while held."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"floating","t":4,"rt":$n[0].Boolean,"sn":"floating","box":function ($v) { return Bridge.box($v, System.Boolean, System.Boolean.toString);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"handleRange","t":4,"rt":$n[0].Single,"sn":"handleRange","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"initialBackgroundPosition","t":4,"rt":$n[1].Vector2,"sn":"initialBackgroundPosition"},{"at":[new UnityEngine.SerializeFieldAttribute(),new UnityEngine.Serialization.FormerlySerializedAsAttribute("handle")],"a":3,"n":"knob","t":4,"rt":$n[1].RectTransform,"sn":"knob"},{"a":1,"n":"pointerId","t":4,"rt":$n[0].Int32,"sn":"pointerId","box":function ($v) { return Bridge.box($v, System.Int32);}},{"a":1,"backing":true,"n":"<Value>k__BackingField","t":4,"rt":$n[1].Vector2,"sn":"Value"}]}; }, $n);
    /*PlayableJoystick end.*/

    /*PopupSuggestPanel start.*/
    $m("PopupSuggestPanel", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"BoostJump","t":8,"sn":"BoostJump","rt":$n[0].Void},{"a":2,"n":"BoostRadar","t":8,"sn":"BoostRadar","rt":$n[0].Void},{"a":2,"n":"BoostSpeed","t":8,"sn":"BoostSpeed","rt":$n[0].Void},{"a":2,"n":"HideButton","t":8,"sn":"HideButton","rt":$n[0].Void},{"ov":true,"a":3,"n":"OnHide","t":8,"sn":"OnHide","rt":$n[0].Void},{"ov":true,"a":3,"n":"OnShow","t":8,"sn":"OnShow","rt":$n[0].Void},{"ov":true,"a":3,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"buttons","t":4,"rt":$n[2].List$1(UnityEngine.Transform),"sn":"buttons"},{"a":1,"n":"clock","t":4,"rt":$n[0].Single,"sn":"clock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*PopupSuggestPanel end.*/

    /*RadarButton start.*/
    $m("RadarButton", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":1,"n":"OnClick","t":8,"sn":"OnClick","rt":$n[0].Void},{"a":1,"n":"Radar","t":8,"sn":"Radar","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"activeCount","t":4,"rt":$n[0].Int32,"sn":"activeCount","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"adIcon","t":4,"rt":$n[1].GameObject,"sn":"adIcon"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"allCollectedDialog","t":4,"rt":PlayableFrame,"sn":"allCollectedDialog"},{"a":1,"n":"button","t":4,"rt":$n[5].Button,"sn":"button"},{"at":[new UnityEngine.TooltipAttribute("Tap hint shown after hintDelay seconds if the radar was never used (Spine hand in the source)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hint","t":4,"rt":$n[1].GameObject,"sn":"hint"},{"a":1,"n":"hintClock","t":4,"rt":$n[0].Single,"sn":"hintClock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"hintDelay","t":4,"rt":$n[0].Single,"sn":"hintDelay","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*RadarButton end.*/

    /*ResetMorphButton start.*/
    $m("ResetMorphButton", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void}]}; }, $n);
    /*ResetMorphButton end.*/

    /*ScreenDeltaInputSystem start.*/
    $m("ScreenDeltaInputSystem", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"ConsumeDelta","t":8,"sn":"ConsumeDelta","rt":$n[1].Vector2},{"a":1,"n":"OnDisable","t":8,"sn":"OnDisable","rt":$n[0].Void},{"a":2,"n":"OnDrag","t":8,"pi":[{"n":"e","pt":$n[6].PointerEventData,"ps":0}],"sn":"OnDrag","rt":$n[0].Void,"p":[$n[6].PointerEventData]},{"a":2,"n":"OnPointerDown","t":8,"pi":[{"n":"e","pt":$n[6].PointerEventData,"ps":0}],"sn":"OnPointerDown","rt":$n[0].Void,"p":[$n[6].PointerEventData]},{"a":2,"n":"OnPointerUp","t":8,"pi":[{"n":"e","pt":$n[6].PointerEventData,"ps":0}],"sn":"OnPointerUp","rt":$n[0].Void,"p":[$n[6].PointerEventData]},{"a":1,"n":"delta","t":4,"rt":$n[1].Vector2,"sn":"delta"},{"a":1,"n":"pointerId","t":4,"rt":$n[0].Int32,"sn":"pointerId","box":function ($v) { return Bridge.box($v, System.Int32);}}]}; }, $n);
    /*ScreenDeltaInputSystem end.*/

    /*ScreenTransition start.*/
    $m("ScreenTransition", function () { return {"nested":[ScreenTransition.Layer],"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Animate","t":8,"pi":[{"n":"phase","pt":$n[0].Single,"ps":0},{"n":"dt","pt":$n[0].Single,"ps":1}],"sn":"Animate","rt":$n[0].Void,"p":[$n[0].Single,$n[0].Single]},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"Cover","t":8,"sn":"Cover","rt":$n[3].IEnumerator},{"a":1,"n":"FindCameraRig","t":8,"sn":"FindCameraRig","rt":FM3rdInput},{"a":1,"n":"Flash","t":8,"pi":[{"n":"k","pt":$n[0].Single,"ps":0}],"sn":"Flash","rt":$n[0].Void,"p":[$n[0].Single]},{"a":1,"n":"HideAll","t":8,"sn":"HideAll","rt":$n[0].Void},{"a":1,"n":"OnDestroy","t":8,"sn":"OnDestroy","rt":$n[0].Void},{"a":1,"n":"Register","t":8,"pi":[{"n":"image","pt":$n[5].Image,"ps":0}],"sn":"Register","rt":$n[0].Void,"p":[$n[5].Image]},{"a":2,"n":"Reveal","t":8,"sn":"Reveal","rt":$n[3].IEnumerator},{"a":1,"n":"SetAlpha","t":8,"pi":[{"n":"image","pt":$n[5].Image,"ps":0},{"n":"k","pt":$n[0].Single,"ps":1}],"sn":"SetAlpha","rt":$n[0].Void,"p":[$n[5].Image,$n[0].Single]},{"a":1,"n":"SetScale","t":8,"pi":[{"n":"image","pt":$n[5].Image,"ps":0},{"n":"s","pt":$n[0].Single,"ps":1}],"sn":"SetScale","rt":$n[0].Void,"p":[$n[5].Image,$n[0].Single]},{"a":2,"n":"Instance","is":true,"t":16,"rt":ScreenTransition,"g":{"a":2,"n":"get_Instance","t":8,"rt":ScreenTransition,"fg":"Instance","is":true},"s":{"a":1,"n":"set_Instance","t":8,"p":[ScreenTransition],"rt":$n[0].Void,"fs":"Instance","is":true},"fn":"Instance"},{"a":1,"n":"baseFov","t":4,"rt":$n[0].Single,"sn":"baseFov","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Camera spin around the view axis over the whole transition (a multiple of 360 so it ends upright)."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"cameraRig","t":4,"rt":FM3rdInput,"sn":"cameraRig"},{"a":1,"n":"clock","t":4,"rt":$n[0].Single,"sn":"clock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Timing"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"coverDuration","t":4,"rt":$n[0].Single,"sn":"coverDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"elapsed","t":4,"rt":$n[0].Single,"sn":"elapsed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"flash","t":4,"rt":$n[5].Image,"sn":"flash"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"glow","t":4,"rt":$n[5].Image,"sn":"glow"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"holdDuration","t":4,"rt":$n[0].Single,"sn":"holdDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"layers","t":4,"rt":$n[2].Dictionary$2(UnityEngine.UI.Image,ScreenTransition.Layer),"sn":"layers","ro":true},{"at":[new UnityEngine.HeaderAttribute("Layers (placed in the scene)"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"overlay","t":4,"rt":$n[5].Image,"sn":"overlay"},{"a":1,"n":"overlayBaseColor","t":4,"rt":$n[1].Color,"sn":"overlayBaseColor"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"overlayPulseColor","t":4,"rt":$n[1].Color,"sn":"overlayPulseColor"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"revealDuration","t":4,"rt":$n[0].Single,"sn":"revealDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rollDegrees","t":4,"rt":$n[0].Single,"sn":"rollDegrees","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"sparkleAngle","t":4,"rt":$n[0].Array.type(System.Single),"sn":"sparkleAngle"},{"a":1,"n":"sparkleDist","t":4,"rt":$n[0].Array.type(System.Single),"sn":"sparkleDist"},{"at":[new UnityEngine.TooltipAttribute("Ring the sparkles gather on while the screen is covered."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sparkleInnerRadius","t":4,"rt":$n[0].Single,"sn":"sparkleInnerRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"sparklePhase","t":4,"rt":$n[0].Array.type(System.Single),"sn":"sparklePhase"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sparkleRadius","t":4,"rt":$n[0].Single,"sn":"sparkleRadius","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"sparkleSpeed","t":4,"rt":$n[0].Array.type(System.Single),"sn":"sparkleSpeed"},{"at":[new UnityEngine.TooltipAttribute("Sparkle spin (deg/s) at the outer radius; it speeds up as they get closer to the centre, like a whirlpool."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sparkleSpin","t":4,"rt":$n[0].Single,"sn":"sparkleSpin","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"sparkles","t":4,"rt":$n[2].List$1(UnityEngine.UI.Image),"sn":"sparkles"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"swirl","t":4,"rt":$n[5].Image,"sn":"swirl"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"swirlInner","t":4,"rt":$n[5].Image,"sn":"swirlInner"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"swirlMaxScale","t":4,"rt":$n[0].Single,"sn":"swirlMaxScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Look"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"swirlSpeed","t":4,"rt":$n[0].Single,"sn":"swirlSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.TooltipAttribute("Container of the vortex arms; spins faster and faster while covering."),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"vortex","t":4,"rt":$n[1].RectTransform,"sn":"vortex"},{"a":1,"n":"vortexAngle","t":4,"rt":$n[0].Single,"sn":"vortexAngle","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"vortexArms","t":4,"rt":$n[2].List$1(UnityEngine.UI.Image),"sn":"vortexArms"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"vortexSpeed","t":4,"rt":$n[0].Single,"sn":"vortexSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.HeaderAttribute("Camera warp"),new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"warpCamera","t":4,"rt":$n[1].Camera,"sn":"warpCamera"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"warpFov","t":4,"rt":$n[0].Single,"sn":"warpFov","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"backing":true,"n":"<Instance>k__BackingField","is":true,"t":4,"rt":ScreenTransition,"sn":"Instance"}]}; }, $n);
    /*ScreenTransition end.*/

    /*ScreenTransition+Layer start.*/
    $m("ScreenTransition.Layer", function () { return {"td":ScreenTransition,"att":1048579,"a":1,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":2,"n":"alpha","t":4,"rt":$n[0].Single,"sn":"alpha","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":2,"n":"image","t":4,"rt":$n[5].Image,"sn":"image"},{"a":2,"n":"scale","t":4,"rt":$n[1].Vector3,"sn":"scale"}]}; }, $n);
    /*ScreenTransition+Layer end.*/

    /*StoryTextView start.*/
    $m("StoryTextView", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"Awake","t":8,"sn":"Awake","rt":$n[0].Void},{"a":2,"n":"Hide","t":8,"sn":"Hide","rt":$n[0].Void},{"a":1,"n":"SetAlpha","t":8,"pi":[{"n":"k","pt":$n[0].Single,"ps":0}],"sn":"SetAlpha","rt":$n[0].Void,"p":[$n[0].Single]},{"a":2,"n":"Show","t":8,"pi":[{"n":"text","pt":$n[0].String,"ps":0}],"sn":"Show","rt":$n[0].Void,"p":[$n[0].String]},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"baseAlpha","t":4,"rt":$n[0].Single,"sn":"baseAlpha","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"baseScale","t":4,"rt":$n[1].Vector3,"sn":"baseScale"},{"a":1,"n":"clock","t":4,"rt":$n[0].Single,"sn":"clock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"fadeClock","t":4,"rt":$n[0].Single,"sn":"fadeClock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"fadeDuration","t":4,"rt":$n[0].Single,"sn":"fadeDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"label","t":4,"rt":$n[4].TMP_Text,"sn":"label"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"popDuration","t":4,"rt":$n[0].Single,"sn":"popDuration","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pulseAmount","t":4,"rt":$n[0].Single,"sn":"pulseAmount","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"pulseSpeed","t":4,"rt":$n[0].Single,"sn":"pulseSpeed","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*StoryTextView end.*/

    /*UIRays start.*/
    $m("UIRays", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"},{"a":1,"n":"EnsureAges","t":8,"sn":"EnsureAges","rt":$n[0].Void},{"a":1,"n":"OnEnable","t":8,"sn":"OnEnable","rt":$n[0].Void},{"a":1,"n":"SetAlpha","is":true,"t":8,"pi":[{"n":"ray","pt":$n[5].Graphic,"ps":0},{"n":"a","pt":$n[0].Single,"ps":1}],"sn":"SetAlpha","rt":$n[0].Void,"p":[$n[5].Graphic,$n[0].Single]},{"a":1,"n":"Spawn","t":8,"sn":"Spawn","rt":$n[0].Void},{"a":1,"n":"Update","t":8,"sn":"Update","rt":$n[0].Void},{"a":1,"n":"age","t":4,"rt":$n[0].Array.type(System.Single),"sn":"age"},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"lifetime","t":4,"rt":$n[0].Single,"sn":"lifetime","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute(),new UnityEngine.RangeAttribute(0.0, 1.0)],"a":1,"n":"maxAlpha","t":4,"rt":$n[0].Single,"sn":"maxAlpha","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"a":1,"n":"next","t":4,"rt":$n[0].Int32,"sn":"next","box":function ($v) { return Bridge.box($v, System.Int32);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rate","t":4,"rt":$n[0].Single,"sn":"rate","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute()],"a":1,"n":"rays","t":4,"rt":System.Array.type(UnityEngine.UI.Graphic),"sn":"rays"},{"a":1,"n":"spawnClock","t":4,"rt":$n[0].Single,"sn":"spawnClock","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}},{"at":[new UnityEngine.SerializeFieldAttribute(),new UnityEngine.RangeAttribute(0.0, 1.0)],"a":1,"n":"startScale","t":4,"rt":$n[0].Single,"sn":"startScale","box":function ($v) { return Bridge.box($v, System.Single, System.Single.format, System.Single.getHashCode);}}]}; }, $n);
    /*UIRays end.*/

    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty start.*/
    $m("IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty", function () { return {"att":1048577,"a":2,"m":[{"a":2,"isSynthetic":true,"n":".ctor","t":1,"sn":"ctor"}]}; }, $n);
    /*IAmAnEmptyScriptJustToMakeCodelessProjectsCompileProperty end.*/

    }});
