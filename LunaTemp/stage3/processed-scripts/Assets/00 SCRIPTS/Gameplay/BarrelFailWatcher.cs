using UnityEngine;

// Barrel climb fail: while the morph on top of the barrels is not found yet, a jump or climb inside the barrel zone
// that ends back on the floor (a missed jump or a fall off the barrels) shows "FAIL! TRY AGAIN!".
public class BarrelFailWatcher : MonoBehaviour
{
    [SerializeField] private FMCharacter player;
    [Tooltip("The morph waiting on top of the barrels: no more fails once it is found.")]
    [SerializeField] private HiddenMonster target;
    [Tooltip("Area around the barrels (world box) where jumps and climbs are watched.")]
    [SerializeField] private Vector3 zoneCenter = new Vector3(-356f, -35f, -131f);
    [SerializeField] private Vector3 zoneSize = new Vector3(12f, 20f, 26f);
    [Tooltip("Height of the walkway floor around the barrels.")]
    [SerializeField] private float floorY = -41.3f;
    [Tooltip("Landing below floorY + this counts as back on the floor.")]
    [SerializeField] private float floorTolerance = 0.8f;
    [Tooltip("The attempt counts only once the player rose at least this much above the floor.")]
    [SerializeField] private float minRise = 1.5f;
    [SerializeField] private StoryTextView failText;
    [SerializeField] private string message = "FAIL! TRY AGAIN!";
    [SerializeField] private float showDuration = 1.6f;
    [SerializeField] private FMAudio failSound;

    private bool attempt;
    private float peakY;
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
            // starts when the player leaves the floor inside the zone (jump) or is already up on a barrel
            if (inZone && (!player.IsGrounded() || !onFloor)) { attempt = true; peakY = p.y; }
            return;
        }

        peakY = Mathf.Max(peakY, p.y);
        // fell off the walkway edge into the void (the respawn takes the player back afterwards)
        if (p.y < floorY - 5f) { attempt = false; Fail(); return; }
        if (!player.IsGrounded()) return;
        if (!onFloor) return; // standing on a barrel: still climbing

        // back on the floor
        attempt = false;
        if (peakY - floorY >= minRise) Fail();
    }

    private void Fail()
    {
        if (failText) failText.Show(message);
        hideClock = 0;
        if (failSound != null && !failSound.IsEmpty) failSound.Play();
    }
}
