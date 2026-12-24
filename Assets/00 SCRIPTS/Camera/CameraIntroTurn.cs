using UnityEngine;

/// <summary>
/// Opening shot: holds the first view for a moment, then turns the camera and the player
/// once toward the start of the route (where the foot arrow points).
/// Waits while the player drags the view and is skipped if the player already walks.
/// </summary>
public class CameraIntroTurn : MonoBehaviour
{
    [SerializeField] private CameraLook cameraLook;
    [SerializeField] private CharacterMotor player;
    [SerializeField] private Transform lookTarget;
    [SerializeField] private float holdTime = 1f;
    [Tooltip("After a drag, wait this long without dragging before turning.")]
    [SerializeField] private float waitAfterDrag = 0.4f;
    [SerializeField] private float turnTime = 0.35f;
    [SerializeField] private float pitch = 10f;
    [SerializeField] private float bodyTurnSpeed = 220f;

    private float holdLeft;
    private bool turning;
    private Quaternion bodyTarget;

    private void Start()
    {
        holdLeft = holdTime;
    }

    private void Update()
    {
        if (player.IsMoving)
        {
            enabled = false;
            return;
        }

        if (turning) return;
        holdLeft -= Time.deltaTime;
        if (cameraLook.IsDragging) holdLeft = Mathf.Max(holdLeft, waitAfterDrag);
        if (holdLeft > 0f) return;

        Vector3 direction = lookTarget.position - player.transform.position;
        direction.y = 0f;
        bodyTarget = Quaternion.LookRotation(direction);
        cameraLook.Face(bodyTarget.eulerAngles.y, pitch, turnTime);
        turning = true;
    }

    private void FixedUpdate()
    {
        if (!turning) return;
        Quaternion next = Quaternion.RotateTowards(player.Body.rotation, bodyTarget, bodyTurnSpeed * Time.fixedDeltaTime);
        player.Body.MoveRotation(next);
        if (Quaternion.Angle(next, bodyTarget) < 0.1f) enabled = false;
    }
}
