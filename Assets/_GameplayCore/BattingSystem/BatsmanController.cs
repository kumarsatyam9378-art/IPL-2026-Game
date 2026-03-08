using UnityEngine;
using WCC2Clone.ProjectCore.Data;

namespace WCC2Clone.GameplayCore.BattingSystem
{
    /// <summary>
    /// Governs the precise inputs, 127 animations, 35 bat zones, and physics timing of the batsman.
    /// (Skeleton class structure)
    /// </summary>
    [RequireComponent(typeof(Animator))]
    public class BatsmanController : MonoBehaviour
    {
        private PlayerDataModel _playerData;
        private Animator _animator;

        [Header("Stamina & Confidence")]
        [Range(0, 100)] public float ConfidenceLevel = 50f;
        [Range(0, 100)] public float Stamina = 100f;

        public void Initialize(PlayerDataModel playerData)
        {
            _playerData = playerData;
            _animator = GetComponent<Animator>();
            Debug.Log($"[BatsmanController] {_playerData.FirstName} took strike.");
            
            SetStanceAnimation();
        }

        private void SetStanceAnimation()
        {
            // Set 1 of 7 stance animations based on player preference mapping
            int stanceId = _playerData.BattingRating % 7; // Mock logic
            _animator.SetInteger("StanceType", stanceId);
        }

        public void TakeShot(int shotInputId, float powerInput, Vector2 swipeDirection)
        {
            // Validate Timing based on Ball in Motion
            // Trigger 1 of 127 animations based on swipe/zone match mapping
            Debug.Log($"[BatsmanController] Taking shot ID: {shotInputId} with {Mathf.RoundToInt(powerInput * 100)}% power.");
            
            // On Animation Event trigger exact Physics Sweep collision for sweet spot
        }

        public void TriggerFootwork(Vector3 direction)
        {
            // Advance down pitch, step back, create room
        }
    }
}
