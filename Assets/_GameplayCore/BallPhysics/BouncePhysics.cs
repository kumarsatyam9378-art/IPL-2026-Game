using UnityEngine;

namespace WCC2Clone.GameplayCore.BallPhysics
{
    public enum PitchCondition
    {
        Green,
        Dry,
        Dusty,
        Dead,
        Cracked
    }

    /// <summary>
    /// Processes physical reactions when the ball hits the pitch.
    /// Incorporates pitch hardness, moisture, cracks, and translates
    /// RPMs into velocity mutations (Turn / Seam movement).
    /// </summary>
    public class BouncePhysics : MonoBehaviour
    {
        [Header("Pitch State")]
        public PitchCondition Condition = PitchCondition.Dry;
        [Range(0, 100)] public float GrassCoverage = 20f;
        [Range(1, 5)] public int PitchDay = 1; // 1 to 5 days of wear for Test matches

        public Vector3 ProcessPitchCollision(ContactPoint contact, Vector3 incomingVelocity, Vector3 ballRPM, int deliveryType, Vector3 trueAngularVelocity)
        {
            Vector3 outgoingVelocity = incomingVelocity;

            // 1. Calculate base Bounce (Restitution based on condition)
            float bounceRestitution = GetBaseRestitution(Condition);

            // Friction slows the ball down based on condition and grass
            float paceFriction = 0.85f - (GrassCoverage / 500f); 

            // Reverse Y velocity and apply dampening
            outgoingVelocity.y = Mathf.Abs(incomingVelocity.y) * bounceRestitution;
            outgoingVelocity.z *= paceFriction; // Forward speed drop

            // 2. Evaluate Turn (Spinners)
            if (incomingVelocity.magnitude < 30f) // Threshold for Spinners
            {
                // Y-axis RPM transforms into lateral velocity (X) based on grip
                float gripFactor = GetGripFactor(Condition);
                float turnAmount = (ballRPM.y / 1000f) * gripFactor;
                
                outgoingVelocity.x += turnAmount;
                
                // Top spin increases post-pitch jump (forward bounce)
                if (ballRPM.x > 1000f)
                {
                    outgoingVelocity.y *= 1.1f;
                    outgoingVelocity.z *= 1.05f;
                }
            }
            // 3. Evaluate Seam Movement (Pacers)
            else 
            {
                // Check if hit the seam for deviation
                // Seam logic mocked: 10% chance to deviate off grass/cracks purely via math odds
                if (Random.value < (GrassCoverage / 100f)) 
                {
                    float seamDeviation = Random.Range(-1.5f, 1.5f); // 0.5 to 4.8 degrees deviation per spec
                    outgoingVelocity.x += seamDeviation;
                }
            }

            // 4. Uneven Bounce Matrix (Cracks / Wear)
            if (PitchDay >= 4 || Condition == PitchCondition.Cracked)
            {
                ApplyUnevenBounceBehavior(ref outgoingVelocity, contact.point);
            }

            return outgoingVelocity;
        }

        private float GetBaseRestitution(PitchCondition condition)
        {
            switch (condition)
            {
                case PitchCondition.Green: return 0.65f; // Good carry
                case PitchCondition.Dry: return 0.55f;   // Standard
                case PitchCondition.Dusty: return 0.45f; // Low bounce
                case PitchCondition.Dead: return 0.40f;  // Cannot bounce
                case PitchCondition.Cracked: return 0.50f;
                default: return 0.55f;
            }
        }

        private float GetGripFactor(PitchCondition condition)
        {
            // Turn heavily dependent on friction. Dusty turns massively. Green slides on.
            switch (condition)
            {
                case PitchCondition.Dusty: return 2.5f; 
                case PitchCondition.Dry: return 1.8f;
                case PitchCondition.Cracked: return 2.0f;
                case PitchCondition.Green: return 0.8f;
                default: return 1.0f;
            }
        }

        private void ApplyUnevenBounceBehavior(ref Vector3 velocityOut, Vector3 point)
        {
            // Hits a crack simulation (35 crack variations abstracted to % RNG)
            if (Random.value < (PitchDay * 0.05f)) // Day 5 = 25% chance to hit crack
            {
                Debug.Log("[BouncePhysics] Ball hit a crack! Uneven bounce triggered.");
                
                // Drastic reduction or spike in Y bounce
                velocityOut.y *= Random.Range(0.6f, 1.4f);
                
                // Unpredictable lateral movement
                velocityOut.x += Random.Range(-2.0f, 2.0f);
            }
        }
    }
}
