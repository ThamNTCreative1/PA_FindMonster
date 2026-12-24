using UnityEngine;

public class CameraLook : MonoBehaviour
{
    [SerializeField] private InputManager input;
    [SerializeField] private Transform yawPivot;
    [SerializeField] private Transform pitchPivot;

    [SerializeField] private float minPitch = -30f;
    [SerializeField] private float maxPitch = 70f;

    [SerializeField] private float yaw;
    [SerializeField] private float pitch;

    [SerializeField] private float defaltYaw;
    [SerializeField] private float defaltPitch;
    [Tooltip("How long the camera takes to turn when a CameraYawZone asks for it.")]
    [SerializeField] private float autoTurnTime = 0.25f;

    private bool autoTurn;
    private float autoYawTarget;
    private float autoPitchTarget;
    private float autoYawVelocity;
    private float autoPitchVelocity;
    private float activeTurnTime;

    /// <summary>True on frames where the player is dragging the view.</summary>
    public bool IsDragging => input.LookDelta.sqrMagnitude >= 0.0001f;

    private void Awake()
    {
        defaltYaw = yawPivot.rotation.eulerAngles.y;
        yaw = defaltYaw;
        defaltPitch = Mathf.DeltaAngle(0f, pitchPivot.localEulerAngles.x);
        pitch = defaltPitch;
    }

    private void LateUpdate()
    {
        Vector2 look = input.LookDelta;

        if (look.sqrMagnitude < 0.0001f)
        {
            if (autoTurn) UpdateAutoTurn();
            return;
        }

        // The player's own drag always wins until the next zone.
        autoTurn = false;
        yaw += look.x;

        pitch -= look.y;
        pitch = Mathf.Clamp(pitch, minPitch, maxPitch);

        yawPivot.rotation = Quaternion.Euler(0f, yaw, 0f);
        pitchPivot.localRotation = Quaternion.Euler(pitch, 0f, 0f);
    }

    /// <summary>Smoothly turns the camera to a world yaw and pitch. A drag by the player cancels it.</summary>
    public void Face(float worldYaw, float worldPitch)
    {
        Face(worldYaw, worldPitch, autoTurnTime);
    }

    public void Face(float worldYaw, float worldPitch, float turnTime)
    {
        activeTurnTime = turnTime;
        autoTurn = true;
        autoYawTarget = worldYaw;
        autoPitchTarget = Mathf.Clamp(worldPitch, minPitch, maxPitch);
        autoYawVelocity = 0f;
        autoPitchVelocity = 0f;
    }

    private void UpdateAutoTurn()
    {
        yaw = Mathf.SmoothDampAngle(yaw, autoYawTarget, ref autoYawVelocity, activeTurnTime);
        pitch = Mathf.SmoothDamp(pitch, autoPitchTarget, ref autoPitchVelocity, activeTurnTime);
        if (Mathf.Abs(Mathf.DeltaAngle(yaw, autoYawTarget)) < 0.1f && Mathf.Abs(pitch - autoPitchTarget) < 0.1f)
            autoTurn = false;

        yawPivot.rotation = Quaternion.Euler(0f, yaw, 0f);
        pitchPivot.localRotation = Quaternion.Euler(pitch, 0f, 0f);
    }

    public void CollectLook()
    {
        pitchPivot.position = new Vector3(yawPivot.position.x, yawPivot.position.y - 3.5f, yawPivot.position.z);
        pitch = defaltPitch;
        pitchPivot.localRotation = Quaternion.Euler(pitch, 0f, 0f);
    }

}
