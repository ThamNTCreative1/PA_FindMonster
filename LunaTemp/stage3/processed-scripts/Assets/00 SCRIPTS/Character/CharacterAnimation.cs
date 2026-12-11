using UnityEngine;

public class CharacterAnimation : MonoBehaviour
{
    [SerializeField] private Animator animator;
    [SerializeField] private CharacterMotor motor;

    [Header("Smoothing")]
    [SerializeField, Min(0.01f)] private float speedChangeRate = 8f;
    [SerializeField, Min(0f)] private float groundedGraceTime = 0.1f;

    [Header("Jump pose sync (normalized time in the Jump clip)")]
    [SerializeField, Range(0f, 1f)] private float jumpTakeoffTime = 0.05f;
    [SerializeField, Range(0f, 1f)] private float jumpApexTime = 0.39f;
    [SerializeField, Range(0f, 1f)] private float jumpLandReadyTime = 0.66f;
    [SerializeField, Min(0.01f)] private float jumpTimeSmoothing = 20f;

    private static readonly int JumpTimeHash = Animator.StringToHash("JumpTime");
    private float jumpTime;

    
private float displayedSpeed;
    private float groundedTimer;

    private void Awake()
    {
        ConfigureAnimator();
        groundedTimer = groundedGraceTime;
    }

    private void ConfigureAnimator()
    {
        // The motor owns movement; animate the visual pose every rendered frame.
        animator.applyRootMotion = false;
        animator.updateMode = AnimatorUpdateMode.Normal;
    }

    private void Update()
    {
        UpdateAnimation();
    }

    private void UpdateAnimation()
    {
        float targetSpeed = motor.MaxMoveSpeed > 0f
            ? Mathf.Clamp01(motor.Speed / motor.MaxMoveSpeed)
            : 0f;

        displayedSpeed = Mathf.Lerp(
            displayedSpeed,
            targetSpeed,
            1f - Mathf.Exp(-speedChangeRate * Time.deltaTime));

        if (Mathf.Abs(displayedSpeed - targetSpeed) < 0.001f)
            displayedSpeed = targetSpeed;

        if (motor.IsGrounded)
            groundedTimer = groundedGraceTime;
        else
            groundedTimer = Mathf.Max(0f, groundedTimer - Time.deltaTime);

        animator.SetFloat("Speed", displayedSpeed);
        animator.SetBool("Jump", IsAirborne());
        UpdateJumpTime();
    }

    // Drive the Jump clip from vertical velocity: take-off -> apex while rising, apex -> feet-down while falling.
    private void UpdateJumpTime()
    {
        float v = motor.VerticalVelocity;
        float target;
        if (v > 0f)
            target = Mathf.Lerp(jumpApexTime, jumpTakeoffTime, Mathf.Clamp01(v / Mathf.Max(0.01f, motor.JumpVelocity)));
        else
            target = Mathf.Lerp(jumpApexTime, jumpLandReadyTime, Mathf.Clamp01(-v / Mathf.Max(0.01f, motor.FallReferenceSpeed)));

        // Snap to take-off pose on a fresh jump, otherwise ease so the pose never pops.
        if (Time.time - motor.LastJumpTime < 0.05f)
            jumpTime = target;
        else
            jumpTime = Mathf.Lerp(jumpTime, target, 1f - Mathf.Exp(-jumpTimeSmoothing * Time.deltaTime));

        animator.SetFloat(JumpTimeHash, jumpTime);
    }

    // Jump starts the moment the motor jumps (ground check can still read grounded for a frame or two);
    // walking off a ledge waits for the grace time so tiny bumps don't trigger it.
    private bool IsAirborne()
    {
        return groundedTimer <= 0f || Time.time - motor.LastJumpTime < 0.2f;
    }

    public void SetAvatar(Animator avatar)
    {
        animator.gameObject.SetActive(false);
        animator = avatar;
        ConfigureAnimator();
        animator.gameObject.SetActive(true);

        animator.SetFloat("Speed", displayedSpeed);
        animator.SetBool("Jump", IsAirborne());
    }
}
