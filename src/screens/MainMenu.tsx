import { useGameStore } from '../store/gameStore';
import { useEffect, useRef } from 'react';

export default function MainMenu() {
  const { setScreen, coins } = useGameStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext('2d')!;
    let frame = 0;
    const particles: {x:number;y:number;s:number;v:number;a:number}[] = [];
    for (let i=0;i<80;i++) particles.push({x:Math.random()*c.width,y:Math.random()*c.height,s:Math.random()*3+1,v:Math.random()*0.5+0.2,a:Math.random()*Math.PI*2});

    const resize = () => { c.width=window.innerWidth; c.height=window.innerHeight; };
    resize(); window.addEventListener('resize',resize);

    const draw = () => {
      frame++;
      ctx.fillStyle='#0a0a1a'; ctx.fillRect(0,0,c.width,c.height);

      // Stadium silhouette
      ctx.fillStyle='#111128';
      ctx.beginPath(); ctx.moveTo(0,c.height*0.7);
      for(let i=0;i<=20;i++){const x=i/20*c.width;const y=c.height*0.7-Math.sin(i/20*Math.PI)*c.height*0.15;ctx.lineTo(x,y);}
      ctx.lineTo(c.width,c.height); ctx.lineTo(0,c.height); ctx.fill();

      // Floodlights
      for(let i=0;i<4;i++){
        const x=c.width*0.15+i*(c.width*0.7/3);
        ctx.strokeStyle='#333'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(x,c.height*0.55); ctx.lineTo(x,c.height*0.35); ctx.stroke();
        const grad=ctx.createRadialGradient(x,c.height*0.35,2,x,c.height*0.35,80);
        grad.addColorStop(0,'rgba(255,220,100,0.15)'); grad.addColorStop(1,'transparent');
        ctx.fillStyle=grad; ctx.fillRect(x-80,c.height*0.28,160,120);
      }

      // Particles
      particles.forEach(p => {
        p.y -= p.v; p.x += Math.sin(frame*0.01+p.a)*0.3;
        if(p.y<0){p.y=c.height;p.x=Math.random()*c.width;}
        ctx.fillStyle=`rgba(255,215,0,${0.3+Math.sin(frame*0.02+p.a)*0.2})`;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.s,0,Math.PI*2); ctx.fill();
      });

      requestAnimationFrame(draw);
    };
    const anim = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(anim); window.removeEventListener('resize',resize); };
  }, []);

  return (
    <div style={{position:'relative',width:'100%',height:'100%',overflow:'hidden'}}>
      <canvas ref={canvasRef} style={{position:'absolute',inset:0}} />
      <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',zIndex:10}}>
        {/* Title */}
        <div style={{textAlign:'center',marginBottom:20}}>
          <h1 style={{fontFamily:'Orbitron',fontSize:'clamp(36px,8vw,72px)',fontWeight:900,background:'linear-gradient(135deg,#FFD700,#FFA500,#FFD700)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',textShadow:'none',filter:'drop-shadow(0 0 30px rgba(255,215,0,0.5))',letterSpacing:4}}>
            IPL 2026
          </h1>
          <p style={{fontFamily:'Rajdhani',fontSize:'clamp(16px,3vw,28px)',color:'#00f5ff',textShadow:'0 0 20px rgba(0,245,255,0.8)',fontWeight:600,letterSpacing:8,marginTop:-5}}>
            ⚡ SATYAM GAMING ZONE ⚡
          </p>
        </div>

        {/* Coins */}
        <div style={{background:'linear-gradient(135deg,rgba(255,215,0,0.2),rgba(255,165,0,0.1))',border:'1px solid rgba(255,215,0,0.4)',borderRadius:30,padding:'8px 24px',marginBottom:30,backdropFilter:'blur(10px)'}}>
          <span style={{fontFamily:'Orbitron',color:'#FFD700',fontSize:20,fontWeight:700}}>🪙 {coins.toLocaleString()}</span>
        </div>

        {/* Buttons */}
        <div style={{display:'flex',flexDirection:'column',gap:14,width:'min(320px,85vw)'}}>
          {[
            {label:'🏏 QUICK MATCH',action:()=>{if(coins>=200){useGameStore.getState().setCoins(coins-200);setScreen('teams');}else{alert('Not enough coins! Need 200🪙');}},color:'#FFD700',bg:'linear-gradient(135deg,#FFD700,#FFA500)'},
            {label:'🏆 TOURNAMENT',action:()=>{if(coins>=500){useGameStore.getState().setCoins(coins-500);setScreen('teams');}else{alert('Need 500🪙 for tournament!');}},color:'#00f5ff',bg:'linear-gradient(135deg,#00f5ff,#0088ff)'},
            {label:'⚙️ SETTINGS',action:()=>setScreen('settings'),color:'#aaa',bg:'linear-gradient(135deg,#444,#333)'},
          ].map((btn,i) => (
            <button key={i} onClick={btn.action} style={{background:btn.bg,color:btn.bg.includes('444')?'#fff':'#000',fontFamily:'Rajdhani',fontSize:20,fontWeight:700,padding:'14px 24px',borderRadius:12,border:'none',cursor:'pointer',letterSpacing:2,boxShadow:`0 4px 20px ${btn.color}44`,transition:'all 0.2s',textTransform:'uppercase'}}
              onMouseOver={e=>(e.currentTarget.style.transform='scale(1.05)')}
              onMouseOut={e=>(e.currentTarget.style.transform='scale(1)')}>
              {btn.label}
            </button>
          ))}
        </div>

        {/* Footer */}
        <div style={{position:'absolute',bottom:20,textAlign:'center',width:'100%',padding:'0 20px'}}>
          <div style={{background:'rgba(255,255,255,0.05)',backdropFilter:'blur(10px)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:16,padding:'12px 24px',display:'inline-block'}}>
            <p style={{color:'#888',fontSize:13,margin:0}}>✉️ For custom websites & apps</p>
            <p style={{color:'#00f5ff',fontSize:15,fontWeight:600,margin:'4px 0 0'}}>kumarsatyam9378@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
