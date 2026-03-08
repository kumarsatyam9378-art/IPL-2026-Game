using UnityEngine;
using UnityEngine.SceneManagement;
using System;

namespace WCC2Clone.ProjectCore.AppManagement
{
    public enum ApplicationState
    {
        Booting,
        SplashScreens,
        MainMenu,
        LoadingMatch,
        InMatch,
        MatchSummary,
        Paused,
        Background
    }

    /// <summary>
    /// Master state machine for the application. Controls flow between completely different game modes.
    /// </summary>
    public static class ApplicationStateController
    {
        public static ApplicationState CurrentState { get; private set; }
        public static event Action<ApplicationState, ApplicationState> OnStateChanged;

        public static void Initialize()
        {
            CurrentState = ApplicationState.Booting;
            Application.focusChanged += OnFocusChanged;
            Application.quitting += OnApplicationQuit;
            SceneManager.sceneLoaded += OnSceneLoaded;
            
            Debug.Log("[ApplicationStateController] Initialized.");
        }

        public static void ChangeState(ApplicationState newState)
        {
            if (CurrentState == newState) return;

            ApplicationState oldState = CurrentState;
            CurrentState = newState;

            Debug.Log($"[ApplicationStateController] State Changed: {oldState} -> {newState}");

            HandleStateTransition(oldState, newState);
            OnStateChanged?.Invoke(oldState, newState);
        }

        private static void HandleStateTransition(ApplicationState oldState, ApplicationState newState)
        {
            switch (newState)
            {
                case ApplicationState.MainMenu:
                    if (oldState == ApplicationState.Booting || oldState == ApplicationState.MatchSummary)
                    {
                        SceneManager.LoadSceneAsync("MainMenuScene"); // Assuming scene name
                    }
                    break;
                case ApplicationState.LoadingMatch:
                    // Trigger Loading Screen UI
                    break;
                case ApplicationState.InMatch:
                    // Ensure MatchController takes over
                    break;
            }
        }

        private static void OnFocusChanged(bool hasFocus)
        {
            if (!hasFocus && CurrentState == ApplicationState.InMatch)
            {
                ChangeState(ApplicationState.Paused);
            }
        }

        private static void OnSceneLoaded(Scene scene, LoadSceneMode mode)
        {
            Debug.Log($"[ApplicationStateController] Scene Loaded: {scene.name}");
        }

        private static void OnApplicationQuit()
        {
            Debug.Log("[ApplicationStateController] Application Quitting cleanly.");
            // Trigger auto-saves here
        }
    }
}
