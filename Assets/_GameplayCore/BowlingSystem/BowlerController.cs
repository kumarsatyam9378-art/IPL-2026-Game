using UnityEngine;
using WCC2Clone.ProjectCore.Data;
using WCC2Clone.ProjectCore.Events;

namespace WCC2Clone.GameplayCore.BowlingSystem
{
    /// <summary>
    /// Calculates complex line, length, swing trajectory, seam bounces, and ball wear mechanics.
    /// (Skeleton class structure)
    /// </summary>
    [RequireComponent(typeof(Animator))]
    public class BowlerController : MonoBehaviour
    {
        private PlayerDataModel _playerData;
        private Animator _animator;

        [Header("Physical State")]
        public float OverStamina = 100f; // Drops over 6 balls
        public int NumberOfDeliveriesBowled = 0;

        public void Initialize(PlayerDataModel playerData)
        {
            _playerData = playerData;
            _animator = GetComponent<Animator>();
            Debug.Log($"[BowlerController] {_playerData.FirstName} given the ball.");
        }

        public void BeginRunup()
        {
            // Fetch 1 of 85 runup animations mapped to player data
            // MatchStateManager.ChangeState(MatchPhase.BowlerRunUp);
            _animator.SetTrigger("StartRunup");
        }

        public void DeliverBall(float speedInput, float swingInput, int deliveryTypeId, Vector3 targetPitchLocation)
        {
            // This is triggered by an Animation Event at the exact frame of release 
            float currentReleaseSpeedKmph = CalculateSpeed(speedInput);

            Debug.Log($"[BowlerController] Ball Delivered. Speed: {currentReleaseSpeedKmph} kmph, Type: {deliveryTypeId}");

            GlobalEventDispatcher.Publish(new BallBowledEvent {
                SpeedKmph = currentReleaseSpeedKmph,
                BowlingType = deliveryTypeId,
                PitchLocation = targetPitchLocation
            });
            
            // Pass momentum to BallRigidbody reference from ObjectPool
        }

        private float CalculateSpeed(float rawInput)
        {
            // Uses player rating + raw input slider + stamina modifier
            float baseSpeed = 135f; // Mock 
            return baseSpeed * (rawInput + (OverStamina / 200f));
        }
    }
}
