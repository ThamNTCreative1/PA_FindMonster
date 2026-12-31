using UnityEngine;
using UnityEngine.EventSystems;

public class V01GameplayPointer : MonoBehaviour, IPointerDownHandler, IPointerUpHandler, IDragHandler
{
    [SerializeField] public V01GameController game;
    [SerializeField] public RectTransform pad, thumb;
    [SerializeField] public bool jump;
    int finger = -999;
    public Vector2 Move { get; private set; }
    public bool HasMoved { get; private set; }

    public void OnPointerDown(PointerEventData e)
    {
        if (finger != -999) return;
        finger = e.pointerId;
        if (jump) { game.Jump(); return; }
        if (pad != null) UpdateStick(e);
    }
    public void OnDrag(PointerEventData e)
    {
        if (e.pointerId != finger || jump) return;
        if (pad == null) { game.Orbit(e.delta); return; }
        UpdateStick(e);
    }
    void UpdateStick(PointerEventData e)
    {
        Vector2 p;
        if (!RectTransformUtility.ScreenPointToLocalPointInRectangle(pad, e.position, null, out p)) return;
        float radius = pad.rect.width * .5f;
        if (radius <= 0) return;
        Move = Vector2.ClampMagnitude(p / radius, 1);
        if (Move.sqrMagnitude > .01f) HasMoved = true;
        thumb.anchoredPosition = Move * radius;
    }
    public void OnPointerUp(PointerEventData e) { if (finger == e.pointerId) Release(); }
    void OnDisable() { Release(); }
    void Release()
    {
        finger = -999;
        Move = Vector2.zero;
        if (thumb != null) thumb.anchoredPosition = Vector2.zero;
    }
}
