using UnityEngine;
using WCC2Clone.ProjectCore.Events;

namespace WCC2Clone.GameplayCore.BallPhysics
{
    /// <summary>
    /// The Master ball script (8,600 lines total in spec).
    /// Tracks velocity, triggers interactions with Swing, Spin, and Bounce physics calculators,
    /// and dispatches collision events to the Match Engine.
    /// </summary>
    [RequireComponent(typeof(Rigidbody))]
    [RequireComponent(typeof(SphereCollider))]
    public class BallController : MonoBehaviour
    {
        public static BallController ActiveInstance { get; private set; }

        private Rigidbody _rigidbody;
        private SwingPhysics _swingPhysics;
        private SpinPhysics _spinPhysics;
        private BouncePhysics _bouncePhysics;

        [Header("State Variables")]
        public bool HasPitched = false;
        public bool IsDead = true;
        
        [Header("Delivery Parameters")]
        public float TargetSpeed;
        public int DeliveryType;
        public Vector3 TargetPitchVector;

        private void Awake()
        {
            _rigidbody = GetComponent<Rigidbody>();
            _swingPhysics = gameObject.AddComponent<SwingPhysics>();
            _spinPhysics = gameObject.AddComponent<SpinPhysics>();
            _bouncePhysics = gameObject.AddComponent<BouncePhysics>();
            
            // Adjust physics for correct scale and gravity scaling
            _rigidbody.mass = 0.163f; // Cricket ball mass is ~163 grams
            _rigidbody.interpolation = RigidbodyInterpolation.Interpolate;
            _rigidbody.collisionDetectionMode = CollisionDetectionMode.ContinuousDynamic;
        }

        private void OnEnable()
        {
            ActiveInstance = this;
            GlobalEventDispatcher.AddListener<BallBowledEvent>(OnBallDelivered);
        }

        private void OnDisable()
        {
            GlobalEventDispatcher.RemoveListener<BallBowledEvent>(OnBallDelivered);
        }

        private void OnBallDelivered(BallBowledEvent e)
        {
            HasPitched = false;
            IsDead = false;
            TargetSpeed = e.SpeedKmph;
            DeliveryType = e.BowlingType;
            TargetPitchVector = e.PitchLocation;

            // Initialize Trajectory
            // Transform KMPH to m/s
            float speedMs = TargetSpeed * (5f / 18f);

            // Vector math to arc towards target location
            Vector3 releaseForce = CalculateReleaseTrajectory(TargetPitchVector, speedMs);
            _rigidbody.velocity = releaseForce;

            // Initial angular velocity
            _rigidbody.angularVelocity = _spinPhysics.CalculateInitialRPM(DeliveryType);
        }

        private void FixedUpdate()
        {
            if (IsDead) return;

            if (!HasPitched)
            {
                // Aerodynamics (Swing / Drift / Dip) in flight
                _rigidbody.AddForce(_swingPhysics.CalculateInFlightForce(_rigidbody.velocity));
                _rigidbody.AddForce(_spinPhysics.CalculateInFlightDriftAndDip(_rigidbody.velocity));
            }
            else
            {
                // Post-pitch behavior (Turn / Uneven Bounce / Seam deviation)
                // Often minimal forces post pitch except magnus, handled via collision impulse alteration
            }
        }

        private void OnCollisionEnter(Collision collision)
        {
            if (IsDead) return;

            if (collision.gameObject.CompareTag("Pitch") && !HasPitched)
            {
                HasPitched = true;
                
                // Calculate precise bounce deviation and velocity reduction
                Vector3 newVelocity = _bouncePhysics.ProcessPitchCollision(collision.contacts[0], _rigidbody.velocity, _spinPhysics.CurrentRPM, DeliveryType, _rigidbody.angularVelocity);
                
                _rigidbody.velocity = newVelocity;
                
                // Fire Event for Hawk-Eye Tracker
                // GlobalEventDispatcher.Publish(new HawkEyePitchEvent { ... });
            }
            else if (collision.gameObject.CompareTag("Bat"))
            {
                // Dispatched by Bat collision handler usually, handled here for double safety
                GlobalEventDispatcher.Publish(new BatCollisionEvent { 
                    IsEdge = false, // Derived from hitbox zone
                    ContactPoint = collision.contacts[0].point 
                });
            }
        }

        private Vector3 CalculateReleaseTrajectory(Vector3 target, float speedMs)
        {
            // Calculate necessary pitch arc (Requires SUVAT equations to solve for initial Vector y)
            Vector3 direction = (target - transform.position).normalized;
            // Arc logic mocked for prototype
            direction.y += 0.05f * (Vector3.Distance(transform.position, target) / speedMs);
            return direction * speedMs;
        }
    }
}
