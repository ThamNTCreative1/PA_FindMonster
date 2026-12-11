using UnityEngine;

// Playable replacement for the source FMCharacter (an ECM2 Character). Keeps the ECM2 field names so the
// values serialized in FindMonsterPlayer.prefab (speed, acceleration, gravity scale, rotation rate...) carry over.
// Moves with a CharacterController instead of ECM2's CharacterMovement, which Luna can't run.
[RequireComponent(typeof(CharacterController))]
public class FMCharacter : MonoBehaviour
{
    [SerializeField] private float _rotationRate = 1000;
    [SerializeField] private float _maxWalkSpeed = 5;
    [SerializeField] private float _maxAcceleration = 20;
    [SerializeField] private float _brakingDecelerationWalking = 20;
    [SerializeField] private float _airControl = 0.3f;
    [SerializeField] private float _jumpImpulse = 5;
    [SerializeField] private Vector3 _gravity = new Vector3(0, -9.81f, 0);
    [SerializeField] private float _gravityScale = 2.5f;
    [SerializeField] private Camera _camera;

    [Space(15f)]
    public Transform planetTransform;
    public Animator animator;
    public PlayableJoystick joystick;
    [Tooltip("Source game: GameAudio.PlayJump (jump-02, volume 0.8) from CharacterAudio.OnJumped.")]
    [SerializeField] private FMAudio jumpSound;
    [Tooltip("Highest step climbed when walking (Luna ignores CharacterController.stepOffset). Same as the controller's stepOffset.")]
    [SerializeField] private float stepHeight = 0.8f;
    [Tooltip("Static scenery to check when the controller moves across a surface.")]
    [SerializeField] private LayerMask sceneryLayers;

    // Animator parameters of FMPlayer.controller (states and transitions live in the controller; set by name)
    private const string SpeedParam = "Speed";
    private const string GroundedParam = "Grounded";
    private const string VerticalParam = "VerticalSpeed";
    private const string MoveAnimSpeedParam = "MoveAnimSpeed";

    private CharacterController controller;
    private Vector3 horizontalVelocity;
    private Vector3 runDirection;
    private float verticalSpeed;
    private bool grounded;
    private bool jumpQueued;
    private bool inputEnabled = true;
    private bool isPlanet;
    private float planetRadius;
    private readonly Vector3[] approachPath = new Vector3[32];
    private int pathHead;
    private int pathCount;
    private Vector3 blockedInput;
    private float retreatLeft;

    public float maxWalkSpeed { get { return _maxWalkSpeed; } set { _maxWalkSpeed = value; } }
    public float jumpImpulse { get { return _jumpImpulse; } set { _jumpImpulse = value; } }
    public float speed { get { return horizontalVelocity.magnitude; } }
    // _rotationRate (deg/s) sets how fast the run direction swings round when the input direction changes.
    // The other ECM2 values are kept from the source data but not used: start and stop are instant.
    public float RotationRate { get { return _rotationRate; } set { _rotationRate = value; } }
    public float MaxAcceleration { get { return _maxAcceleration; } }
    public float BrakingDeceleration { get { return _brakingDecelerationWalking; } }
    public float AirControl { get { return _airControl; } }
    public Vector3 Velocity { get { return horizontalVelocity + Vector3.up * verticalSpeed; } }
    public Camera Camera { get { return _camera; } }
    public bool InputEnabled { get { return inputEnabled; } set { inputEnabled = value; if (!value && joystick) joystick.ResetInput(); } }

    public bool IsGrounded() { return grounded; }
    public bool IsWalking() { return grounded && horizontalVelocity.sqrMagnitude > 0.01f; }

    // Counters for the controls tutorial
    public int JumpCount { get; private set; }
    public float DistanceMoved { get; private set; }

    private void Awake()
    {
        controller = GetComponent<CharacterController>();
        if (_camera == null) _camera = Camera.main;
    }

    public void Jump() { if (inputEnabled) jumpQueued = true; }

