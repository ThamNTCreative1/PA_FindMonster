using System.Collections;
using DG.Tweening;
using TMPro;
using UnityEngine;

/// <summary>Shows a few lines one after another on the same text; the last one stays.</summary>
[RequireComponent(typeof(TMP_Text))]
public class TextSequence : MonoBehaviour
{
    [SerializeField] private string[] lines = new string[0];
    [SerializeField] private float lineTime = 1.8f;

    private void OnEnable()
    {
        StartCoroutine(Play());
    }

    private IEnumerator Play()
    {
        TMP_Text label = GetComponent<TMP_Text>();
        for (int i = 0; i < lines.Length; i++)
        {
            label.text = lines[i];
            // Fade only: the scale belongs to the object's own animation.
            label.alpha = 0f;
            DOVirtual.Float(0f, 1f, 0.25f, a => { if (label != null) label.alpha = a; });
            yield return new WaitForSeconds(lineTime);
        }
    }
}
