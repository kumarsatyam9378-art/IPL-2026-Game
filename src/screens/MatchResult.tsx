import { useGameStore } from '../store/gameStore';

export default function MatchResult() {
  const { innings1, innings2, userTeam, resetMatch, coins, setCoins } = useGameStore();
  if (!innings1 || !innings2 || !userTeam) return null;

  const team1Won = innings1.score > innings2.score;
  const tied = innings1.score === innings2.score;
  const winner = team1Won ? innings1.battingTeam : innings2.battingTeam;
  const userWon = winner.id === userTeam.id;
  const margin = team1Won ? `${innings1.score - innings2.score} runs` : `${10 - innings2.wickets} wickets`;

  const handleContinue = () => {
    const reward = userWon ? 500 : tied ? 100 : 50;
    setCoins(coins + reward);
    resetMatch();
  };

  const topBat = [...innings1.batsmen,...innings2.batsmen].sort((a,b)=>b.runs-a.runs)[0];

  return (
    <div style={{width:'100%',height:'100%',background:'linear-gradient(135deg,#0a0a2e,#1a0a3e)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:20}}>
      <h1 style={{fontFamily:'Orbitron',fontSize:32,color:'#FFD700',marginBottom:8}}>
        {tied ? '🤝 MATCH TIED!' : '🏆 MATCH OVER!'}
      </h1>
      {!tied && (
        <p style={{fontFamily:'Rajdhani',fontSize:22,color:userWon?'#4ade80':'#f87171',marginBottom:20}}>
          {winner.name} won by {margin}
        </p>
      )}
      <div style={{display:'flex',gap:30,marginBottom:24}}>
        <div style={{textAlign:'center',background:`${innings1.battingTeam.color}22`,padding:20,borderRadius:16,border:`2px solid ${innings1.battingTeam.color}`}}>
          <div style={{fontSize:30}}>{innings1.battingTeam.logo}</div>
          <div style={{fontFamily:'Orbitron',fontSize:18,color:innings1.battingTeam.color}}>{innings1.battingTeam.short}</div>
          <div style={{fontFamily:'Orbitron',fontSize:30,color:'#fff',marginTop:8}}>{innings1.score}/{innings1.wickets}</div>
          <div style={{color:'#aaa',fontSize:14}}>({Math.floor(innings1.balls/6)}.{innings1.balls%6} ov)</div>
        </div>
        <div style={{textAlign:'center',background:`${innings2.battingTeam.color}22`,padding:20,borderRadius:16,border:`2px solid ${innings2.battingTeam.color}`}}>
          <div style={{fontSize:30}}>{innings2.battingTeam.logo}</div>
          <div style={{fontFamily:'Orbitron',fontSize:18,color:innings2.battingTeam.color}}>{innings2.battingTeam.short}</div>
          <div style={{fontFamily:'Orbitron',fontSize:30,color:'#fff',marginTop:8}}>{innings2.score}/{innings2.wickets}</div>
          <div style={{color:'#aaa',fontSize:14}}>({Math.floor(innings2.balls/6)}.{innings2.balls%6} ov)</div>
        </div>
      </div>
      {topBat && <p style={{color:'#FFD700',fontFamily:'Rajdhani',fontSize:18}}>⭐ MOM: {topBat.player.name} ({topBat.runs} runs)</p>}
      <div style={{background:'rgba(255,215,0,0.1)',border:'1px solid #FFD700',borderRadius:12,padding:16,marginTop:16,textAlign:'center'}}>
        <p style={{color:'#aaa',fontSize:14}}>Coins Earned</p>
        <p style={{fontFamily:'Orbitron',color:'#FFD700',fontSize:28}}>🪙 +{userWon?500:tied?100:50}</p>
      </div>
      <button onClick={handleContinue} style={{marginTop:24,background:'linear-gradient(135deg,#FFD700,#FFA500)',color:'#000',fontFamily:'Orbitron',fontSize:18,fontWeight:700,padding:'14px 48px',borderRadius:12,border:'none',cursor:'pointer'}}>
        CONTINUE →
      </button>
    </div>
  );
}