    public bool IsOnPlanet { get { return isPlanet && planetTransform != null; } }
    public Vector3 PlanetCenter { get { return planetTransform ? planetTransform.position : Vector3.zero; } }
    public float PlanetRadius { get { return planetRadius; } }

    // Source TeleportPortal: switches planet gravity on (walk around planetTransform) or back to normal gravity.
    public void EnablePlanet(Transform newPlanetTransform, bool enable)
    {
        pathCount = 0;
        blockedInput = Vector3.zero;
        retreatLeft = 0;
        planetTransform = newPlanetTransform;
        isPlanet = enable && newPlanetTransform != null;
        if (isPlanet)
        {
            planetRadius = 0;
            SphereCollider sphere = planetTransform.GetComponent<SphereCollider>();
            if (sphere && !sphere.isTrigger)
            {
                Vector3 s = planetTransform.lossyScale;
                planetRadius = sphere.radius * Mathf.Max(Mathf.Abs(s.x), Mathf.Max(Mathf.Abs(s.y), Mathf.Abs(s.z)));
            }
            if (planetRadius <= 0) planetRadius = Vector3.Distance(transform.position, planetTransform.position);
        }
        controller.enabled = !isPlanet;
        verticalSpeed = 0;
        grounded = false;
        if (!isPlanet)
        {
            Vector3 f = Vector3.ProjectOnPlane(transform.forward, Vector3.up);
            if (f.sqrMagnitude > 0.0001f) transform.rotation = Quaternion.LookRotation(f.normalized, Vector3.up);
        }
    }

    public Vector3 GetPosition() { return transform.position; }

    public void SetPosition([Bridge.Ref] Vector3 position)
    {
        pathCount = 0;
        blockedInput = Vector3.zero;
        retreatLeft = 0;
        controller.enabled = false;
        transform.position = position;
        controller.enabled = !isPlanet;
        verticalSpeed = 0;
        horizontalVelocity = Vector3.zero;
    }

    public void SetRotation([Bridge.Ref] Quaternion rotation) { transform.rotation = rotation; }

    private Vector2 ReadMoveInput()
    {
        if (!inputEnabled) return Vector2.zero;
        Vector2 value = joystick ? joystick.Value : Vector2.zero;
        if (value.sqrMagnitude < 0.0001f)
        {
            float h = 0, v = 0;
            if (Input.GetKey(KeyCode.A) || Input.GetKey(KeyCode.LeftArrow)) h -= 1;
            if (Input.GetKey(KeyCode.D) || Input.GetKey(KeyCode.RightArrow)) h += 1;
            if (Input.GetKey(KeyCode.S) || Input.GetKey(KeyCode.DownArrow)) v -= 1;
            if (Input.GetKey(KeyCode.W) || Input.GetKey(KeyCode.UpArrow)) v += 1;
            value = Vector2.ClampMagnitude(new Vector2(h, v), 1);
        }
        return value;
    }

