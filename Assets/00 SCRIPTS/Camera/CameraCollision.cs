using UnityEngine;

// Pulls the camera toward its pivot when a wall sits between them, so it never sees through geometry.
[DefaultExecutionOrder(1000)]
public class CameraCollision : MonoBehaviour
{
    [SerializeField] private LayerMask obstacleLayers = 1 << 3; // Ground
    [SerializeField] private float radius = 0.4f;
    [SerializeField] private float minDistance = 1.5f;
    [SerializeField] private float returnSpeed = 10f;

    private Vector3 defaultLocalPos;
    private float currentDistance;

    private void Awake()
    {
        defaultLocalPos = transform.localPosition;
        currentDistance = defaultLocalPos.magnitude;
    }

    private void LateUpdate()
    {
        Transform pivot = transform.parent;
        if (pivot == null) return;

        float maxDistance = defaultLocalPos.magnitude;
        if (maxDistance < 0.001f) return;

        Vector3 origin = pivot.position;
        Vector3 dir = pivot.TransformDirection(defaultLocalPos / maxDistance);

        float target = maxDistance;
        RaycastHit hit;
        if (Physics.SphereCast(origin, radius, dir, out hit, maxDistance, obstacleLayers, QueryTriggerInteraction.Ignore))
            target = Mathf.Max(minDistance, hit.distance);

        // Snap in instantly (no clipping), ease back out.
        currentDistance = target < currentDistance
            ? target
            : Mathf.MoveTowards(currentDistance, target, returnSpeed * Time.deltaTime);

        transform.localPosition = defaultLocalPos / maxDistance * currentDistance;
    }
}
