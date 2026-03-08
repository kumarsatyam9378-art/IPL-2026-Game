using System;
using UnityEngine;

namespace WCC2Clone.GameplayCore.MatchEngine
{
    public enum MatchPhase
    {
        Loading,
        TossAndIntro,
        PreDeliverySetup,     // Batsman stance, Fielders adjusting
        BowlerRunUp,         // Runup animation, pre-release
        BallInMotion,        // Released, calculating trajectory and physics
        ShotPlayed,          // Bat contact
        FieldingAction,      // Ball hit, fielders chasing/catching
        UmpireDecision,      // Out/NotOut evaluation
        ReplayAndCutscene,   // Showing snicko, hawk-eye, celebrations
        InningsBreak,
        MatchSummary
    }

    /// <summary>
    /// Highly segmented state machine (85 states in spec, abstracted here)
    /// to ensure completely deterministic workflow of the 11 fielders + 2 batsmen + ball physics.
    /// </summary>
    public static class MatchStateManager
    {
        public static MatchPhase CurrentPhase { get; private set; }
        public static event Action<MatchPhase, MatchPhase> OnPhaseChanged;

        public static void ChangeState(MatchPhase newPhase)
        {
            if (CurrentPhase == newPhase) return;

            MatchPhase oldPhase = CurrentPhase;
            CurrentPhase = newPhase;

            Debug.Log($"[MatchStateManager] Phase transition: {oldPhase} -> {newPhase}");

            OnPhaseChanged?.Invoke(oldPhase, newPhase);
            RunPhaseLogic(newPhase);
        }

        private static void RunPhaseLogic(MatchPhase phase)
        {
            switch (phase)
            {
                case MatchPhase.PreDeliverySetup:
                    // Reset fielders to origin positions, place batsman
                    break;
                case MatchPhase.BowlerRunUp:
                    // Begin sprint animations, trigger stamina calc
                    break;
                case MatchPhase.BallInMotion:
                    // Relinquish exact position control to physics algorithms (Seam, Spin, Bounce classes)
                    break;
                case MatchPhase.InningsBreak:
                    // Process end of innings UI
                    break;
            }
        }
    }
}
