using UnityEngine;

// Climb fail: while the morph on top of the climb (barrels, vehicle...) is not found yet, a jump or climb inside the
// zone that ends back on the ground (a missed jump or a fall off the top) shows "FAIL! TRY AGAIN!".
public class BarrelFailWatcher : MonoBehaviour
{
    [SerializeField] private FMCharacter player;
    [Tooltip("The morph waiting on top of the barrels: no more fails once it is found.")]
    [SerializeField] private HiddenMonster target;
    [Tooltip("Area around the barrels (world box) where jumps and climbs are watched.")]
    [SerializeField] private Vector3 zoneCenter = new Vector3(-356f, -35f, -131f);
    [SerializeField] private Vector3 zoneSize = new Vector3(12f, 20f, 26f);
    [Tooltip("Height of the ground around the climb (the highest ground spot if it is uneven).")]
    [SerializeField] private float floorY = -41.3f;
    [Tooltip("Landing below floorY + this counts as back on the ground.")]
    [SerializeField] private float floorTolerance = 0.8f;
    [Tooltip("The attempt counts only once the player rose at least this much above where the jump started.")]
    [SerializeField] private float minRise = 1.5f;
    [Tooltip("Falling below this height (off the edge into the void) fails right away.")]
    [SerializeField] private float voidY = -46.3f;
    [SerializeField] private StoryTextView failText;
    [SerializeField] private string message = "FAIL! TRY AGAIN!";
    [SerializeField] private float showDuration = 1.6f;
    [SerializeField] private FMAudio failSound;

    private bool attempt;
    private float peakY;
    private float takeoffY;
    private float lastFloorY;
    private float hideClock = -1;

    private void Awake()
    {
        if (failText) failText.gameObject.SetActive(false);
    }

    private void Update()
    {
        if (hideClock >= 0)
        {
            hideClock += Time.deltaTime;
            if (hideClock >= showDuration) { hideClock = -1; if (failText) failText.Hide(); }
        }
        if (player == null || (target && target.Obtained) || !player.InputEnabled) { attempt = false; return; }

        Vector3 p = player.transform.position;
        Bounds zone = new Bounds(zoneCenter, zoneSize);
        bool inZone = zone.Contains(p);
        bool onFloor = p.y < floorY + floorTolerance;

        if (!attempt)
        {
            if (player.IsGrounded() && onFloor) { lastFloorY = p.y; return; }
            // starts when the player leaves the ground inside the zone (jump) or is already up on the climb
            if (inZone) { attempt = true; peakY = p.y; takeoffY = onFloor ? lastFloorY : floorY; }
            return;
        }

        peakY = Mathf.Max(peakY, p.y);
        // fell off the walkway edge into the void (the respawn takes the player back afterwards)
        if (p.y < voidY) { attempt = false; Fail(); return; }
        if (!player.IsGrounded()) return;
        if (!onFloor) return; // standing on a barrel: still climbing

        // back on the floor
        attempt = false;
        if (peakY - takeoffY >= minRise) Fail();
    }

    private void Fail()
    {
        if (failText) failText.Show(message);
        hideClock = 0;
        if (failSound != null && !failSound.IsEmpty) failSound.Play();
    }
}
