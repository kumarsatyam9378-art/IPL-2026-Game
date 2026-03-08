import { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { ALL_TEAMS, Team } from '../data/teams';

export default function TeamSelect() {
  const { setScreen, setUserTeam, setOppTeam } = useGameStore();
  const [step, setStep] = useState<'user'|'opp'>('user');
  const [selectedTeam, setSelectedTeam] = useState<Team|null>(null);

  const handleSelect = (team: Team) => {
    if (step === 'user') {
      setUserTeam(team);
      setSelectedTeam(team);
      setStep('opp');
    } else {
      setOppTeam(team);
      setScreen('toss');
    }
  };

  return (
    <div style={{width:'100%',height:'100%',background:'linear-gradient(135deg,#0a0a2e,#1a0a3e)',display:'flex',flexDirection:'column',alignItems:'center',overflow:'auto'}}>
      <div style={{padding:'30px 20px',textAlign:'center',width:'100%',maxWidth:900}}>
        <h1 style={{fontFamily:'Orbitron',fontSize:28,color:'#FFD700',marginBottom:5}}>
          {step === 'user' ? '🏏 SELECT YOUR TEAM' : '⚔️ SELECT OPPONENT'}
        </h1>
        {step === 'opp' && selectedTeam && (
          <p style={{color:'#00f5ff',fontSize:16,fontFamily:'Rajdhani'}}>Your team: {selectedTeam.name}</p>
        )}

        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))',gap:14,marginTop:24}}>
          {ALL_TEAMS.filter(t => step === 'opp' ? t.id !== selectedTeam?.id : true).map(team => (
            <button key={team.id} onClick={() => handleSelect(team)}
              style={{background:`linear-gradient(135deg,${team.color}33,${team.color}11)`,border:`2px solid ${team.color}88`,borderRadius:16,padding:16,cursor:'pointer',transition:'all 0.2s',textAlign:'center'}}
              onMouseOver={e => { e.currentTarget.style.transform='scale(1.05)'; e.currentTarget.style.borderColor=team.color; }}
              onMouseOut={e => { e.currentTarget.style.transform='scale(1)'; e.currentTarget.style.borderColor=team.color+'88'; }}>
              <div style={{fontSize:36,marginBottom:8}}>{team.logo}</div>
              <div style={{fontFamily:'Orbitron',fontSize:22,fontWeight:900,color:team.color}}>{team.short}</div>
              <div style={{fontFamily:'Rajdhani',fontSize:12,color:'#aaa',marginTop:4}}>{team.name}</div>
              <div style={{display:'flex',gap:4,justifyContent:'center',marginTop:8,flexWrap:'wrap'}}>
                {team.players.slice(0,3).map((p,i) => (
                  <span key={i} style={{fontSize:9,color:'#888',background:'rgba(255,255,255,0.05)',padding:'2px 6px',borderRadius:8}}>{p.name.split(' ').pop()}</span>
                ))}
              </div>
            </button>
          ))}
        </div>

        <button onClick={() => step === 'opp' ? setStep('user') : setScreen('menu')}
          style={{marginTop:24,background:'rgba(255,255,255,0.1)',color:'#aaa',fontFamily:'Rajdhani',fontSize:16,padding:'10px 30px',borderRadius:10,border:'1px solid rgba(255,255,255,0.1)'}}>
          ← BACK
        </button>
      </div>
    </div>
  );
}
