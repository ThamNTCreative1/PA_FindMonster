using System;
using System.Collections;
using System.Collections.Generic;
using DG.Tweening;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

/// <summary>
/// "Brainrot Collection" screen shown after the last morph is unlocked:
/// a grid of every brainrot - already owned ones in colour, the ones just found flip in with a NEW tag,
/// the rest are dark silhouettes with "?". Then it hands over to the end card.
/// </summary>
public class CollectionScreen : MonoBehaviour
{
    [Header("Content")]
    [Tooltip("Every brainrot in the game, in grid order (40).")]
    [SerializeField] private List<Sprite> allIcons = new List<Sprite>();
    [Tooltip("Morphs collected in this level; their current icons are the NEW ones.")]
    [SerializeField] private List<MonsterSelector> foundMorphs = new List<MonsterSelector>();
    [Tooltip("How many brainrots the player already owned before this level (shown in colour).")]
    [SerializeField] private int ownedBefore = 15;

    [Header("UI")]
    [SerializeField] private CanvasGroup panel;
    [SerializeField] private RectTransform grid;
    [Tooltip("Inactive cell template: children Icon (Image), Question (TMP), New (any).")]
    [SerializeField] private GameObject cellTemplate;
    [SerializeField] private TMP_Text counterText;
    [SerializeField] private RectTransform title;

    [Header("Look")]
    [SerializeField] private Color lockedColor = new Color(0.08f, 0.08f, 0.12f, 1f);
    [SerializeField] private float cellPopInterval = 0.02f;
    [SerializeField] private float newRevealInterval = 0.55f;
    [SerializeField] private float holdBeforeEndCard = 1.6f;

    [Header("Grid layout (landscape / portrait)")]
    [SerializeField] private int landscapeColumns = 8;
    [SerializeField] private Vector2 landscapeCell = new Vector2(128f, 128f);
    [SerializeField] private int portraitColumns = 5;
    [SerializeField] private Vector2 portraitCell = new Vector2(210f, 210f);

    private class Cell
    {
        public RectTransform root;
        public Image icon;
        public GameObject question;
        public GameObject newTag;
    }

    private void Awake()
    {
        if (panel != null) panel.gameObject.SetActive(false);
        if (cellTemplate != null) cellTemplate.SetActive(false);
    }

    public void Play(Action onDone)
    {
        StartCoroutine(PlayRoutine(onDone));
    }

    private IEnumerator PlayRoutine(Action onDone)
    {
        // Which icons are new this level.
        var found = new List<Sprite>();
        foreach (MonsterSelector morph in foundMorphs)
            if (morph != null && morph.CurrentIcon != null && !found.Contains(morph.CurrentIcon))
                found.Add(morph.CurrentIcon);

        var icons = new List<Sprite>(allIcons);
        foreach (Sprite s in found)
            if (!icons.Contains(s)) icons.Add(s);

        // Owned = the first N icons that are not new this level.
        var owned = new HashSet<Sprite>();
        foreach (Sprite s in icons)
        {
            if (owned.Count >= ownedBefore) break;
            if (s != null && !found.Contains(s)) owned.Add(s);
        }

        int total = icons.Count;
        int count = owned.Count;
        SetCounter(count, total);

        ApplyGridLayout();
        panel.gameObject.SetActive(true);
        panel.transform.SetAsLastSibling();
        panel.alpha = 0f;
        panel.DOFade(1f, 0.35f);
        if (title != null)
        {
            title.localScale = Vector3.zero;
            title.DOScale(1f, 0.4f).SetEase(Ease.OutBack);
        }

        var newCells = new List<Cell>();
        for (int i = 0; i < icons.Count; i++)
        {
            Cell cell = CreateCell(icons[i]);
            bool isNew = found.Contains(icons[i]);
            bool isOwned = owned.Contains(icons[i]);
            ShowLocked(cell, !isOwned);
            if (isNew) newCells.Add(cell);
            cell.root.localScale = Vector3.zero;
            cell.root.DOScale(1f, 0.25f).SetEase(Ease.OutBack).SetDelay(i * cellPopInterval);
        }

        yield return new WaitForSeconds(0.4f + icons.Count * cellPopInterval);

        foreach (Cell cell in newCells)
        {
            // Flip the silhouette into the coloured brainrot.
            Sequence flip = DOTween.Sequence();
            flip.Append(cell.root.DOScaleX(0f, 0.15f).SetEase(Ease.InQuad));
            flip.AppendCallback(() => ShowLocked(cell, false));
            flip.Append(cell.root.DOScaleX(1f, 0.15f).SetEase(Ease.OutQuad));
            flip.Append(cell.root.DOPunchScale(Vector3.one * 0.35f, 0.35f, 6, 0.6f));
            flip.AppendCallback(() =>
            {
                if (cell.newTag != null)
                {
                    cell.newTag.SetActive(true);
                    cell.newTag.transform.localScale = Vector3.zero;
                    cell.newTag.transform.DOScale(1f, 0.25f).SetEase(Ease.OutBack);
                    cell.newTag.transform.DOScale(1.12f, 0.4f).SetDelay(0.25f).SetLoops(-1, LoopType.Yoyo);
                }
            });
            count++;
            int shown = count;
            flip.InsertCallback(0.15f, () => SetCounter(shown, total));
            if (counterText != null)
                flip.Insert(0.15f, counterText.transform.DOPunchScale(Vector3.one * 0.3f, 0.3f, 6, 0.6f));
            yield return new WaitForSeconds(newRevealInterval);
        }

        yield return new WaitForSeconds(holdBeforeEndCard);
        panel.DOFade(0f, 0.3f).OnComplete(() => panel.gameObject.SetActive(false));
        onDone?.Invoke();
    }

    private Cell CreateCell(Sprite sprite)
    {
        GameObject go = Instantiate(cellTemplate, grid);
        go.SetActive(true);
        var cell = new Cell
        {
            root = (RectTransform)go.transform,
            icon = go.transform.Find("Icon").GetComponent<Image>(),
            question = go.transform.Find("Question")?.gameObject,
            newTag = go.transform.Find("New")?.gameObject
        };
        cell.icon.sprite = sprite;
        cell.icon.preserveAspect = true;
        if (cell.newTag != null) cell.newTag.SetActive(false);
        return cell;
    }

    private void ShowLocked(Cell cell, bool locked)
    {
        cell.icon.color = locked ? lockedColor : Color.white;
        if (cell.question != null) cell.question.SetActive(locked);
    }

    private void SetCounter(int count, int total)
    {
        if (counterText != null) counterText.text = $"{count}/{total}";
    }


    private void ApplyGridLayout()
    {
        GridLayoutGroup layout = grid != null ? grid.GetComponent<GridLayoutGroup>() : null;
        if (layout == null) return;
        bool portrait = Screen.height > Screen.width;
        layout.constraint = GridLayoutGroup.Constraint.FixedColumnCount;
        layout.constraintCount = portrait ? portraitColumns : landscapeColumns;
        layout.cellSize = portrait ? portraitCell : landscapeCell;
    }
}
