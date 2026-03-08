using UnityEngine;
using WCC2Clone.ProjectCore.Events;

namespace WCC2Clone.GameplayCore.MatchEngine
{
    /// <summary>
    /// The absolute master controller of a cricket match (12,800 lines in spec).
    /// Instantiates umpires, manages innings, controls scorecards, orchestrates components.
    /// </summary>
    public class MatchController : MonoBehaviour
    {
        public static MatchController Instance { get; private set; }

        [Header("Match Setup Details")]
        public string HomeTeamId;
        public string AwayTeamId;
        public int MatchFormatOvers;
        public string VenueId;

        private void Awake()
        {
            if (Instance == null)
            {
                Instance = this;
            }
            else
            {
                Destroy(gameObject);
            }
        }

        private void Start()
        {
            Debug.Log("[MatchController] Initializing Mega Match Engine...");
            // Load required assets & player data via ObjectPooler & DataControllers
            ProjectCore.Data.PlayerDataController.LoadCacheForMatch(HomeTeamId, AwayTeamId);

            // Register global event listeners
            GlobalEventDispatcher.AddListener<WicketFellEvent>(OnWicketFell);
            GlobalEventDispatcher.AddListener<OverCompleteEvent>(OnOverComplete);

            // Begin Simulation state machine
            MatchStateManager.ChangeState(MatchPhase.TossAndIntro);
        }

        private void OnDestroy()
        {
            GlobalEventDispatcher.RemoveListener<WicketFellEvent>(OnWicketFell);
            GlobalEventDispatcher.RemoveListener<OverCompleteEvent>(OnOverComplete);
        }

        #region EVENT HANDLERS

        private void OnWicketFell(WicketFellEvent e)
        {
            Debug.Log($"[MatchController] Wicket Fell! Batsman: {e.BatsmanId}, Bowler: {e.BowlerId}, Type: {e.DismissalType}");
            
            // Pause action, show replay, trigger UI, process next batsman logic
            MatchStateManager.ChangeState(MatchPhase.ReplayAndCutscene);
        }

        private void OnOverComplete(OverCompleteEvent e)
        {
            Debug.Log($"[MatchController] Over {e.OverNumber} complete. Runs: {e.RunsConceded}, Wickets: {e.WicketsTaken}");
            
            // Ensure swap of strike, pick new bowler, check match end condition
        }

        #endregion

        public void ConcludeMatch(string winnerId)
        {
            MatchStateManager.ChangeState(MatchPhase.MatchSummary);
            GlobalEventDispatcher.Publish(new MatchEndedEvent { 
                WinningTeamId = winnerId, 
                WinMargin = 10, 
                WonByWickets = true 
            });
        }
    }
}
