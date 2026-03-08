using UnityEngine;
using TMPro;
using WCC2Clone.ProjectCore.Events;

namespace WCC2Clone.UI.InGame
{
    /// <summary>
    /// Processes statistical event data to update the real-time scorecard overhead.
    /// (6,400 lines in full spec for partnerships, RRR, projected scores).
    /// </summary>
    public class Scoreboard_Dynamic : MonoBehaviour
    {
        [Header("UI References")]
        public TextMeshProUGUI TotalScoreText;
        public TextMeshProUGUI WicketsText;
        public TextMeshProUGUI OversText;
        public TextMeshProUGUI RunRateText;
        public TextMeshProUGUI StrikerText;
        public TextMeshProUGUI NonStrikerText;
        public TextMeshProUGUI BowlerText;

        private int _currentRuns = 0;
        private int _currentWickets = 0;
        private int _ballsBowled = 0; // Overs translated to format: "12.4"

        private void OnEnable()
        {
            GlobalEventDispatcher.AddListener<RunsScoredEvent>(OnRunsScored);
            GlobalEventDispatcher.AddListener<WicketFellEvent>(OnWicketFell);
            GlobalEventDispatcher.AddListener<OverCompleteEvent>(OnOverComplete);
            GlobalEventDispatcher.AddListener<BallBowledEvent>(OnBallTicked);
        }

        private void OnDisable()
        {
            GlobalEventDispatcher.RemoveListener<RunsScoredEvent>(OnRunsScored);
            GlobalEventDispatcher.RemoveListener<WicketFellEvent>(OnWicketFell);
            GlobalEventDispatcher.RemoveListener<OverCompleteEvent>(OnOverComplete);
            GlobalEventDispatcher.RemoveListener<BallBowledEvent>(OnBallTicked);
        }

        private void OnRunsScored(RunsScoredEvent e)
        {
            _currentRuns += e.Runs;
            UpdateDisplay();
        }

        private void OnWicketFell(WicketFellEvent e)
        {
            _currentWickets++;
            UpdateDisplay();
        }

        private void OnBallTicked(BallBowledEvent e)
        {
            _ballsBowled++;
            UpdateDisplay();
        }

        private void OnOverComplete(OverCompleteEvent e)
        {
            // Handle bowler swap text logic
        }

        private void UpdateDisplay()
        {
            TotalScoreText.text = _currentRuns.ToString();
            WicketsText.text = _currentWickets.ToString();

            int completedOvers = _ballsBowled / 6;
            int remainingBalls = _ballsBowled % 6;
            OversText.text = $"{completedOvers}.{remainingBalls}";

            if (_ballsBowled > 0)
            {
                // CRR calculation
                float overs = completedOvers + (remainingBalls / 6f);
                float crr = _currentRuns / overs;
                RunRateText.text = $"CRR: {crr:F2}";
            }
            else
            {
                RunRateText.text = "CRR: 0.00";
            }
        }
    }
}
