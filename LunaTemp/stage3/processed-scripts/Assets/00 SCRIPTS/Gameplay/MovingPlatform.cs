using UnityEngine;

[RequireComponent(typeof(Rigidbody))]
public class MovingPlatform : MonoBehaviour
{
    [SerializeField] private Transform destination;
    [SerializeField, Min(0.01f)] private float speed = 10f;

    private Rigidbody body;
    private Vector3 origin;
    private bool returning;

    private void Awake()
    {
        body = GetComponent<Rigidbody>();
        origin = body.position;
    }

    private void FixedUpdate()
    {
        if (!destination) return;

        Vector3 target = returning ? origin : destination.position;
        Vector3 next = Vector3.MoveTowards(body.position, target, speed * Time.fixedDeltaTime);
        body.MovePosition(next);
        if (next == target) returning = !returning;
    }
}
