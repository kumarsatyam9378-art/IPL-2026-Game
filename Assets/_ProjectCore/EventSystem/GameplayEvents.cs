using UnityEngine;

namespace WCC2Clone.ProjectCore.Events
{
    // ==============================================
    // CORE MATCH EVENTS
    // ==============================================
    
    public struct MatchStartedEvent
    {
        public int MatchFormatId;
        public string VenueId;
        public string Team1Id;
        public string Team2Id;
    }

    public struct MatchEndedEvent
    {
        public string WinningTeamId;
        public int WinMargin;
        public bool WonByWickets;
    }

    public struct InningsStartedEvent
    {
        public int InningsNumber;
        public string BattingTeamId;
        public string BowlingTeamId;
        public int TargetScore;
    }

    // ==============================================
    // OVER & BALL EVENTS
    // ==============================================

    public struct OverStartedEvent
    {
        public int OverNumber;
        public string BowlerId;
    }

    public struct OverCompleteEvent
    {
        public int OverNumber;
        public int RunsConceded;
        public int WicketsTaken;
    }

    public struct BallBowledEvent
    {
        public float SpeedKmph;
        public int BowlingType; // Enum/Int ID for variation
        public Vector3 PitchLocation;
    }

    public struct BatCollisionEvent
    {
        public bool IsEdge;
        public float TimingAccuracy; // -1 to 1
        public Vector3 ContactPoint;
        public int ShotType;
    }

    // ==============================================
    // SCORING & WICKET EVENTS
    // ==============================================

    public struct RunsScoredEvent
    {
        public int Runs;
        public bool IsBoundary;
        public bool IsSix;
        public bool IsExtras;
    }

    public struct WicketFellEvent
    {
        public int DismissalType; // Bowled, Caught, LBW, etc.
        public string BatsmanId;
        public string BowlerId;
        public string FielderId; // Nullable equivalent
    }

    // ==============================================
    // SYSTEM EVENTS
    // ==============================================

    public struct DRSRequestedEvent
    {
        public string RequestingTeamId;
        public int UmpireOriginalDecision; // Out = 1, NotOut = 0
    }

    public struct WeatherChangedEvent
    {
        public int NewWeatherState;
        public float Intensity;
    }
}
