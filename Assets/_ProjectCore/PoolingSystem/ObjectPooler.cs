using System.Collections.Generic;
using UnityEngine;

namespace WCC2Clone.ProjectCore.Pooling
{
    /// <summary>
    /// Master object pooler capable of handling 120+ prefabs and massive instantiation queues.
    /// Crucial for smooth 60 FPS performance without garbage collection spikes.
    /// </summary>
    public class ObjectPooler : MonoBehaviour
    {
        public static ObjectPooler Instance { get; private set; }

        [System.Serializable]
        public class PoolConfig
        {
            public string PoolId;
            public GameObject Prefab;
            public int InitialSize;
            public bool Expandable;
        }

        [SerializeField] private List<PoolConfig> poolConfigurations;
        
        // Dictionary mapping PoolID -> Queue of available objects
        private Dictionary<string, Queue<GameObject>> poolDictionary;
        // Dictionary for active object lookups
        private Dictionary<GameObject, string> activeObjectMapping;

        public void Initialize()
        {
            if (Instance == null)
            {
                Instance = this;
                DontDestroyOnLoad(gameObject);
                
                poolDictionary = new Dictionary<string, Queue<GameObject>>();
                activeObjectMapping = new Dictionary<GameObject, string>();

                foreach (var config in poolConfigurations)
                {
                    CreatePool(config);
                }

                Debug.Log($"[ObjectPooler] Initialized {poolConfigurations.Count} pools.");
            }
            else
            {
                Destroy(gameObject);
            }
        }

        private void CreatePool(PoolConfig config)
        {
            Queue<GameObject> objectQueue = new Queue<GameObject>();
            Transform poolParent = new GameObject($"{config.PoolId}_Pool").transform;
            poolParent.SetParent(this.transform);

            for (int i = 0; i < config.InitialSize; i++)
            {
                GameObject obj = Instantiate(config.Prefab, poolParent);
                obj.SetActive(false);
                objectQueue.Enqueue(obj);
            }

            poolDictionary.Add(config.PoolId, objectQueue);
        }

        /// <summary>
        /// Retrieves an object from the pool.
        /// </summary>
        public GameObject SpawnFromPool(string poolId, Vector3 position, Quaternion rotation)
        {
            if (!poolDictionary.ContainsKey(poolId))
            {
                Debug.LogError($"[ObjectPooler] Pool with ID {poolId} doesn't exist.");
                return null;
            }

            Queue<GameObject> queue = poolDictionary[poolId];
            GameObject objectToSpawn;

            // Simple handling of expansion (Ideally based on memory bounds)
            if (queue.Count == 0)
            {
                Debug.LogWarning($"[ObjectPooler] Expanding pool {poolId} at runtime.");
                PoolConfig config = poolConfigurations.Find(c => c.PoolId == poolId);
                objectToSpawn = Instantiate(config.Prefab, transform.Find($"{poolId}_Pool"));
            }
            else
            {
                objectToSpawn = queue.Dequeue();
            }

            objectToSpawn.SetActive(true);
            objectToSpawn.transform.position = position;
            objectToSpawn.transform.rotation = rotation;

            activeObjectMapping[objectToSpawn] = poolId;

            IPoolable poolableComponent = objectToSpawn.GetComponent<IPoolable>();
            if (poolableComponent != null)
            {
                poolableComponent.OnSpawn();
            }

            queue.Enqueue(objectToSpawn);
            return objectToSpawn;
        }
        
        /// <summary>
        /// Returns an object to the pool (deactivates it).
        /// </summary>
        public void ReturnToPool(GameObject obj)
        {
            if (activeObjectMapping.TryGetValue(obj, out string poolId))
            {
                obj.SetActive(false);
                
                IPoolable poolableComponent = obj.GetComponent<IPoolable>();
                if (poolableComponent != null)
                {
                    poolableComponent.OnDespawn();
                }
            }
            else
            {
                Debug.LogWarning($"[ObjectPooler] Tried to return an untracked object to the pool.");
                Destroy(obj); // Failsafe
            }
        }
    }
}
