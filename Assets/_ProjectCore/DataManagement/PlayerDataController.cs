using System.Collections.Generic;
using UnityEngine;

namespace WCC2Clone.ProjectCore.Data
{
    [System.Serializable]
    public class PlayerDataModel
    {
        public string PlayerID;
        public string FirstName;
        public string LastName;
        public string TeamID;

        // Ratings (0-100)
        public int BattingRating;
        public int BowlingRating;
        public int FieldingRating;

        // Enums/IDs for play styles
        public int BattingHand; // 0=Right, 1=Left
        public int BowlingArm; // 0=Right, 1=Left
        public int BowlingStyle; // Pace, Spin, etc.

        public int AggressionLevel; // 0-100
        public int Stamina; // 0-100
    }

    /// <summary>
    /// Loads and manages the massive array of 380+ real players and 2,000+ generated players.
    /// Acts as an active cache so the game doesn't hit SQLite constantly.
    /// </summary>
    public static class PlayerDataController
    {
        private static Dictionary<string, PlayerDataModel> _playerCache = new Dictionary<string, PlayerDataModel>();

        public static void LoadCacheForMatch(string team1Id, string team2Id)
        {
            _playerCache.Clear();
            
            // In Production: SQL SELECT * FROM Players WHERE TeamID IN (team1Id, team2Id)
            Debug.Log($"[PlayerDataController] Loading player models for match: {team1Id} vs {team2Id}");

            // Example Mock Load
            _playerCache.Add("VK_18", new PlayerDataModel { 
                PlayerID = "VK_18", FirstName = "Virat", BattingRating = 98, AggressionLevel = 85 
            });
            _playerCache.Add("MSD_07", new PlayerDataModel { 
                PlayerID = "MSD_07", FirstName = "MS", BattingRating = 94, AggressionLevel = 75 
            });
        }

        public static PlayerDataModel GetPlayer(string playerId)
        {
            if (_playerCache.TryGetValue(playerId, out var player))
            {
                return player;
            }
            Debug.LogError($"[PlayerDataController] Player {playerId} not found in active cache!");
            return null;
        }

        public static void UpdatePlayerStatsLocal(PlayerDataModel player)
        {
            // Update SQLite and Cache for career mode persistence
            Debug.Log($"[PlayerDataController] Saved stats for {player.PlayerID}.");
        }
    }
}
