using UnityEngine;

public class CharacterMotor : MonoBehaviour
{
    [Header("References")]
    [SerializeField] private CharacterInput characterInput;
    [SerializeField] private Transform cameraYawTransform;
    [SerializeField] private Transform _arrow;

    [Header("Movement")]
    [SerializeField] private float moveSpeed = 5f;
    [SerializeField] private float jumpHeight = 1.5f;

    [Header("Gravity")]
    [SerializeField] private GroundChecker groundChecker;
    [SerializeField] private float gravity = -20f;
    [SerializeField, Min(1f)] private float fallGravityMultiplier = 1f;
    [SerializeField, Min(1f)] private float maxFallSpeed = 60f;

    [Header("Stairs")]
    [SerializeField] private bool enableStepClimb = true;
    [SerializeField] private LayerMask stepLayers = ~0;
    [SerializeField, Min(0.01f)] private float maxStepHeight = 0.45f;
    [SerializeField, Min(0.01f)] private float stepCheckDistance = 0.35f;
    [SerializeField, Min(0.01f)] private float stepUpSpeed = 4f;
    [SerializeField, Min(0.01f)] private float stepUpAcceleration = 80f;
    [SerializeField, Range(0f, 1f)] private float minimumStepFacing = 0.25f;

    public float VerticalVelocity => verticalVelocity;
    public Rigidbody Body => controller;

    public float MaxMoveSpeed => moveSpeed;
    public float Speed => (MoveDirection * moveSpeed).magnitude;

    public bool IsGrounded => climbing || groundChecker.IsGrounded || IsOnStepSurface();

    [Header("Map Bounds")]
    [Tooltip("Stop the character at edges where there is no ground below (keeps it on the map).")]
    [SerializeField] private bool preventFallOff = true;
    [SerializeField, Min(0f)] private float edgeProbeDistance = 0.6f;
    [Tooltip("Drops deeper than this (or with no ground at all) count as off the map.")]
    [SerializeField, Min(1f)] private float maxDropDistance = 20f;
    [Tooltip("Drops shallower than this are always fine (stairs, curbs, slopes).")]
    [SerializeField, Min(0f)] private float freeDropHeight = 1.5f;
    [Tooltip("Landing surface flatter than this (normal.y) is walkable; steeper ground after a drop is the island skirt.")]
    [SerializeField, Range(0f, 1f)] private float minLandingNormalY = 0.9f;
    [Tooltip("Safety net: falling this far below the last safe spot teleports back to it.")]
    [SerializeField, Min(1f)] private float voidRespawnDepth = 30f;

    private Vector3 lastSafePosition;
    private bool hasSafePosition;

    
[Header("Ladder")]
    [SerializeField] private float climbSpeed = 7f;
    [SerializeField] private float ladderSnapStrength = 10f;

    private Ladder ladder;
    private bool climbing;
    private float fallStartY;

    public bool IsClimbing => climbing;
    private float lastClimbDirection = 1f;

    // Facing while on the ladder: toward it when climbing up, downhill (away from it) when climbing down, like walking down a slope.
    public Vector3 ClimbFacing => ladder == null ? transform.forward : (lastClimbDirection < 0f ? -ladder.IntoDirection : ladder.IntoDirection);
    /// <summary>Height fallen since the character was last supported (ground, platform or ladder).</summary>
    public float FallDistance => Mathf.Max(0f, fallStartY - (controller != null ? controller.position.y : transform.position.y));

    private float verticalVelocity;
    [SerializeField] private Rigidbody controller;
    private CapsuleCollider capsuleCollider;

    public Vector3 MoveDirection { get; private set; }
    public bool IsMoving => MoveDirection.sqrMagnitude > 0.01f;

    [SerializeField] private bool autoRun;
    private bool jumpRequested;

    private void Awake()
    {
        capsuleCollider = controller.GetComponent<CapsuleCollider>();
        controller.useGravity = false;
        // Smooth the rendered pose between physics ticks.
        controller.interpolation = RigidbodyInterpolation.Interpolate;
    }

    public void AutoRun(bool isAuto, [Bridge.Ref] Vector3 direction)
    {
        autoRun = isAuto;
        MoveDirection = Vector3.ClampMagnitude(direction, 1f);
    }

