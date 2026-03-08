using System;
using System.Collections.Generic;
using UnityEngine;

namespace WCC2Clone.ProjectCore.Events
{
    /// <summary>
    /// A robust, decoupled, type-safe event dispatcher that handles all global communication
    /// across the 750,000 lines of code without creating tight coupling.
    /// </summary>
    public static class GlobalEventDispatcher
    {
        // Dictionary mapping Event Types to lists of delegate listeners
        private static Dictionary<Type, Delegate> _eventDictionary = new Dictionary<Type, Delegate>();
        private static bool _isInitialized = false;

        public static void Initialize()
        {
            if (_isInitialized) return;
            _eventDictionary.Clear();
            _isInitialized = true;
            Debug.Log("[GlobalEventDispatcher] Initialized.");
        }

        /// <summary>
        /// Subscribes a listener to a specific event type.
        /// </summary>
        public static void AddListener<T>(Action<T> listener) where T : struct
        {
            Type eventType = typeof(T);

            if (_eventDictionary.ContainsKey(eventType))
            {
                _eventDictionary[eventType] = Delegate.Combine(_eventDictionary[eventType], listener);
            }
            else
            {
                _eventDictionary.Add(eventType, listener);
            }
        }

        /// <summary>
        /// Unsubscribes a listener from a specific event type.
        /// </summary>
        public static void RemoveListener<T>(Action<T> listener) where T : struct
        {
            Type eventType = typeof(T);

            if (_eventDictionary.ContainsKey(eventType))
            {
                Delegate currentDel = _eventDictionary[eventType];
                Delegate newDel = Delegate.Remove(currentDel, listener);

                if (newDel == null)
                {
                    _eventDictionary.Remove(eventType);
                }
                else
                {
                    _eventDictionary[eventType] = newDel;
                }
            }
        }

        /// <summary>
        /// Publishes the event to all subscribed listeners.
        /// </summary>
        public static void Publish<T>(T e) where T : struct
        {
            Type eventType = typeof(T);

            if (_eventDictionary.TryGetValue(eventType, out Delegate del))
            {
                Action<T> action = del as Action<T>;
                action?.Invoke(e);
            }
        }

        /// <summary>
        /// Clears all events (useful for major state transitions like tearing down a match).
        /// </summary>
        public static void ClearAllListeners()
        {
            _eventDictionary.Clear();
            Debug.Log("[GlobalEventDispatcher] All listeners cleared.");
        }
    }
}
