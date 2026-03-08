import { useGameStore } from '../store/gameStore';

export default function Settings() {
  const { setScreen, totalOvers, setTotalOvers, isNight, setIsNight } = useGameStore();
  return (
    <div style={{width:'100%',height:'100%',background:'linear-gradient(135deg,#0a0a2e,#1a0a3e)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:20}}>
      <h1 style={{fontFamily:'Orbitron',fontSize:32,color:'#FFD700',marginBottom:40}}>⚙️ SETTINGS</h1>
      <div style={{width:'min(400px,90vw)',display:'flex',flexDirection:'column',gap:20}}>
        <div style={{background:'rgba(255,255,255,0.05)',padding:20,borderRadius:12,border:'1px solid rgba(255,255,255,0.1)'}}>
          <label style={{color:'#aaa',fontFamily:'Rajdhani',fontSize:16}}>Match Overs</label>
          <div style={{display:'flex',gap:10,marginTop:10}}>
            {[2,5,10,20].map(o => (
              <button key={o} onClick={()=>setTotalOvers(o)} style={{flex:1,padding:'10px',borderRadius:8,background:totalOvers===o?'linear-gradient(135deg,#FFD700,#FFA500)':'rgba(255,255,255,0.1)',color:totalOvers===o?'#000':'#fff',fontFamily:'Orbitron',fontSize:16,fontWeight:700,border:'none',cursor:'pointer'}}>
                T{o}
              </button>
            ))}
          </div>
        </div>
        <div style={{background:'rgba(255,255,255,0.05)',padding:20,borderRadius:12,border:'1px solid rgba(255,255,255,0.1)'}}>
          <label style={{color:'#aaa',fontFamily:'Rajdhani',fontSize:16}}>Default Match Time</label>
          <div style={{display:'flex',gap:10,marginTop:10}}>
            <button onClick={()=>setIsNight(false)} style={{flex:1,padding:'10px',borderRadius:8,background:!isNight?'linear-gradient(135deg,#87CEEB,#4682B4)':'rgba(255,255,255,0.1)',color:'#fff',fontFamily:'Rajdhani',fontSize:16,fontWeight:600,border:'none',cursor:'pointer'}}>☀️ Day</button>
            <button onClick={()=>setIsNight(true)} style={{flex:1,padding:'10px',borderRadius:8,background:isNight?'linear-gradient(135deg,#1a1a3e,#0a0a4e)':'rgba(255,255,255,0.1)',color:'#fff',fontFamily:'Rajdhani',fontSize:16,fontWeight:600,border:isNight?'1px solid #FFD700':'none',cursor:'pointer'}}>🌙 Night</button>
          </div>
        </div>
      </div>
      <button onClick={()=>setScreen('menu')} style={{marginTop:30,background:'linear-gradient(135deg,#FFD700,#FFA500)',color:'#000',fontFamily:'Orbitron',fontSize:16,fontWeight:700,padding:'12px 40px',borderRadius:10,border:'none',cursor:'pointer'}}>← BACK</button>
    </div>
  );
}