    public void Teleport([Bridge.Ref] Vector3 position, [Bridge.Ref] Quaternion rotation)
    {
        verticalVelocity = 0f;
        MoveDirection = Vector3.zero;

        controller.linearVelocity = Vector3.zero;
        controller.angularVelocity = Vector3.zero;
        controller.position = position;
        controller.rotation = rotation;
        fallStartY = position.y;
        wasSupported = true;
        climbing = false;

        transform.SetPositionAndRotation(position, rotation);
    }
    private void Update()
    {
        if (characterInput.Jump)
            jumpRequested = true;
        ApplyMotor();
        UpdateArrow();
    }

    private void UpdateArrow()
    {
        if (GameController.Ins == null) return;

        Gift targetGift = GameController.Ins.FirstGift;
        if (targetGift == null) return;

        RotateTowardsLocalY(_arrow, targetGift.transform.position);
        RotateTowardsLocalY(targetGift.Arrow, transform.position);
    }

    private void RotateTowardsLocalY(Transform target, Vector3 worldPosition)
    {
        if (target == null) return;

        Vector3 targetLocalPos = target.parent != null
            ? target.parent.InverseTransformPoint(worldPosition)
            : worldPosition;

        Vector3 direction = targetLocalPos - target.localPosition;
        direction.y = 0f;
        if (direction.sqrMagnitude < 0.0001f) return;

        float yAngle = Mathf.Atan2(direction.x, direction.z) * Mathf.Rad2Deg;

        Vector3 currentEuler = target.localEulerAngles;
        target.localRotation = Quaternion.Euler(currentEuler.x, yAngle, currentEuler.z);
    }
    private void FixedUpdate()
    {
        if (ladder != null && UpdateLadder())
        {
            TrackFall(true);
            return;
        }

        ApplyGravity();
        ApplyJump();
        Move();
        bool supportedNow = groundChecker.IsGrounded || IsOnStepSurface();
        TrackFall(supportedNow);
        TrackSafePosition(supportedNow);
    }

    private bool wasSupported = true;

    private void TrackFall(bool supported)
    {
        float y = controller.position.y;
        if (supported && !wasSupported && GameController.Ins != null)
            GameController.Ins.ReportLanding(fallStartY - y);
        wasSupported = supported;
        if (supported || y > fallStartY) fallStartY = y;
    }

    /// <summary>Call while a moving platform carries the character so the ride never counts as a fall.</summary>
    public void ResetFall()
    {
        fallStartY = controller.position.y;
        wasSupported = true;
    }

    public void SetLadder(Ladder value)
    {
        ladder = value;
        if (value == null) climbing = false;
    }

    public void ClearLadder(Ladder value)
    {
        if (ladder != value) return;
        ladder = null;
        climbing = false;
    }

    // Returns true while the ladder owns the movement this physics step.
    private bool UpdateLadder()
    {
        if (autoRun) return false;
        Vector3 into = ladder.IntoDirection;
        float input = Vector3.Dot(MoveDirection, into);
        float t = ladder.GetT(controller.position);
        bool supported = groundChecker.IsGrounded || IsOnStepSurface();

        if (!climbing)
        {
            bool startUp = t < 0.3f && supported && input > 0.3f;
            bool startDown = t > 0.7f && supported && input < -0.3f && controller.position.y >= ladder.Top.y - 1f;
            // Walking off the top next to the ladder (or falling past it) grabs the ladder instead of falling.
            Vector3 offLine = controller.position - ladder.PointAt(t);
            offLine.y = 0f;
            bool grab = !supported && verticalVelocity < 0f && t > 0.15f && t < 1.2f && offLine.magnitude < 2f;
            if (!startUp && !startDown && !grab) return false;
            lastClimbDirection = startUp ? 1f : -1f;
            climbing = true;
        }

        jumpRequested = false;
        verticalVelocity = 0f;
        float climb = input > 0.2f ? 1f : (input < -0.2f ? -1f : 0f);
        if (climb != 0f) lastClimbDirection = climb;

        if (climb > 0f && t >= 1f)
        {
            // Reached the top: step off onto the platform the ladder leans on.
            climbing = false;
            controller.linearVelocity = into * moveSpeed * 0.6f + Vector3.up * 3f;
            return true;
        }

        if (climb < 0f && t <= 0.02f)
        {
            climbing = false;
            return false;
        }

        Vector3 target = ladder.PointAt(t);
        Vector3 snap = target - controller.position;
        snap.y = 0f;
        controller.linearVelocity = ladder.Up * (climb * climbSpeed) + snap * ladderSnapStrength;
        return true;
    }

