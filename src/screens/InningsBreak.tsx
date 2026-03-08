import { useGameStore } from '../store/gameStore';

export default function InningsBreak() {
  const { innings1, setScreen, startSecondInnings } = useGameStore();
  if (!innings1) return null;
  const topScorer = [...innings1.batsmen].sort((a,b)=>b.runs-a.runs)[0];
  const topBowler = [...innings1.bowlers].sort((a,b)=>b.wickets-a.wickets||a.runs-b.runs)[0];

  return (
    <div style={{width:'100%',height:'100%',background:'linear-gradient(135deg,#0a0a2e,#1a0a3e)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:20}}>
      <h1 style={{fontFamily:'Orbitron',fontSize:28,color:'#FFD700',marginBottom:8}}>📊 INNINGS BREAK</h1>
      <div style={{background:`linear-gradient(135deg,${innings1.battingTeam.color}33,transparent)`,border:`2px solid ${innings1.battingTeam.color}`,borderRadius:16,padding:24,width:'min(500px,90vw)',marginBottom:20}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
          <div><span style={{fontSize:28}}>{innings1.battingTeam.logo}</span><span style={{fontFamily:'Orbitron',fontSize:20,color:innings1.battingTeam.color,marginLeft:8}}>{innings1.battingTeam.short}</span></div>
          <div style={{fontFamily:'Orbitron',fontSize:36,color:'#fff'}}>{innings1.score}/{innings1.wickets}</div>
          <div style={{fontFamily:'Rajdhani',color:'#aaa',fontSize:16}}>({Math.floor(innings1.balls/6)}.{innings1.balls%6} ov)</div>
        </div>
        <div style={{borderTop:'1px solid rgba(255,255,255,0.1)',paddingTop:12,display:'flex',justifyContent:'space-around'}}>
          <div style={{textAlign:'center'}}><div style={{color:'#aaa',fontSize:12}}>Run Rate</div><div style={{color:'#FFD700',fontFamily:'Orbitron',fontSize:18}}>{innings1.balls>0?(innings1.score/(innings1.balls/6)).toFixed(2):'0.00'}</div></div>
          <div style={{textAlign:'center'}}><div style={{color:'#aaa',fontSize:12}}>Extras</div><div style={{color:'#FFD700',fontFamily:'Orbitron',fontSize:18}}>{innings1.extras}</div></div>
        </div>
      </div>
      {topScorer && <p style={{color:'#4ade80',fontFamily:'Rajdhani',fontSize:16}}>⭐ Top: {topScorer.player.name} - {topScorer.runs}({topScorer.balls})</p>}
      {topBowler && <p style={{color:'#60a5fa',fontFamily:'Rajdhani',fontSize:16}}>🎯 Best: {topBowler.player.name} - {topBowler.wickets}/{topBowler.runs}</p>}
      <div style={{background:'rgba(255,215,0,0.1)',border:'1px solid #FFD700',borderRadius:12,padding:16,marginTop:16,textAlign:'center'}}>
        <p style={{fontFamily:'Rajdhani',color:'#aaa',fontSize:14}}>Target for {innings1.bowlingTeam.short}</p>
        <p style={{fontFamily:'Orbitron',color:'#FFD700',fontSize:36,fontWeight:900}}>{innings1.score + 1}</p>
      </div>
      <button onClick={()=>{startSecondInnings();setScreen('match');}} style={{marginTop:24,background:'linear-gradient(135deg,#4ade80,#22c55e)',color:'#000',fontFamily:'Orbitron',fontSize:18,fontWeight:700,padding:'14px 48px',borderRadius:12,border:'none',cursor:'pointer'}}>
        START 2ND INNINGS →
      </button>
    </div>
  );
}
