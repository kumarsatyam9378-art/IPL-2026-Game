using UnityEngine;
using UnityEngine.UI;
using WCC2Clone.ProjectCore.Events;
using TMPro;

namespace WCC2Clone.UI.InGame
{
    /// <summary>
    /// Governs the transient HUD overlays (minimap, speed gun, radar).
    /// Entirely decoupled from the MatchController -> Only reads Events!
    /// </summary>
    public class HUD_Controller : MonoBehaviour
    {
        [Header("HUD Elements")]
        [SerializeField] private TextMeshProUGUI _speedGunText;
        [SerializeField] private Animator _hudAnimator;
        [SerializeField] private GameObject _drsPromptPanel;
        
        private void OnEnable()
        {
            GlobalEventDispatcher.AddListener<BallBowledEvent>(OnBallBowled);
            // GlobalEventDispatcher.AddListener<UmpireDecisionEvent>(OnUmpireDecision);
        }

        private void OnDisable()
        {
            GlobalEventDispatcher.RemoveListener<BallBowledEvent>(OnBallBowled);
        }

        private void OnBallBowled(BallBowledEvent e)
        {
            // KMPH to MPH conversion display option checked via SettingsManager (omitted for brevity)
            _speedGunText.text = $"{Mathf.RoundToInt(e.SpeedKmph)} KMPH";
            
            // Trigger UI slide-in for speed
            _hudAnimator.SetTrigger("ShowSpeed");
        }

        // private void OnUmpireDecision(UmpireDecisionEvent e)
        // {
        //      if (e.IsTightCall) _drsPromptPanel.SetActive(true);
        // }
    }
}
