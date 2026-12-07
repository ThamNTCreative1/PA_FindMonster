using UnityEngine;

// Guide line on the ground from the player to the target (tutorial / radar / secret morph).
// On a planet the line follows the sphere's surface (an arc) and is tilted to lie on it.
public class TurtorialArrow : MonoBehaviour
{
    public static TurtorialArrow Instance;

    [SerializeField] private LineRenderer lineRenderer;
    [SerializeField] private Vector3 offset;
    [Tooltip("The guide stays visible above the pool when the player is wading.")]
    [SerializeField] private float minimumGuideHeight = -1000f;
    [SerializeField] private Collider guideTerrain;
    [Tooltip("Points used for the arc on a planet.")]
    [SerializeField] private int planetSegments = 16;

    private readonly Vector3[] positionDraws = new Vector3[2];
    private const int MaxTerrainSegments = 64;
    private bool terrainPathValid;
    private Vector3[] arc;
    private Transform currentTarget;
    private Transform characterTrans;
    private FMCharacter character;
    private bool active;
    private Quaternion baseRotation;
    private Collider roof;
    private Transform upperStop;

    public bool Active { get { return active; } }
    public Transform CurrentTarget { get { return currentTarget; } }

    private void Awake()
    {
        Instance = this;
        baseRotation = transform.rotation;
        if (lineRenderer) lineRenderer.positionCount = 0;
    }

    private void OnDestroy() { if (Instance == this) Instance = null; }

    public void StartDraw(Transform target, Transform start)
    {
        active = true;
        enabled = true;
        currentTarget = target;
        roof = null;
        upperStop = null;
        transform.rotation = baseRotation;
        terrainPathValid = false;
        characterTrans = start;
        character = start ? start.GetComponent<FMCharacter>() : null;
    }

    public void StartRoofGuide(Transform target, Transform start, Transform stop, Collider roofCollider)
    {
        StartDraw(target, start);
        roof = roofCollider;
        upperStop = stop;
        if (stop)
        {
            // A fixed tilt gives the vertical lift segment width as well as the flat rooftop segment.
            Vector3 heading = Vector3.ProjectOnPlane(target.position - stop.position, Vector3.up).normalized;
            Vector3 normal = baseRotation * Vector3.forward;
            Vector3 tilt = normal.y < 0f ? heading : -heading;
            transform.rotation = Quaternion.FromToRotation(normal, (normal + tilt).normalized) * baseRotation;
        }
    }

    private void LateUpdate()
    {
        if (lineRenderer == null) return;
        if (currentTarget == null || characterTrans == null)
        {
            lineRenderer.positionCount = 0;
            return;
        }

        if (roof)
        {
            DrawRoofGuide();
            return;
        }

        if (character && character.IsOnPlanet && character.PlanetRadius > 0)
        {
            terrainPathValid = false;
            Vector3 c = character.PlanetCenter;
            float r = character.PlanetRadius + offset.y;
            Vector3 a = (characterTrans.position - c).normalized;
            Vector3 b = (currentTarget.position - c).normalized;
            int n = Mathf.Max(2, planetSegments);
            if (arc == null || arc.Length != n) arc = new Vector3[n];
            for (int i = 0; i < n; i++) arc[i] = c + Vector3.Slerp(a, b, i / (float)(n - 1)).normalized * r;
            lineRenderer.positionCount = n;
            lineRenderer.SetPositions(arc);
            // the line lies flat in its local plane: tilt that plane to the surface under the middle of the arc
            transform.rotation = Quaternion.FromToRotation(Vector3.up, Vector3.Slerp(a, b, .5f).normalized) * baseRotation;
            return;
        }

        transform.rotation = baseRotation;
        Vector3 start = characterTrans.position + offset;
        Vector3 end = currentTarget.position + offset;
        start.y = Mathf.Max(start.y, minimumGuideHeight);
        end.y = Mathf.Max(end.y, minimumGuideHeight);
        if (guideTerrain && terrainPathValid && start == positionDraws[0] && end == positionDraws[1]) return;
        positionDraws[0] = start;
        positionDraws[1] = end;
        if (!guideTerrain)
        {
            lineRenderer.positionCount = 2;
            lineRenderer.SetPositions(positionDraws);
            return;
        }

        int segments = Mathf.Clamp(Mathf.CeilToInt(Vector3.Distance(start, end) / 1.5f), 1, MaxTerrainSegments);
        Bounds bounds = guideTerrain.bounds;
        float rayHeight = bounds.max.y + 1f;
        lineRenderer.positionCount = segments + 1;
        for (int i = 0; i <= segments; i++)
        {
            Vector3 point = Vector3.Lerp(start, end, i / (float)segments);
            RaycastHit hit;
            Ray ray = new Ray(new Vector3(point.x, rayHeight, point.z), Vector3.down);
            if (guideTerrain.Raycast(ray, out hit, bounds.size.y + 2f))
                point.y = Mathf.Max(point.y, hit.point.y + Mathf.Max(0.2f, offset.y));
            lineRenderer.SetPosition(i, point);
        }
        terrainPathValid = true;
    }

    private void DrawRoofGuide()
    {
        Vector3 clearance = Vector3.up * 0.7f;
        Vector3 start = characterTrans.position + clearance;
        Vector3 end = currentTarget.position + clearance;
        Vector3 landing = upperStop ? upperStop.position + clearance : start;
        int first = upperStop && Vector3.Distance(start, landing) > 0.1f ? 1 : 0;
        int segments = Mathf.Clamp(Mathf.CeilToInt(Vector3.Distance(landing, end)), 1, MaxTerrainSegments);
        lineRenderer.positionCount = first + segments + 1;
        if (first == 1) lineRenderer.SetPosition(0, start);
        Bounds bounds = roof.bounds;
        for (int i = 0; i <= segments; i++)
        {
            Vector3 point = Vector3.Lerp(landing, end, i / (float)segments);
            Ray ray = new Ray(new Vector3(point.x, bounds.max.y + 1f, point.z), Vector3.down);
            RaycastHit hit;
            if (roof.Raycast(ray, out hit, bounds.size.y + 2f))
                point.y = Mathf.Max(point.y, hit.point.y + clearance.y);
            lineRenderer.SetPosition(first + i, point);
        }
    }

    public void StopDraw()
    {
        active = false;
        if (lineRenderer) lineRenderer.positionCount = 0;
        currentTarget = null;
    }
}
