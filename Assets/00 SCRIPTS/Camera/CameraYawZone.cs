using UnityEngine;

/// <summary>
/// Trigger volume that turns the camera to this object's forward direction when the player walks in.
/// Used on winding stairs, where a one-thumb player cannot steer and drag the camera at the same time.
/// </summary>
[RequireComponent(typeof(Collider))]
public class CameraYawZone : MonoBehaviour
{
    [SerializeField] private CameraLook cameraLook;
    [SerializeField] private float pitch = 10f;

    private void OnTriggerEnter(Collider other)
    {
        if (cameraLook != null && other.CompareTag("Player")) cameraLook.Face(transform.eulerAngles.y, pitch);
    }
}
