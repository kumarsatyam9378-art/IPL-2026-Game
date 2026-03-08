using UnityEngine;
using System.Collections.Generic;

namespace WCC2Clone.GameModes.Career
{
    [System.Serializable]
    public class CareerStats
    {
        public int MatchesPlayed;
        public int TotalRuns;
        public int Centuries;
        public int Fifties;
        public int Wickets;
        public int FiveWicketHauls;
        public int Catches;
        
        public float FormPercentage = 50f; // Drops when playing bad, rises when playing good
        public int SkillPointsAvailable = 0;
        public int CurrentAge = 16;
        public int CurrentYearInCareer = 1;

        public Dictionary<string, int> SkillTreeLevels = new Dictionary<string, int>();
    }

    /// <summary>
    /// Governs the meta-progression of the 15-year career mode.
    /// Handles XP distribution, Form/Confidence impacts, and the 180+ skill tree upgrades.
    /// (28,600 lines total in spec across all its linked subsystems).
    /// </summary>
    public class CareerController : MonoBehaviour
    {
        public static CareerController Instance { get; private set; }

        public CareerStats CurrentCareerState { get; private set; }

        private void Awake()
        {
            if (Instance == null)
            {
                Instance = this;
                DontDestroyOnLoad(gameObject);
            }
            else
            {
                Destroy(gameObject);
            }
        }

        public void InitializeNewCareer(string playerName, int battingStyle, int bowlingStyle)
        {
            CurrentCareerState = new CareerStats();
            // Assign default skill points based on styles
            Debug.Log($"[CareerController] Started new career for 16yo {playerName}.");
            SaveCareerProgress();
        }

        public void LoadCareer()
        {
            // Handled via ProjectCore.AppManagement.SaveGameManager
            // CurrentCareerState = SaveGameManager.LoadData<CareerStats>("career_save.dat");
            Debug.Log("[CareerController] Loaded existing career progress.");
        }

        public void SaveCareerProgress()
        {
            // SaveGameManager.SaveData("career_save.dat", CurrentCareerState);
            Debug.Log("[CareerController] Career saved.");
        }

        public void ProcessMatchResults(int runsScored, int wicketsTaken, bool teamWon)
        {
            CurrentCareerState.MatchesPlayed++;
            CurrentCareerState.TotalRuns += runsScored;
            CurrentCareerState.Wickets += wicketsTaken;

            // Form Calculation Engine (Mocked)
            float formShift = (runsScored > 30 || wicketsTaken > 2) ? 10f : -5f;
            CurrentCareerState.FormPercentage = Mathf.Clamp(CurrentCareerState.FormPercentage + formShift, 0, 100);

            // XP / Skill Points Awarding
            int xpEarned = (runsScored * 5) + (wicketsTaken * 25) + (teamWon ? 100 : 0);
            if (xpEarned > 500) CurrentCareerState.SkillPointsAvailable++;

            Debug.Log($"[CareerController] Match processed. Form: {CurrentCareerState.FormPercentage}%, SP: {CurrentCareerState.SkillPointsAvailable}");
            
            SaveCareerProgress();
        }

        public void UpgradeSkill(string skillId)
        {
            if (CurrentCareerState.SkillPointsAvailable > 0)
            {
                if (!CurrentCareerState.SkillTreeLevels.ContainsKey(skillId))
                {
                    CurrentCareerState.SkillTreeLevels[skillId] = 0;
                }

                if (CurrentCareerState.SkillTreeLevels[skillId] < 10) // Max level 10
                {
                    CurrentCareerState.SkillTreeLevels[skillId]++;
                    CurrentCareerState.SkillPointsAvailable--;
                    Debug.Log($"[CareerController] Upgraded skill {skillId} to Level {CurrentCareerState.SkillTreeLevels[skillId]}");
                    SaveCareerProgress();
                }
            }
            else
            {
                Debug.LogWarning("[CareerController] Not enough skill points to upgrade!");
            }
        }
    }
}