    private void Update()
    {
        float dt = Time.deltaTime;
        if (dt <= 0) return;
        if (inputEnabled && Input.GetKeyDown(KeyCode.Space)) jumpQueued = true;

        bool onPlanet = isPlanet && planetTransform != null;
        Vector3 up = onPlanet ? GetPlanetUp() : Vector3.up;

        // Camera-relative input on the plane under the character (the ground, or the planet's tangent plane).
        Vector2 input = ReadMoveInput();
        Vector3 forward = Vector3.ProjectOnPlane(Vector3.forward, up), right;
        if (_camera)
        {
            forward = Vector3.ProjectOnPlane(_camera.transform.forward, up);
            if (forward.sqrMagnitude < 0.0001f) forward = Vector3.ProjectOnPlane(_camera.transform.up, up);
        }
        forward.Normalize();
        right = Vector3.Cross(up, forward);
        Vector3 moveDirection = Vector3.ClampMagnitude(forward * input.y + right * input.x, 1);

        // Speed starts and stops at once. The run direction swings round to the input direction at _rotationRate
        // degrees per second (light inertia), also when starting from standing; the character faces that direction.
        if (moveDirection.sqrMagnitude > 0.0001f)
        {
            Vector3 target = moveDirection.normalized;
            // Starting from standing: begin from the way the character faces, so it turns round to the run direction too.
            if (runDirection.sqrMagnitude < 0.0001f) runDirection = transform.forward;
            runDirection = Vector3.ProjectOnPlane(runDirection, up);
            if (runDirection.sqrMagnitude < 0.0001f) runDirection = target;
            runDirection.Normalize();
            // Turn around the up axis only (a U-turn would otherwise tilt the direction).
            float angle = Vector3.SignedAngle(runDirection, target, up);
            if (Mathf.Abs(angle) > 179.5f) angle = 180f; // exact reverse: always swing the same way
            float step = Mathf.Clamp(angle, -_rotationRate * dt, _rotationRate * dt);
            runDirection = (Quaternion.AngleAxis(step, up) * runDirection).normalized;
            horizontalVelocity = runDirection * (moveDirection.magnitude * _maxWalkSpeed);
        }
        else
        {
            runDirection = Vector3.zero;
            horizontalVelocity = Vector3.zero;
        }

        // Vertical (along up): jump and gravity
        float gravity = _gravity.magnitude * _gravityScale;
        if (grounded && verticalSpeed < 0) verticalSpeed = onPlanet ? 0f : -2f;
        if (jumpQueued && grounded)
        {
            verticalSpeed = _jumpImpulse;
            JumpCount++;
            grounded = false;
            if (jumpSound != null) jumpSound.Play();
        }
        jumpQueued = false;
        verticalSpeed -= gravity * dt;

        DistanceMoved += horizontalVelocity.magnitude * dt;
        if (onPlanet) MoveOnPlanet(dt);
        else
        {
            // Luna's CollisionFlags don't match Unity's ("& Above" holds on the ground, cancelling every jump) and its
            // isGrounded stays false, so ground and ceiling come from the actual vertical motion: falling but held up
            // (moved down less than half the expected step) = grounded; rising less than half = hit a ceiling.
            bool wasGrounded = grounded;
            Vector3 start = transform.position;
            Vector3 step = horizontalVelocity * dt;
            if (sceneryLayers.value != 0) step = ClipWallMovement(step);
            float expected = verticalSpeed * dt;
            MoveAgainstScenery(step + Vector3.up * expected);
            float moved = transform.position.y - start.y;
            grounded = controller.isGrounded || (verticalSpeed <= 0 && moved > expected * 0.5f);
            if (verticalSpeed > 0 && moved < expected * 0.5f) verticalSpeed = 0;
            // Luna ignores stepOffset: when walking on the ground is blocked, climb the step ourselves.
            if (wasGrounded && verticalSpeed <= 0 && step.sqrMagnitude > 1e-6f && Flat(transform.position - start).magnitude < step.magnitude * 0.5f)
                if (StepUp(step)) grounded = true;
            // Luna's controller can slip into big boxes (hay bales): push it back out
            SolidBox.PushOut(controller);
            if (sceneryLayers.value != 0)
                TrackApproach(start, moveDirection, step.magnitude);
        }

        // Stand along up and face the run direction (turns together with the velocity)
        up = onPlanet ? GetPlanetUp() : Vector3.up;
        Vector3 face = runDirection.sqrMagnitude > 0.0001f ? runDirection : transform.forward;
        face = Vector3.ProjectOnPlane(face, up);
        if (face.sqrMagnitude > 0.0001f) transform.rotation = Quaternion.LookRotation(face.normalized, up);

        if (animator)
        {
            animator.SetFloat(SpeedParam, _maxWalkSpeed > 0 ? Mathf.Clamp01(speed / _maxWalkSpeed) : 0);
            animator.SetBool(GroundedParam, grounded);
            animator.SetFloat(VerticalParam, verticalSpeed);
        }
    }

    private static Vector3 Flat(Vector3 v) { v.y = 0; return v; }

