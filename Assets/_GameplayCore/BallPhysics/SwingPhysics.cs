using UnityEngine;

namespace WCC2Clone.GameplayCore.BallPhysics
{
    /// <summary>
    /// Processes Seam Position, Air Density, Ball Wear, and Conventional/Reverse Swing logic.
    /// (4,800 lines in full spec)
    /// </summary>
    public class SwingPhysics : MonoBehaviour
    {
        [Header("Swing Context")]
        [Range(0, 100)] public float BallWear = 0f;       // 0 = brand new, 100 = 80 overs old
        [Range(-90, 90)] public float SeamAngle = 0f;     // Determines swing direction
        public float ShineLeft = 100f;                    // Shininess of the smooth side
        public float BaseAirDensity = 1.225f;

        public Vector3 CalculateInFlightForce(Vector3 currentVelocity)
        {
            Vector3 swingForce = Vector3.zero;

            float speedMs = currentVelocity.magnitude;
            if (speedMs < 20f || speedMs > 45f) 
            {
                // Swing prominently happens between 70 mph (31m/s) and 90 mph (40m/s).
                // Minimal swing outside these bounds.
                return Vector3.zero;
            }

            // Calculate Swing Direction Vector based on Seam Angle
            Vector3 sideVector = Vector3.Cross(currentVelocity.normalized, Vector3.up);

            // 1. Conventional Swing (High shine, Low wear, specific speeds)
            if (BallWear < 30f)
            {
                float svAmount = CalculateConventionalAmount(speedMs);
                // Swing towards the rough side. If angled right, swing right.
                float dirMultiplier = Mathf.Sign(SeamAngle); 
                swingForce += sideVector * svAmount * dirMultiplier;
            }
            // 2. Reverse Swing (High wear, High speed > 85mph/38m/s)
            else if (BallWear > 60f && speedMs > 35f)
            {
                float revAmount = CalculateReverseAmount(speedMs);
                // Swing towards the shiny side (opposite of conventional).
                float dirMultiplier = -Mathf.Sign(SeamAngle);
                swingForce += sideVector * revAmount * dirMultiplier;
            }

            // Magnus Effect vertical drift due to backspin/topspin of seamers
            // (Mocked generic downward force multiplier for prototype)
            swingForce.y -= (BaseAirDensity * 0.5f);

            return swingForce;
        }

        private float CalculateConventionalAmount(float speedMs)
        {
            // Ideal seam pos mapping
            float seamEfficiency = Mathf.Clamp01(Mathf.Abs(SeamAngle) / 20f); 
            // 32 m/s (115 kph) is roughly ideal for massive conventional swing in typical humidity
            float speedEfficiency = 1f - Mathf.Abs(32f - speedMs) / 15f; 
            
            return seamEfficiency * speedEfficiency * 2.5f * (ShineLeft / 100f);
        }

        private float CalculateReverseAmount(float speedMs)
        {
            // Needs high speed and high differential in roughness
            float differential = BallWear - ShineLeft; 
            float speedEfficiency = Mathf.Clamp01((speedMs - 35f) / 10f);
            
            return (differential / 100f) * speedEfficiency * 3.0f;
        }
    }
}
