import { useState } from 'react';
import { useGameStore } from '../store/gameStore';

export default function TossScreen() {
  const { userTeam, oppTeam, setScreen, setTossWinner, setUserChoice, startInnings, setIsNight, isNight } = useGameStore();
  const [phase, setPhase] = useState<'daynight'|'call'|'flipping'|'result'|'choose'>('daynight');
  const [coinAngle, setCoinAngle] = useState(0);
  const [tossResult, setTossResult] = useState('');
  const [userWon, setUserWon] = useState(false);

  if (!userTeam || !oppTeam) return null;

  const flipCoin = (call: string) => {
    setPhase('flipping');
    let angle = 0;
    const result = Math.random() > 0.5 ? 'Heads' : 'Tails';
    const interval = setInterval(() => {
      angle += 30;
      setCoinAngle(angle);
      if (angle >= 720) {
        clearInterval(interval);
        setTossResult(result);
        const won = call === result;
        setUserWon(won);
        setTossWinner(won ? 'user' : 'opp');
        setPhase('result');
        if (!won) {
          setTimeout(() => {
            const aiChoice = Math.random() > 0.5 ? 'bat' : 'bowl';
            setUserChoice(aiChoice === 'bat' ? 'bowl' : 'bat');
            startInnings();
            setScreen('match');
          }, 2500);
        }
      }
    }, 50);
  };

  const choose = (choice: string) => {
    setUserChoice(choice);
    startInnings();
    setScreen('match');
  };

  return (
    <div style={{width:'100%',height:'100%',background:'linear-gradient(135deg,#0a0a2e,#1a0a3e)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
      {/* Teams */}
      <div style={{display:'flex',alignItems:'center',gap:30,marginBottom:30}}>
        <div style={{textAlign:'center'}}>
          <div style={{fontSize:40}}>{userTeam.logo}</div>
          <div style={{fontFamily:'Orbitron',fontSize:24,color:userTeam.color,fontWeight:900}}>{userTeam.short}</div>
        </div>
        <div style={{fontFamily:'Orbitron',fontSize:20,color:'#FFD700'}}>VS</div>
        <div style={{textAlign:'center'}}>
          <div style={{fontSize:40}}>{oppTeam.logo}</div>
          <div style={{fontFamily:'Orbitron',fontSize:24,color:oppTeam.color,fontWeight:900}}>{oppTeam.short}</div>
        </div>
      </div>

      {phase === 'daynight' && (
        <div style={{textAlign:'center'}}>
          <h2 style={{fontFamily:'Rajdhani',color:'#FFD700',fontSize:24,marginBottom:20}}>Choose Match Time</h2>
          <div style={{display:'flex',gap:20}}>
            <button onClick={() => {setIsNight(false);setPhase('call');}} style={{padding:'20px 40px',borderRadius:16,background:'linear-gradient(135deg,#87CEEB,#4682B4)',color:'#fff',fontFamily:'Orbitron',fontSize:18,fontWeight:700,border:'none',cursor:'pointer'}}>
              ☀️ DAY
            </button>
            <button onClick={() => {setIsNight(true);setPhase('call');}} style={{padding:'20px 40px',borderRadius:16,background:'linear-gradient(135deg,#1a1a3e,#0a0a2e)',color:'#fff',fontFamily:'Orbitron',fontSize:18,fontWeight:700,border:'2px solid #FFD700',cursor:'pointer'}}>
              🌙 NIGHT
            </button>
          </div>
        </div>
      )}

      {phase === 'call' && (
        <div style={{textAlign:'center'}}>
          <h2 style={{fontFamily:'Rajdhani',color:'#FFD700',fontSize:28,marginBottom:8}}>🪙 TOSS TIME!</h2>
          <p style={{color:'#aaa',marginBottom:24,fontFamily:'Rajdhani',fontSize:16}}>Call Heads or Tails</p>
          <div style={{display:'flex',gap:20}}>
            <button onClick={()=>flipCoin('Heads')} style={{padding:'20px 40px',borderRadius:16,background:'linear-gradient(135deg,#FFD700,#FFA500)',color:'#000',fontFamily:'Orbitron',fontSize:18,fontWeight:700,border:'none',cursor:'pointer'}}>
              👑 HEADS
            </button>
            <button onClick={()=>flipCoin('Tails')} style={{padding:'20px 40px',borderRadius:16,background:'linear-gradient(135deg,#C0C0C0,#808080)',color:'#000',fontFamily:'Orbitron',fontSize:18,fontWeight:700,border:'none',cursor:'pointer'}}>
              🦅 TAILS
            </button>
          </div>
        </div>
      )}

      {phase === 'flipping' && (
        <div style={{textAlign:'center'}}>
          <div style={{fontSize:80,transform:`rotateX(${coinAngle}deg)`,transition:'transform 0.05s',display:'inline-block'}}>🪙</div>
          <p style={{fontFamily:'Rajdhani',color:'#FFD700',fontSize:24,marginTop:16}}>Flipping...</p>
        </div>
      )}

      {phase === 'result' && (
        <div style={{textAlign:'center'}}>
          <div style={{fontSize:60,marginBottom:16}}>🪙</div>
          <h2 style={{fontFamily:'Orbitron',color:'#FFD700',fontSize:28}}>{tossResult}!</h2>
          <p style={{fontFamily:'Rajdhani',fontSize:22,color:userWon?'#4ade80':'#f87171',marginTop:8}}>
            {userWon ? `${userTeam.short} won the toss!` : `${oppTeam.short} won the toss!`}
          </p>
          {!userWon && <p style={{color:'#aaa',marginTop:12,fontFamily:'Rajdhani'}}>Opponent is choosing...</p>}
        </div>
      )}

      {phase === 'result' && userWon && (
        <div style={{marginTop:24,display:'flex',gap:20}}>
          <button onClick={()=>choose('bat')} style={{padding:'16px 36px',borderRadius:12,background:'linear-gradient(135deg,#4ade80,#22c55e)',color:'#000',fontFamily:'Orbitron',fontSize:16,fontWeight:700,border:'none',cursor:'pointer'}}>
            🏏 BAT FIRST
          </button>
          <button onClick={()=>choose('bowl')} style={{padding:'16px 36px',borderRadius:12,background:'linear-gradient(135deg,#f87171,#ef4444)',color:'#fff',fontFamily:'Orbitron',fontSize:16,fontWeight:700,border:'none',cursor:'pointer'}}>
            🎯 BOWL FIRST
          </button>
        </div>
      )}

      <div style={{position:'absolute',top:10,left:10,background:'rgba(0,0,0,0.5)',padding:'4px 12px',borderRadius:8}}>
        <span style={{color:'#aaa',fontSize:12}}>{isNight ? '🌙 Night' : '☀️ Day'} Match</span>
      </div>
    </div>
  );
}
