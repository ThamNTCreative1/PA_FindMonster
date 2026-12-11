using UnityEngine;

/// <summary>
/// Makes an animal wander randomly inside a box area (e.g. pigs inside the barn).
/// This object's +Z is the animal's head direction; the mesh is a child.
/// </summary>
public class AnimalWander : MonoBehaviour
{
    [Header("Area (world space)")]
    [SerializeField] private Vector3 areaCenter;
    [SerializeField] private Vector3 areaSize = new Vector3(20f, 0f, 20f);

    [Header("Movement")]
    [SerializeField] private float speed = 3f;
    [SerializeField] private float turnSpeed = 160f;
    [SerializeField] private float minIdle = 0.4f;
    [SerializeField] private float maxIdle = 2f;

    [Header("Waddle")]
    [SerializeField] private Transform model;
    [SerializeField] private float bobHeight = 0.2f;
    [SerializeField] private float bobSpeed = 12f;

    [Header("Keep apart")]
    [SerializeField] private float personalSpace = 5f;

    private static readonly System.Collections.Generic.List<AnimalWander> All = new System.Collections.Generic.List<AnimalWander>();

    private Vector3 target;
    private Vector3 lastProgressPos;
    private float stuckTimer;
    private float idle;
    private float modelBaseY;
    private float bobPhase;

    public void Setup(Vector3 center, Vector3 size, Transform mesh)
    {
        areaCenter = center;
        areaSize = size;
        model = mesh;
    }

    private void OnEnable() { if (!All.Contains(this)) All.Add(this); }
    private void OnDisable() { All.Remove(this); }

    private void Start()
    {
        if (model != null) modelBaseY = model.localPosition.y;
        bobPhase = Random.value * 10f;
        idle = Random.Range(0f, maxIdle);
        PickTarget();
    }

    // Pick the emptiest of a few random spots, so the herd spreads out instead of piling up.
    private void PickTarget()
    {
        Vector3 half = areaSize * 0.5f;
        Vector3 best = transform.position;
        float bestScore = -1f;
        for (int i = 0; i < 6; i++)
        {
            Vector3 c = areaCenter + new Vector3(Random.Range(-half.x, half.x), 0f, Random.Range(-half.z, half.z));
            float nearest = float.MaxValue;
            foreach (AnimalWander other in All)
            {
                if (other == this) continue;
                Vector3 d = other.transform.position - c;
                d.y = 0f;
                nearest = Mathf.Min(nearest, d.magnitude);
            }
            if (nearest > bestScore) { bestScore = nearest; best = c; }
        }
        target = best;
        target.y = transform.position.y;
        lastProgressPos = transform.position;
        stuckTimer = 0f;
    }

    private void Update()
    {
        if (idle > 0f)
        {
            idle -= Time.deltaTime;
            Bob(false);
            return;
        }

        Vector3 to = target - transform.position;
        to.y = 0f;
        if (to.magnitude < 0.6f)
        {
            idle = Random.Range(minIdle, maxIdle);
            PickTarget();
            Bob(false);
            return;
        }

        // Steer: towards the target, plus away from nearby animals.

        // Pushed back by neighbours / wall and not getting anywhere: choose another spot.
        stuckTimer += Time.deltaTime;
        if (stuckTimer > 1.2f)
        {
            if ((transform.position - lastProgressPos).sqrMagnitude < 1f)
            {
                stuckTimer = 0f;
                idle = Random.Range(0.2f, 0.8f);
                PickTarget();
                Bob(false);
                return;
            }
            stuckTimer = 0f;
            lastProgressPos = transform.position;
        }

        Vector3 steer = to.normalized + Separation() * 1.5f;
        steer.y = 0f;
        if (steer.sqrMagnitude < 0.01f) steer = to.normalized;
        Quaternion want = Quaternion.LookRotation(steer.normalized, Vector3.up);
        transform.rotation = Quaternion.RotateTowards(transform.rotation, want, turnSpeed * Time.deltaTime);
        if (Quaternion.Angle(transform.rotation, want) < 60f)
            transform.position += transform.forward * (speed * Time.deltaTime);
        Bob(true);
    }

    private void LateUpdate()
    {
        // Soft push so bodies never overlap, then stay inside the area.
        Vector3 push = Vector3.zero;
        foreach (AnimalWander other in All)
        {
            if (other == this) continue;
            Vector3 d = transform.position - other.transform.position;
            d.y = 0f;
            float dist = d.magnitude;
            if (dist < personalSpace && dist > 0.001f) push += d / dist * (personalSpace - dist);
        }
        if (push != Vector3.zero) transform.position += push * Mathf.Min(1f, 4f * Time.deltaTime);

        Vector3 half = areaSize * 0.5f;
        Vector3 p = transform.position;
        p.x = Mathf.Clamp(p.x, areaCenter.x - half.x, areaCenter.x + half.x);
        p.z = Mathf.Clamp(p.z, areaCenter.z - half.z, areaCenter.z + half.z);
        transform.position = p;
    }

    private Vector3 Separation()
    {
        Vector3 sep = Vector3.zero;
        float range = personalSpace * 1.6f;
        foreach (AnimalWander other in All)
        {
            if (other == this) continue;
            Vector3 d = transform.position - other.transform.position;
            d.y = 0f;
            float dist = d.magnitude;
            if (dist < range && dist > 0.001f) sep += d / dist * (1f - dist / range);
        }
        return sep;
    }

    private void Bob(bool moving)
    {
        if (model == null) return;
        Vector3 p = model.localPosition;
        p.y = modelBaseY + (moving ? Mathf.Abs(Mathf.Sin((Time.time + bobPhase) * bobSpeed)) * bobHeight : 0f);
        model.localPosition = p;
    }

#if UNITY_EDITOR
    private void OnDrawGizmosSelected()
    {
        Gizmos.color = new Color(1f, 0.6f, 0.2f, 0.6f);
        Gizmos.DrawWireCube(areaCenter, new Vector3(areaSize.x, 0.5f, areaSize.z));
    }
#endif
}