    private void OnCollisionEnter(Collision collision)
    {
        if (GameController.Ins != null) GameController.Ins.CheckLanding(collision);
    }

    private void OnCollisionStay(Collision collision)
    {
        if (GameController.Ins != null) GameController.Ins.CheckLanding(collision);
    }
    private void ApplyGravity()
    {
        if (IsGrounded && verticalVelocity < 0f)
        {
            verticalVelocity = -2f;
        }

        float g = verticalVelocity < 0f ? gravity * fallGravityMultiplier : gravity;
        verticalVelocity += g * Time.fixedDeltaTime;
        if (verticalVelocity < -maxFallSpeed) verticalVelocity = -maxFallSpeed;
    }
    private void Move()
    {
        Vector3 motion = MoveDirection * moveSpeed;

        if (CanStepUp(motion, out float stepHeight))
        {
            float requiredSpeed = stepHeight / Time.fixedDeltaTime;
            float targetStepSpeed = Mathf.Min(requiredSpeed, stepUpSpeed);
            verticalVelocity = Mathf.MoveTowards(
                verticalVelocity,
                targetStepSpeed,
                stepUpAcceleration * Time.fixedDeltaTime);
        }

        if (preventFallOff && !autoRun)
            motion = GuardEdge(motion);

        motion.y = verticalVelocity;

        controller.linearVelocity = motion;
    }

    // Cancel the horizontal part of the motion that would carry the character over the void,
    // keeping the part that slides along the edge.
    // Cancel the horizontal part of the motion that would carry the character over the map edge,
    // keeping the part that slides along the edge.
    private Vector3 GuardEdge(Vector3 motion)
    {
        Vector3 horizontal = new Vector3(motion.x, 0f, motion.z);
        if (horizontal.sqrMagnitude < 0.0001f || capsuleCollider == null)
            return motion;

        Vector3 position = controller.position;
        float footY = position.y;
        // Already off the map (e.g. spawned badly): never trap the character there.
        if (!IsSafeGround(position, footY))
            return motion;

        float look = GetCapsuleRadius() + edgeProbeDistance;
        if (IsSafeGround(position + horizontal.normalized * look, footY))
            return motion;

        bool keepX = Mathf.Abs(motion.x) > 0.01f &&
                     IsSafeGround(position + new Vector3(Mathf.Sign(motion.x) * look, 0f, 0f), footY);
        bool keepZ = Mathf.Abs(motion.z) > 0.01f &&
                     IsSafeGround(position + new Vector3(0f, 0f, Mathf.Sign(motion.z) * look), footY);

        if (!keepX) motion.x = 0f;
        if (!keepZ) motion.z = 0f;
        return motion;
    }

    private bool IsSafeGround([Bridge.Ref] Vector3 point, float footY)
    {
        int mask = groundChecker.GroundLayer.value | stepLayers.value;
        Vector3 origin = new Vector3(point.x, footY + 2f, point.z);
        if (!Physics.Raycast(origin, Vector3.down, out RaycastHit groundHit,
                maxDropDistance + 2f, mask, QueryTriggerInteraction.Ignore))
            return false;

        float drop = footY - groundHit.point.y;
        return drop <= freeDropHeight || groundHit.normal.y >= minLandingNormalY;
    }

    private void TrackSafePosition(bool supported)
    {
        if (!preventFallOff || climbing) return;

        Vector3 position = controller.position;
        if (supported)
        {
            lastSafePosition = position;
            hasSafePosition = true;
            return;
        }

        if (hasSafePosition && position.y < lastSafePosition.y - voidRespawnDepth)
            Teleport(lastSafePosition + Vector3.up * 0.5f, controller.rotation);
    }


