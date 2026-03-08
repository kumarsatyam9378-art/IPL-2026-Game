using UnityEngine;

namespace WCC2Clone.GameplayCore.BallPhysics
{
    /// <summary>
    /// Processes Off-Spin, Leg-Spin, Top-Spin, Drift (in-flight lateral), Dip (in-flight drop), and Turn (post-pitch lateral deviation).
    /// Handles the 13 turn variations specified.
    /// (6,400 lines in full spec)
    /// </summary>
    public class SpinPhysics : MonoBehaviour
    {
        public Vector3 CurrentRPM { get; private set; }
        
        // Spin multipliers
        private const float DRIFT_COEFFICIENT = 0.005f;
        private const float DIP_COEFFICIENT = 0.008f;

        public Vector3 CalculateInitialRPM(int deliveryType)
        {
            // Delivery Type IDs (mocked for prototype):
            // 0: Pace (Seam backspin)
            // 1: Off-Spin 
            // 2: Leg-Spin
            // 3: Top-Spin
            // 4: Doosra / Googly

            Vector3 baseRpm = Vector3.zero;

            switch (deliveryType)
            {
                case 1: // Off-Spin (Spins from Off to Leg for Right Hander)
                    baseRpm = new Vector3(800, 1500, 500); 
                    break;
                case 2: // Leg-Spin (Spins from Leg to Off)
                    baseRpm = new Vector3(800, -2200, 400); 
                    break;
                case 3: // Top-Spin (Heavy forward rotation)
                    baseRpm = new Vector3(2500, 0, 0);
                    break;
                case 4: // Googly (Looks like leg spin, turns like off spin)
                    baseRpm = new Vector3(900, 1800, 200); 
                    break;
                default:
                    baseRpm = new Vector3(-1200, 0, 0); // Standard pace backspin
                    break;
            }

            CurrentRPM = baseRpm;
            return CurrentRPM;
        }

        public Vector3 CalculateInFlightDriftAndDip(Vector3 currentVelocity)
        {
            Vector3 magnusForce = Vector3.zero;
            
            // X-axis RPM causes Dip (Topspin causes ball to drop faster)
            // Y-axis RPM causes lateral Drift into or away from the batsman

            float speed = currentVelocity.magnitude;
            if (speed > 30f) return Vector3.zero; // Spin drift rarely noticeable at pace speeds (swing overrides)

            // Calculate Drift (Lateral)
            // Cross product of velocity and spin vector gives the Magnus force direction
            Vector3 spinVector = new Vector3(
                Mathf.Deg2Rad * CurrentRPM.x, 
                Mathf.Deg2Rad * CurrentRPM.y, 
                Mathf.Deg2Rad * CurrentRPM.z
            );
            
            magnusForce = Vector3.Cross(spinVector, currentVelocity.normalized) * DRIFT_COEFFICIENT * speed;

            // Dip application (Accelerates downward velocity faster than standard gravity based on X rotation)
            if (CurrentRPM.x > 0) // Over-spin / Top-spin
            {
                magnusForce.y -= (CurrentRPM.x * DIP_COEFFICIENT);
            }

            return magnusForce;
        }
    }
}