    // A concave mesh can hold the capsule even when the joystick turns back.
    // In that case retrace the last walking steps, at the normal movement speed.
    private void TrackApproach([Bridge.Ref] Vector3 start, [Bridge.Ref] Vector3 input, float step)
    {
        if (verticalSpeed > 0)
        {
            pathCount = 0;
            retreatLeft = 0;
            blockedInput = Vector3.zero;
            return;
        }
        if (step < 0.001f) return;
        Vector3 current = transform.position;
        bool moving = Flat(current - start).magnitude > step * 0.15f;
        bool reversing = Vector3.Dot(blockedInput, input.normalized) < -0.45f;
        // The joystick can already be reversed on the first blocked frame.
        if (!moving && !reversing && pathCount > 2)
        {
            int previous = (pathHead + approachPath.Length - Mathf.Min(4, pathCount - 1)) % approachPath.Length;
            Vector3 wayBack = Flat(approachPath[previous] - start).normalized;
            if (Vector3.Dot(wayBack, input.normalized) > 0.55f)
            {
                blockedInput = -input.normalized;
                reversing = true;
            }
        }
        if (!reversing || pathCount == 0)
            retreatLeft = 0;
        else if (retreatLeft <= 0)
            retreatLeft = controller.radius * 2.5f;
        if (retreatLeft <= 0)
        {
            if (!moving)
            {
                blockedInput = input.normalized;
                return;
            }
            blockedInput = Vector3.zero;
            if (pathCount == 0 || (start - approachPath[pathHead]).sqrMagnitude >= 0.0225f)
            {
                pathHead = (pathHead + 1) % approachPath.Length;
                approachPath[pathHead] = start;
                pathCount = Mathf.Min(pathCount + 1, approachPath.Length);
            }
            return;
        }
        current = start;
        while (pathCount > 0)
        {
            Vector3 target = approachPath[pathHead];
            Vector3 back = target - current;
            if (back.magnitude > step + controller.radius + stepHeight)
            {
                pathCount = 0;
                return;
            }
            if (Flat(back).sqrMagnitude > 0.0025f)
            {
                controller.enabled = false;
                transform.position = Vector3.MoveTowards(current, target, step);
                controller.enabled = true;
                retreatLeft -= Vector3.Distance(current, transform.position);
                if (retreatLeft <= 0) blockedInput = Vector3.zero;
                if ((transform.position - target).sqrMagnitude > 0.0001f) return;
                pathHead = (pathHead + approachPath.Length - 1) % approachPath.Length;
                pathCount--;
                return;
            }
            pathHead = (pathHead + approachPath.Length - 1) % approachPath.Length;
            pathCount--;
        }
    }

    // Luna can slide a capsule through a mesh even when its raycasts still hit the mesh.
    // Check the actual displacement after collision response, including any upward step.
    private void MoveAgainstScenery([Bridge.Ref] Vector3 motion)
    {
        Vector3 before = transform.position;
        controller.Move(motion);
        if (sceneryLayers.value == 0) return;

        Vector3 moved = transform.position - before;
        float distance = moved.magnitude;
        if (distance < 0.001f) return;

        Vector3 direction = moved / distance;
        Vector3 center = before + transform.rotation * controller.center;
        float halfSegment = Mathf.Max(0f, controller.height * 0.5f - controller.radius);
        float allowed = distance;
        for (int i = -1; i <= 1; i++)
        {
            Vector3 origin = center + Vector3.up * (i * halfSegment);
            RaycastHit hit;
            if (Physics.Raycast(origin, direction, out hit, allowed + 0.025f, sceneryLayers.value, QueryTriggerInteraction.Ignore))
                allowed = Mathf.Clamp(hit.distance - 0.04f, 0f, allowed);
        }
        if (allowed >= distance) return;

        controller.enabled = false;
        transform.position = before + direction * allowed;
        controller.enabled = true;
    }

