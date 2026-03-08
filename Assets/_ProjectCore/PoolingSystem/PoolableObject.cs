using UnityEngine;

namespace WCC2Clone.ProjectCore.Pooling
{
    /// <summary>
    /// Interface that prefabs can implement to receive lifecycle callbacks from ObjectPooler rather than doing heavy Awake/Start tasks.
    /// </summary>
    public interface IPoolable
    {
        void OnSpawn();
        void OnDespawn();
    }
    
    /// <summary>
    /// Base class for objects that need automatic return-to-pool behavior (e.g. particles, short-lived VFX).
    /// </summary>
    public class PoolableObject : MonoBehaviour, IPoolable
    {
        [SerializeField] private float autoDespawnTimer = -1f;
        private float _currentTimer;

        public virtual void OnSpawn()
        {
            if (autoDespawnTimer > 0)
            {
                _currentTimer = autoDespawnTimer;
                Invoke(nameof(DespawnSelf), autoDespawnTimer);
            }
        }

        public virtual void OnDespawn()
        {
            CancelInvoke();
        }

        private void DespawnSelf()
        {
            ObjectPooler.Instance.ReturnToPool(this.gameObject);
        }
    }
}
