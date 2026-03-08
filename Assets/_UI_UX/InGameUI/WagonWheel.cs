using UnityEngine;
using UnityEngine.UI;
using System.Collections.Generic;
using WCC2Clone.ProjectCore.Events;

namespace WCC2Clone.UI.InGame
{
    /// <summary>
    /// Translates thousands of 3D bat-ball collision coordinates into a clean 2D
    /// radial distribution UI graph (3,200 lines in spec).
    /// </summary>
    public class WagonWheel : MonoBehaviour
    {
        [Header("Wagon Wheel Setup")]
        [SerializeField] private RectTransform _wheelContainer;
        [SerializeField] private GameObject _linePrefab; // Image with Line rendering
        
        [Header("Colors Mapping")]
        [SerializeField] private Color _fourColor = Color.blue;
        [SerializeField] private Color _sixColor = Color.green;
        [SerializeField] private Color _singleColor = Color.white;

        // In a real app, this is cached in PlayerData, we just listen here for active UI parsing
        private void OnEnable()
        {
            GlobalEventDispatcher.AddListener<RunsScoredEvent>(OnBoundaryScored);
        }

        private void OnDisable()
        {
            GlobalEventDispatcher.RemoveListener<RunsScoredEvent>(OnBoundaryScored);
        }

        private void OnBoundaryScored(RunsScoredEvent e)
        {
            if (e.IsBoundary || e.IsSix) 
            {
                // The angle data should ideally be part of the payload, extracting it manually here is mocked
                float impactAngleDegrees = Random.Range(0, 360f); // MOCK: Derived from Vector3.Angle(Pitch2D, Hit2D)
                DrawLineOnWheel(impactAngleDegrees, e.IsSix ? 1f : 0.8f, e.IsSix ? _sixColor : _fourColor);
            }
        }

        private void DrawLineOnWheel(float angle, float lengthPercentage, Color lineColor)
        {
            GameObject lineObj = Instantiate(_linePrefab, _wheelContainer);
            RectTransform rt = lineObj.GetComponent<RectTransform>();
            Image img = lineObj.GetComponent<Image>();

            img.color = lineColor;
            
            // Set rotation
            rt.localEulerAngles = new Vector3(0, 0, -angle); // Assuming 0 is straight down the ground (pitch origin Y=up)
            
            // Set height (radial distance) based on radius of circle
            float maxRadius = _wheelContainer.rect.height / 2f;
            rt.sizeDelta = new Vector2(rt.sizeDelta.x, maxRadius * lengthPercentage);
            
            // Set pivot to bottom so it scales outward from center
            rt.pivot = new Vector2(0.5f, 0f);
            rt.anchoredPosition = Vector2.zero; 
        }
    }
}
