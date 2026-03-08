using System;
using System.IO;
using UnityEngine;

namespace WCC2Clone.ProjectCore.AppManagement
{
    /// <summary>
    /// Master manager for File I/O for saving locally. Handles User data, career states, in-progress matches.
    /// Uses basic JSON currently, easily swapped for AES encryption layer via interfaces.
    /// </summary>
    public static class SaveGameManager
    {
        private static string BaseSavePath => Application.persistentDataPath;
        private const string PROFILE_FILE = "profile.dat";
        private const string CAREER_FILE = "career_save.dat";

        public static void Initialize()
        {
            Debug.Log($"[SaveGameManager] Initialized. Save path: {BaseSavePath}");
        }

        public static void SaveData<T>(string filename, T data)
        {
            try
            {
                string json = JsonUtility.ToJson(data, true);
                // TODO: Add AES encryption here before writing
                string path = Path.Combine(BaseSavePath, filename);
                File.WriteAllText(path, json);
                Debug.Log($"[SaveGameManager] Saved data to {filename}");
            }
            catch (Exception ex)
            {
                Debug.LogError($"[SaveGameManager] Failed to save {filename}. Error: {ex.Message}");
            }
        }

        public static T LoadData<T>(string filename) where T : new()
        {
            string path = Path.Combine(BaseSavePath, filename);
            if (!File.Exists(path))
            {
                Debug.Log($"[SaveGameManager] File {filename} not found, generating Default {typeof(T).Name}");
                return new T(); // Return defaults
            }

            try
            {
                string json = File.ReadAllText(path);
                // TODO: Add AES decryption here
                return JsonUtility.FromJson<T>(json);
            }
            catch (Exception ex)
            {
                Debug.LogError($"[SaveGameManager] Failed to load {filename}. Data corrupted. Error: {ex.Message}");
                // In production, trigger a recovery flow here.
                return new T();
            }
        }
    }
}
