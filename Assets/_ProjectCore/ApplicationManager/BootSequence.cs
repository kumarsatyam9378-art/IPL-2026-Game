using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.SceneManagement;

namespace WCC2Clone.ProjectCore.AppManagement
{
    /// <summary>
    /// Handles the absolutely critical startup sequence of the entire game.
    /// Initializes all managers, loads save data, and transitions to main menu.
    /// </summary>
    public class BootSequence : MonoBehaviour
    {
        public static BootSequence Instance { get; private set; }

        [Header("Boot Configuration")]
        [SerializeField] private bool skipSplashScreens = false;
        [SerializeField] private float splashScreenDuration = 2.5f;

        private void Awake()
        {
            if (Instance == null)
            {
                Instance = this;
                DontDestroyOnLoad(gameObject);
                StartCoroutine(ExecuteBootSequence());
            }
            else
            {
                Destroy(gameObject);
            }
        }

        private IEnumerator ExecuteBootSequence()
        {
            Debug.Log("[BootSequence] Commencing WCC2 Clone Boot Sequence...");

            // 1. Initialize Core State
            ApplicationStateController.Initialize();
            yield return null;

            // 2. Initialize Event System
            WCC2Clone.ProjectCore.Events.GlobalEventDispatcher.Initialize();
            yield return null;

            // 3. Initialize Data Management & Settings
            // SaveGameManager.Initialize();
            // SettingsManager.Initialize();
            yield return null;

            // 4. Authenticate & Cloud Sync (Async)
            // yield return StartCoroutine(CloudSyncManager.AuthenticateUser());

            // 5. Initialize Object Pooling
            // ObjectPooler.Initialize();
            yield return null;

            if (!skipSplashScreens)
            {
                // Play Nextwave / WCC2 Clone Logo Animations
                Debug.Log("[BootSequence] Playing Splash Screens...");
                yield return new WaitForSeconds(splashScreenDuration);
            }

            // 6. Transition to Main Menu
            ApplicationStateController.ChangeState(ApplicationState.MainMenu);
            
            Debug.Log("[BootSequence] Boot complete. Transitioning to Main Menu.");
        }
    }
}
