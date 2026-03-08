using UnityEngine;

namespace WCC2Clone.ProjectCore.AppManagement
{
    [System.Serializable]
    public class SettingsData
    {
        [Header("Audio")]
        public float MasterVolume = 1.0f;
        public float MusicVolume = 0.8f;
        public float SFXVolume = 1.0f;
        public float CommentaryVolume = 1.0f;

        [Header("Graphics")]
        public int GraphicsQualityLevel = 2; // Low, Med, High, Ultra
        public bool EnableShadows = true;
        public bool EnablePostProcessing = true;
        public int TargetFrameRate = 60;

        [Header("Controls")]
        public bool UseSwipeControls = true;
        public float ControlSensitivity = 1.0f;
        public bool VibrateOnEdge = true;
        public bool LeftHandedUI = false;
        
        [Header("Language")]
        public string LanguageCode = "en";
    }

    /// <summary>
    /// Handles user preferences and graphic settings, persisting them on the device.
    /// </summary>
    public static class SettingsManager
    {
        public static SettingsData CurrentSettings { get; private set; }

        public static void Initialize()
        {
            CurrentSettings = SaveGameManager.LoadData<SettingsData>("settings.dat");
            ApplySettings();
            Debug.Log("[SettingsManager] Initialized and Applied.");
        }

        public static void SaveSettings()
        {
            SaveGameManager.SaveData("settings.dat", CurrentSettings);
            ApplySettings();
        }

        private static void ApplySettings()
        {
            // Apply Audio
            AudioListener.volume = CurrentSettings.MasterVolume;
            
            // Apply Graphics
            QualitySettings.SetQualityLevel(CurrentSettings.GraphicsQualityLevel);
            Application.targetFrameRate = CurrentSettings.TargetFrameRate;

            // Trigger event if specific subsystems need to know Language, Layout, etc.
        }
    }
}
