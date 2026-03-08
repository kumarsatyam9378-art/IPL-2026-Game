using UnityEngine;
using UnityEditor;
using System.IO;

public class WCC2ProjectSetup : EditorWindow
{
    [MenuItem("Tools/WCC2 Setup/Generate Project Folder Structure")]
    public static void CreateFolders()
    {
        string[] folders = new string[]
        {
            // Core Systems
            "Assets/_ProjectCore/ApplicationManager",
            "Assets/_ProjectCore/EventSystem",
            "Assets/_ProjectCore/PoolingSystem",
            "Assets/_ProjectCore/DataManagement",
            "Assets/_ProjectCore/LocalizationSystem",
            "Assets/_ProjectCore/LocalizationSystem/Languages",
            "Assets/_ProjectCore/Analytics",
            "Assets/_ProjectCore/NetworkLayer",
            
            // Gameplay Core
            "Assets/_GameplayCore/MatchEngine",
            "Assets/_GameplayCore/BallPhysics",
            "Assets/_GameplayCore/BattingSystem/Shots/Defensive",
            "Assets/_GameplayCore/BattingSystem/Shots/Drives",
            "Assets/_GameplayCore/BattingSystem/Shots/Cuts",
            "Assets/_GameplayCore/BattingSystem/Shots/Pulls",
            "Assets/_GameplayCore/BattingSystem/Shots/Sweeps",
            "Assets/_GameplayCore/BattingSystem/Shots/Flicks",
            "Assets/_GameplayCore/BattingSystem/Shots/Lofted",
            "Assets/_GameplayCore/BattingSystem/Shots/Unorthodox",
            "Assets/_GameplayCore/BattingSystem/Shots/Regional",
            "Assets/_GameplayCore/BowlingSystem/BowlingTypes/Pace",
            "Assets/_GameplayCore/BowlingSystem/BowlingTypes/Spin",
            "Assets/_GameplayCore/BowlingSystem/BowlingTypes/Medium",
            "Assets/_GameplayCore/FieldingSystem",
            "Assets/_GameplayCore/CameraSystem",
            "Assets/_GameplayCore/DRS_System",
            "Assets/_GameplayCore/CommentarySystem/CommentaryDatabase",
            "Assets/_GameplayCore/CommentarySystem/AudioCommentary",
            "Assets/_GameplayCore/WeatherSystem",
            "Assets/_GameplayCore/StadiumSystem",
            "Assets/_GameplayCore/AIPersonality",
            
            // UI/UX
            "Assets/_UI_UX/MainMenu",
            "Assets/_UI_UX/InGameUI",
            "Assets/_UI_UX/TransitionScreens",
            "Assets/_UI_UX/CustomizationUI",
            "Assets/_UI_UX/Popups",
            
            // Game Modes
            "Assets/_Modes/QuickPlay",
            "Assets/_Modes/Tournaments",
            "Assets/_Modes/Career",
            "Assets/_Modes/BlitzMode",
            "Assets/_Modes/GullyCricket",
            "Assets/_Modes/Challenges",
            "Assets/_Modes/Multiplayer",
            
            // Assets
            "Assets/_Models/Characters/PlayerModels/Male_Slim",
            "Assets/_Models/Characters/Faces/Generic",
            "Assets/_Models/Characters/Accessories",
            "Assets/_Models/Equipment/Bats",
            "Assets/_Models/Equipment/Pads",
            "Assets/_Models/Jerseys/International",
            "Assets/_Models/Stadiums",
            "Assets/_Models/Ball",
            "Assets/_Models/Stumps",
            
            // Animations & Audio
            "Assets/_Animations/Batsman/Shots",
            "Assets/_Animations/Bowler/RunUp",
            "Assets/_Animations/Fielding/Catching",
            "Assets/_Audio/SFX/Bat_Sounds",
            "Assets/_Audio/SFX/Ball_Sounds",
            "Assets/_Audio/Ambient",
            "Assets/_Audio/Music",
            
            // Graphics & Data
            "Assets/_Textures/PlayerFaces",
            "Assets/_Textures/Jerseys",
            "Assets/_Shaders",
            "Assets/_VFX/Particles",
            "Assets/_VFX/PostProcessing",
            "Assets/_Data/Players",
            "Assets/_Data/Teams",
            "Assets/_Data/Tournaments",
            
            // Monetization & Cloud
            "Assets/_Monetization/IAP",
            "Assets/_Monetization/Ads",
            "Assets/_Monetization/Currency",
            "Assets/_Monetization/Rewards",
            "Assets/_CloudServices/Firebase",
            "Assets/_CloudServices/PlayServices",
            
            // Build & Config
            "Assets/Plugins/Android",
            "Assets/Plugins/iOS"
        };

        int count = 0;
        foreach (string folder in folders)
        {
            if (!Directory.Exists(folder))
            {
                Directory.CreateDirectory(folder);
                count++;
            }
        }
        
        AssetDatabase.Refresh();
        Debug.Log($"WCC2 Clone setup complete! {count} folders created.");
    }
}