    private bool CanStepUp([Bridge.Ref] Vector3 motion, out float stepHeight)
    {
        stepHeight = 0f;

        if (!enableStepClimb || capsuleCollider == null || motion.sqrMagnitude < 0.01f)
            return false;

        // Rising from a jump: never let step-climb pull the jump velocity down.
        if (verticalVelocity > stepUpSpeed)
            return false;

        Vector3 direction = new Vector3(motion.x, 0f, motion.z).normalized;
        Bounds bounds = capsuleCollider.bounds;

        if (!IsSupportedForStep(bounds))
            return false;

        float skin = 0.05f;
        Vector3 lowerOrigin = new Vector3(bounds.center.x, bounds.min.y + skin, bounds.center.z);
        float distance = GetCapsuleRadius() + stepCheckDistance;

        if (!Physics.Raycast(lowerOrigin, direction, out RaycastHit lowerHit, distance,
                stepLayers, QueryTriggerInteraction.Ignore))
            return false;

        if (Vector3.Dot(-lowerHit.normal, direction) < minimumStepFacing)
            return false;

        Vector3 upperOrigin = lowerOrigin + Vector3.up * maxStepHeight;
        if (Physics.Raycast(upperOrigin, direction, out RaycastHit upperHit, distance, stepLayers, QueryTriggerInteraction.Ignore))
            return false;

        Vector3 landingOrigin = upperOrigin + direction * distance;
        float landingCheckDistance = maxStepHeight + skin * 2f;
        if (!Physics.Raycast(landingOrigin, Vector3.down, out RaycastHit landingHit,
                landingCheckDistance, stepLayers, QueryTriggerInteraction.Ignore))
            return false;

        stepHeight = landingHit.point.y - bounds.min.y;
        return stepHeight > skin && stepHeight <= maxStepHeight + skin;
    }

    private bool IsSupportedForStep([Bridge.Ref] Bounds bounds)
    {
        if (IsGrounded)
            return true;

        return false;
    }

    private bool IsOnStepSurface()
    {
        if (!enableStepClimb || capsuleCollider == null)
            return false;

        float skin = 0.05f;
        Bounds bounds = capsuleCollider.bounds;
        Vector3 origin = new Vector3(
            bounds.center.x,
            bounds.min.y + maxStepHeight,
            bounds.center.z);

        // Use the RaycastHit overload: the any-hit overload (no out param) reports false hits
        // against some mesh colliders, which made the character count as grounded mid-air.
        if (!Physics.Raycast(origin, Vector3.down, out RaycastHit hit,
                maxStepHeight + skin, stepLayers, QueryTriggerInteraction.Ignore))
            return false;

        // Only a walkable top surface counts, and only when not rising from a jump.
        return hit.normal.y > 0.5f && verticalVelocity <= stepUpSpeed;
    }

    private float GetCapsuleRadius()
    {
        Vector3 scale = capsuleCollider.transform.lossyScale;
        float horizontalScale = Mathf.Max(Mathf.Abs(scale.x), Mathf.Abs(scale.z));
        return capsuleCollider.radius * horizontalScale;
    }

    private void ApplyMotor()
    {
        if (autoRun) return;
        Vector2 input = characterInput.Move;

        Vector3 forward = cameraYawTransform.forward;
        Vector3 right = cameraYawTransform.right;

        forward.y = 0f;
        right.y = 0f;

        forward.Normalize();
        right.Normalize();

        MoveDirection = forward * input.y + right * input.x;
        MoveDirection = Vector3.ClampMagnitude(MoveDirection, 1f);
    }
    private void ApplyJump()
    {
        if (!jumpRequested) return;
        jumpRequested = false;

        if (!IsGrounded) return;

        verticalVelocity = Mathf.Sqrt(jumpHeight * -2f * gravity);
        LastJumpTime = Time.time;
    }

    /// <summary>Time of the last successful jump (used to start the jump animation immediately).</summary>
    public float LastJumpTime { get; private set; } = -10f;

    /// <summary>Upward speed at take-off.</summary>
    public float JumpVelocity => Mathf.Sqrt(jumpHeight * -2f * gravity);

    /// <summary>Downward speed reached after falling one jump height (used to pace the jump animation).</summary>
    public float FallReferenceSpeed => Mathf.Min(maxFallSpeed, Mathf.Sqrt(jumpHeight * -2f * gravity * fallGravityMultiplier));

}