    // Luna can move the capsule through a mesh even when its raycasts see the wall.
    private Vector3 ClipWallMovement([Bridge.Ref] Vector3 step)
    {
        Vector3 feet = transform.position + controller.center - Vector3.up * (controller.height * 0.5f);
        Vector3 moved = Vector3.zero;
        float clearance = controller.radius + 0.02f;
        for (int pass = 0; pass < 2 && step.sqrMagnitude > 0.00000001f; pass++)
        {
            float length = step.magnitude;
            Vector3 direction = step / length;
            float free = length;
            Vector3 wall = Vector3.zero;
            for (int level = 0; level < 3; level++)
            {
                // Leave low steps to StepUp and walkable slopes to the controller.
                float height = level == 0 ? stepHeight + 0.1f :
                    (level == 1 ? controller.height * 0.5f : controller.height - 0.3f);
                Vector3 origin = feet + moved + Vector3.up * height;
                RaycastHit[] hits = Physics.RaycastAll(origin, direction, length + clearance, sceneryLayers.value);
                foreach (RaycastHit hit in hits)
                {
                    if (!hit.collider || hit.collider.isTrigger || hit.collider.transform.IsChildOf(transform)) continue;
                    if (Mathf.Abs(hit.normal.y) > 0.7f) continue;
                    Vector3 normal = Flat(hit.normal).normalized;
                    if (Vector3.Dot(direction, normal) >= -0.001f) continue;
                    float distance = Mathf.Max(0, hit.distance - clearance);
                    if (distance >= free) continue;
                    free = distance;
                    wall = normal;
                }
            }
            moved += direction * free;
            if (free >= length) break;
            Vector3 remaining = direction * (length - free);
            step = remaining - wall * Vector3.Dot(remaining, wall);
        }
        return moved;
    }

    // Up by at most stepOffset, across, back down onto the step. Kept only if it got further than the blocked move
    // and ended on something (not hanging in the air); otherwise the character goes back where it was.
    private bool StepUp([Bridge.Ref] Vector3 step)
    {
        Vector3 before = transform.position;
        MoveAgainstScenery(Vector3.up * stepHeight);
        float rose = transform.position.y - before.y;
        if (rose > 0.01f)
        {
            Vector3 mid = transform.position;
            MoveAgainstScenery(step);
            float across = Flat(transform.position - mid).magnitude;
            Vector3 top = transform.position;
            MoveAgainstScenery(Vector3.down * (rose + 0.05f));
            bool landed = transform.position.y > top.y - rose - 0.04f; // stopped by the step, not fallen back
            if (across > step.magnitude * 0.5f && landed) return true;
        }
        controller.enabled = false;
        transform.position = before;
        controller.enabled = true;
        return false;
    }

    // ---------- Planet (source FMCharacter: gravity towards the planet centre, character up = away from it) ----------
    // A CharacterController capsule is always upright, so on a planet the character is moved on the sphere directly:
    // along the tangent plane, then kept at planetRadius + height from the centre.

    private Vector3 GetPlanetUp()
    {
        Vector3 up = transform.position - planetTransform.position;
        return up.sqrMagnitude > 0.0001f ? up.normalized : Vector3.up;
    }

    private void MoveOnPlanet(float dt)
    {
        Vector3 center = planetTransform.position;
        Vector3 offset = transform.position - center;
        float height = offset.magnitude - planetRadius;
        Vector3 moved = transform.position + horizontalVelocity * dt;
        Vector3 dir = (moved - center).normalized;
        height += verticalSpeed * dt;
        grounded = false;
        if (height <= 0)
        {
            height = 0;
            if (verticalSpeed < 0) verticalSpeed = 0;
            grounded = true;
        }
        transform.position = center + dir * (planetRadius + height);
        // Carry the run direction over to the new tangent plane
        if (runDirection.sqrMagnitude > 0.0001f) runDirection = Vector3.ProjectOnPlane(runDirection, dir).normalized;
    }

    public void SetMoveAnimSpeed(float value)
    {
        if (animator) animator.SetFloat(MoveAnimSpeedParam, value);
    }
}
