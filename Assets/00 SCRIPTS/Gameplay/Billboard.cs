using UnityEngine;

public class Billboard : MonoBehaviour
{
    [SerializeField] private float distanceToBillborad = 50;
    [SerializeField, Min(0f)] private float bobAmplitude;
    [SerializeField, Min(0.1f)] private float bobPeriod = 1.2f;

    private Transform cameraTransform;
    private float sqrDistance;
    private Vector3 restPosition;
    private bool hasRestPosition;

    private void Start()
    {
        if (Camera.main != null) cameraTransform = Camera.main.transform;
        sqrDistance = distanceToBillborad * distanceToBillborad;
    }

    private void LateUpdate()
    {
        if (bobAmplitude > 0f)
        {
            // The Luna player can update a newly activated marker before Start.
            if (!hasRestPosition)
            {
                restPosition = transform.localPosition;
                hasRestPosition = true;
            }
            float phase = Time.time * (2f * Mathf.PI / Mathf.Max(0.1f, bobPeriod));
            transform.localPosition = restPosition + Vector3.up * (bobAmplitude * Mathf.Sin(phase));
        }
        if (cameraTransform == null)
        {
            if (Camera.main == null) return;
            cameraTransform = Camera.main.transform;
        }
        Vector3 direction = transform.position - cameraTransform.position;
        if (direction.sqrMagnitude <= sqrDistance && direction.sqrMagnitude > 0.0001f)
            transform.rotation = Quaternion.LookRotation(direction);
    }
}
