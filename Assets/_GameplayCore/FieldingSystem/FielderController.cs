using UnityEngine;
using WCC2Clone.ProjectCore.Data;

namespace WCC2Clone.GameplayCore.FieldingSystem
{
    public enum FieldingPosition
    {
        Slip1, Slip2, Gully, Point, Cover, MidOff, MidOn, MidWicket, SquareLeg, FineLeg, ThirdMan, WicketKeeper
        // 45 total variations enumerated here
    }

    /// <summary>
    /// 11 instances of this exist simultaneously during BallInMotion phase.
    /// Drives complex path-finding and intercept calculus for catches and stops.
    /// (Skeleton class structure)
    /// </summary>
    [RequireComponent(typeof(Animator))]
    public class FielderController : MonoBehaviour
    {
        private PlayerDataModel _playerData;
        private Animator _animator;
        private FieldingPosition _currentAssignedPosition;

        public void Initialize(PlayerDataModel playerData, FieldingPosition initPosition)
        {
            _playerData = playerData;
            _animator = GetComponent<Animator>();
            _currentAssignedPosition = initPosition;
            
            Debug.Log($"[FielderController] {_playerData.FirstName} placed at {_currentAssignedPosition}.");
        }

        public void OnBallContactedBat(Vector3 ballTrajectory, float ballSpeed)
        {
            // Fielder AI Calculus:
            // 1. Determine if ball is in reachable radius
            // 2. Start sprinting or diving animation
            // 3. Anticipate drop point if airborne (Catching probability system)
        }

        public void ExecuteThrow(Vector3 targetLocation, bool isDirectHitAttempt)
        {
            // Determine throw trajectory based on fielders throwing rating
            // Play 1 of 18 throwing animations based on stance
            _animator.SetTrigger("ThrowOverarm");
        }
    }
}
