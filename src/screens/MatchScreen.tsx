import { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGameStore } from '../store/gameStore';
import * as THREE from 'three';

/* ─── CONSTANTS ─── */
const PITCH_LEN = 20;
const BOUNDARY = 65;
const STUMPS_H = 0.72;

/* ─── FIELD POSITIONS for 9 fielders ─── */
const FIELD_POS: [number, number][] = [
  [-8, 12], [8, 12],         // mid off, mid on
  [-18, 6], [18, 6],         // cover, midwicket
  [-25, -5], [22, -5],       // point, sq leg
  [-12, 30], [12, 30],       // long off, long on
  [0, -8],                   // fine leg
];

/* ─── SHOT DEFINITIONS ─── */
const SHOTS = [
  { name: 'Straight Drive', key: 'W', dir: 0, power: 0.75, loft: 12, risk: 0.15 },
  { name: 'Cover Drive', key: 'A', dir: -40, power: 0.7, loft: 8, risk: 0.18 },
  { name: 'Pull Shot', key: 'D', dir: 50, power: 0.9, loft: 30, risk: 0.35 },
  { name: 'Sweep', key: 'S', dir: 70, power: 0.65, loft: 15, risk: 0.25 },
  { name: 'Lofted Shot', key: 'E', dir: 10, power: 1.0, loft: 45, risk: 0.45 },
  { name: 'Defensive', key: 'Q', dir: 0, power: 0.15, loft: 0, risk: 0.05 },
];

const DELIVERY_TYPES = [
  { name: 'Fast', speed: 1.0, swing: 0, spin: 0 },
  { name: 'Inswing', speed: 0.9, swing: 2.5, spin: 0 },
  { name: 'Outswing', speed: 0.9, swing: -2.5, spin: 0 },
  { name: 'Yorker', speed: 1.05, swing: 0, spin: 0 },
  { name: 'Bouncer', speed: 1.1, swing: 0, spin: 0 },
  { name: 'Off Spin', speed: 0.6, swing: 0, spin: 3 },
  { name: 'Leg Spin', speed: 0.55, swing: 0, spin: -3 },
];

/* ─────────────────────────────────────────────────────── */
/* PROCEDURAL HUMAN MODEL - Looks like real cricket player */
/* ─────────────────────────────────────────────────────── */
function HumanPlayer({ 
  pos, jerseyColor, skinColor = '#c68642', 
  jerseyNumber, isRunning = false, runPhase = 0,
  bowlPhase = 0, isBowling = false,
  batSwing = 0, hasBat = false, hasHelmet = false,
  lookDir = 0, armAction = 'idle'
}: {
  pos: [number, number, number];
  jerseyColor: string;
  skinColor?: string;
  jerseyNumber?: number;
  isRunning?: boolean;
  runPhase?: number;
  bowlPhase?: number;
  isBowling?: boolean;
  batSwing?: number;
  hasBat?: boolean;
  hasHelmet?: boolean;
  lookDir?: number;
  armAction?: string;
}) {
  const legSwing = isRunning ? Math.sin(runPhase * 8) * 0.5 : 0;
  const armSwing = isRunning ? Math.sin(runPhase * 8 + Math.PI) * 0.4 : 0;
  
  // Bowling arm angle
  let bowlArmAngle = 0;
  if (isBowling && bowlPhase > 0) {
    if (bowlPhase < 0.5) bowlArmAngle = bowlPhase * 2 * Math.PI; // wind up
    else bowlArmAngle = Math.PI - (bowlPhase - 0.5) * 2 * Math.PI * 0.5; // release
  }

  return (
    <group position={pos} rotation={[0, lookDir, 0]}>
      {/* Body/Torso - Jersey */}
      <mesh position={[0, 1.05, 0]}>
        <boxGeometry args={[0.4, 0.5, 0.25]} />
        <meshStandardMaterial color={jerseyColor} />
      </mesh>
      
      {/* Jersey number on back */}
      {jerseyNumber && (
        <mesh position={[0, 1.1, -0.13]}>
          <planeGeometry args={[0.15, 0.15]} />
          <meshBasicMaterial color="white" transparent opacity={0.9} />
        </mesh>
      )}
      
      {/* Shoulders */}
      <mesh position={[0, 1.3, 0]}>
        <boxGeometry args={[0.5, 0.08, 0.25]} />
        <meshStandardMaterial color={jerseyColor} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.55, 0]}>
        <sphereGeometry args={[0.13, 12, 12]} />
        <meshStandardMaterial color={skinColor} />
      </mesh>
      
      {/* Hair */}
      <mesh position={[0, 1.65, -0.02]}>
        <sphereGeometry args={[0.12, 8, 8, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Helmet (if batting) */}
      {hasHelmet && (
        <group position={[0, 1.58, 0]}>
          <mesh>
            <sphereGeometry args={[0.15, 12, 12, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
            <meshStandardMaterial color="#2a4a7f" />
          </mesh>
          {/* Face grill */}
          <mesh position={[0, -0.04, 0.12]}>
            <boxGeometry args={[0.18, 0.1, 0.02]} />
            <meshStandardMaterial color="#888" metalness={0.8} />
          </mesh>
        </group>
      )}

      {/* Left Arm */}
      <group position={[-0.28, 1.2, 0]} rotation={[armSwing + (isBowling ? bowlArmAngle * 0.3 : 0), 0, 0]}>
        <mesh position={[0, -0.17, 0]}>
          <boxGeometry args={[0.1, 0.34, 0.1]} />
          <meshStandardMaterial color={skinColor} />
        </mesh>
      </group>
      
      {/* Right Arm (bowling arm / bat arm) */}
      <group position={[0.28, 1.2, 0]} rotation={[
        isBowling ? -bowlArmAngle : (-armSwing + (hasBat ? -batSwing * 1.5 : 0)), 
        0, 
        hasBat ? -batSwing * 0.3 : 0
      ]}>
        <mesh position={[0, -0.17, 0]}>
          <boxGeometry args={[0.1, 0.34, 0.1]} />
          <meshStandardMaterial color={armAction === 'appeal' ? skinColor : skinColor} />
        </mesh>
        
        {/* Cricket bat */}
        {hasBat && (
          <group position={[0.05, -0.35, 0.05]} rotation={[batSwing * 0.5, 0, -0.2]}>
            {/* Handle */}
            <mesh position={[0, -0.05, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.2]} />
              <meshStandardMaterial color="#654321" />
            </mesh>
            {/* Blade */}
            <mesh position={[0, -0.25, 0]}>
              <boxGeometry args={[0.1, 0.3, 0.035]} />
              <meshStandardMaterial color="#deb887" />
            </mesh>
          </group>
        )}
        
        {/* Ball in hand while bowling */}
        {isBowling && bowlPhase > 0 && bowlPhase < 0.6 && (
          <mesh position={[0, -0.37, 0]}>
            <sphereGeometry args={[0.035, 8, 8]} />
            <meshStandardMaterial color="#cc0000" />
          </mesh>
        )}
      </group>

      {/* Pants */}
      <mesh position={[0, 0.65, 0]}>
        <boxGeometry args={[0.35, 0.3, 0.22]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* Left Leg */}
      <group position={[-0.1, 0.4, 0]} rotation={[legSwing, 0, 0]}>
        <mesh position={[0, -0.18, 0]}>
          <boxGeometry args={[0.12, 0.36, 0.12]} />
          <meshStandardMaterial color="white" />
        </mesh>
        {/* Pad */}
        {hasBat && (
          <mesh position={[0, -0.15, 0.08]}>
            <boxGeometry args={[0.13, 0.32, 0.04]} />
            <meshStandardMaterial color="#f0f0f0" />
          </mesh>
        )}
        {/* Shoe */}
        <mesh position={[0, -0.38, 0.04]}>
          <boxGeometry args={[0.11, 0.06, 0.16]} />
          <meshStandardMaterial color="#333" />
        </mesh>
      </group>

      {/* Right Leg */}
      <group position={[0.1, 0.4, 0]} rotation={[-legSwing, 0, 0]}>
        <mesh position={[0, -0.18, 0]}>
          <boxGeometry args={[0.12, 0.36, 0.12]} />
          <meshStandardMaterial color="white" />
        </mesh>
        {hasBat && (
          <mesh position={[0, -0.15, 0.08]}>
            <boxGeometry args={[0.13, 0.32, 0.04]} />
            <meshStandardMaterial color="#f0f0f0" />
          </mesh>
        )}
        <mesh position={[0, -0.38, 0.04]}>
          <boxGeometry args={[0.11, 0.06, 0.16]} />
          <meshStandardMaterial color="#333" />
        </mesh>
      </group>
    </group>
  );
}

/* ─── STUMPS ─── */
function Stumps({ pos }: { pos: [number, number, number] }) {
  return (
    <group position={pos}>
      {[-0.06, 0, 0.06].map((x, i) => (
        <mesh key={i} position={[x, STUMPS_H / 2, 0]}>
          <cylinderGeometry args={[0.012, 0.012, STUMPS_H]} />
          <meshStandardMaterial color="#f5deb3" />
        </mesh>
      ))}
      {[-0.03, 0.03].map((x, i) => (
        <mesh key={`b${i}`} position={[x, STUMPS_H + 0.015, 0]}>
          <boxGeometry args={[0.05, 0.015, 0.012]} />
          <meshStandardMaterial color="#f5deb3" />
        </mesh>
      ))}
    </group>
  );
}

/* ─── CRICKET BALL ─── */
function CricketBall({ pos, visible }: { pos: [number, number, number]; visible: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (ref.current && visible) {
      ref.current.rotation.x += 0.3;
      ref.current.rotation.z += 0.1;
    }
  });
  if (!visible) return null;
  return (
    <mesh ref={ref} position={pos} castShadow>
      <sphereGeometry args={[0.037, 16, 16]} />
      <meshStandardMaterial color="#cc0000" roughness={0.3} />
    </mesh>
  );
}

/* ─── BALL TRAIL ─── */
function BallTrail({ trail }: { trail: [number, number, number][] }) {
  if (trail.length < 2) return null;
  return (
    <>
      {trail.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.015, 6, 6]} />
          <meshBasicMaterial color="#ff4444" transparent opacity={0.6 - i * 0.05} />
        </mesh>
      ))}
    </>
  );
}

/* ─── STADIUM ─── */
function Stadium({ isNight }: { isNight: boolean }) {
  const crowdColors = useMemo(() => {
    const colors: string[] = [];
    const palette = ['#e74c3c', '#3498db', '#2ecc71', '#f1c40f', '#9b59b6', '#e67e22', '#1abc9c', '#fff'];
    for (let i = 0; i < 600; i++) colors.push(palette[Math.floor(Math.random() * palette.length)]);
    return colors;
  }, []);

  return (
    <group>
      {/* Sky dome */}
      <mesh>
        <sphereGeometry args={[200, 32, 32]} />
        <meshBasicMaterial 
          color={isNight ? '#0a0a2e' : '#87ceeb'} 
          side={THREE.BackSide} 
        />
      </mesh>

      {/* Stars at night */}
      {isNight && Array.from({ length: 200 }).map((_, i) => {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI * 0.4;
        const r = 190;
        return (
          <mesh key={i} position={[
            r * Math.sin(phi) * Math.cos(theta),
            r * Math.cos(phi) + 50,
            r * Math.sin(phi) * Math.sin(theta)
          ]}>
            <sphereGeometry args={[0.3 + Math.random() * 0.5, 4, 4]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        );
      })}

      {/* Ground - Outfield */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <circleGeometry args={[BOUNDARY + 5, 64]} />
        <meshStandardMaterial color="#228B22" />
      </mesh>

      {/* Inner circle - slightly different shade */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[30, 64]} />
        <meshStandardMaterial color="#2d9b2d" />
      </mesh>

      {/* Pitch strip */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, PITCH_LEN / 2]} receiveShadow>
        <planeGeometry args={[3, PITCH_LEN + 2]} />
        <meshStandardMaterial color="#c4a56a" />
      </mesh>

      {/* Crease lines */}
      {[0, PITCH_LEN].map((z, i) => (
        <group key={i}>
          {/* Popping crease */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, z + (i === 0 ? 1.22 : -1.22)]}>
            <planeGeometry args={[2.64, 0.03]} />
            <meshBasicMaterial color="white" />
          </mesh>
          {/* Return creases */}
          {[-1.32, 1.32].map((x, j) => (
            <mesh key={j} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.01, z + (i === 0 ? 0.6 : -0.6)]}>
              <planeGeometry args={[0.03, 1.5]} />
              <meshBasicMaterial color="white" />
            </mesh>
          ))}
        </group>
      ))}

      {/* Stumps */}
      <Stumps pos={[0, 0, 0]} />
      <Stumps pos={[0, 0, PITCH_LEN]} />

      {/* Boundary rope */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[BOUNDARY - 0.3, BOUNDARY, 64]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* Stadium stands - 4 sections */}
      {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((angle, si) => {
        const standR = BOUNDARY + 15;
        const cx = Math.sin(angle) * standR;
        const cz = Math.cos(angle) * standR;
        return (
          <group key={si} position={[cx, 0, cz]} rotation={[0, -angle, 0]}>
            {/* Stand structure */}
            {[0, 1, 2, 3].map((tier) => (
              <mesh key={tier} position={[0, 3 + tier * 4, -tier * 2]}>
                <boxGeometry args={[40, 3, 5]} />
                <meshStandardMaterial color={tier % 2 === 0 ? '#4a4a5a' : '#3a3a4a'} />
              </mesh>
            ))}
            {/* Roof */}
            <mesh position={[0, 20, -6]} rotation={[-0.3, 0, 0]}>
              <boxGeometry args={[42, 0.3, 12]} />
              <meshStandardMaterial color="#666" />
            </mesh>
            {/* Crowd dots on each tier */}
            {[0, 1, 2, 3].map((tier) => {
              const baseIdx = si * 150 + tier * 40;
              return Array.from({ length: 35 }).map((_, ci) => {
                const x = -17 + ci * 1;
                const colorIdx = (baseIdx + ci) % crowdColors.length;
                return (
                  <mesh key={`${tier}-${ci}`} position={[x, 4.7 + tier * 4, -tier * 2 + 2]}>
                    <sphereGeometry args={[0.3, 4, 4]} />
                    <meshBasicMaterial color={crowdColors[colorIdx]} />
                  </mesh>
                );
              });
            })}
          </group>
        );
      })}

      {/* Floodlights */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2;
        const r = BOUNDARY + 20;
        const x = Math.sin(angle) * r;
        const z = Math.cos(angle) * r;
        return (
          <group key={i} position={[x, 0, z]}>
            {/* Tower */}
            <mesh position={[0, 18, 0]}>
              <boxGeometry args={[0.8, 36, 0.8]} />
              <meshStandardMaterial color="#555" />
            </mesh>
            {/* Light panel */}
            <mesh position={[0, 37, 0]}>
              <boxGeometry args={[4, 2, 1]} />
              <meshStandardMaterial color="#ddd" emissive={isNight ? '#ffffaa' : '#333'} emissiveIntensity={isNight ? 2 : 0} />
            </mesh>
            {/* Actual light */}
            {isNight && (
              <pointLight position={[0, 36, 0]} intensity={50} distance={120} color="#ffffdd" />
            )}
          </group>
        );
      })}

      {/* Advertising boards around boundary */}
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const r = BOUNDARY + 2;
        const x = Math.sin(angle) * r;
        const z = Math.cos(angle) * r;
        const colors = ['#1a5276', '#922b21', '#196f3d', '#7d3c98', '#b7950b'];
        return (
          <mesh key={i} position={[x, 0.6, z]} rotation={[0, -angle + Math.PI, 0]}>
            <boxGeometry args={[8, 1.2, 0.15]} />
            <meshStandardMaterial color={colors[i % colors.length]} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ─── GAME CAMERA ─── */
function GameCamera({ mode, bowlerZ, ballPos }: {
  mode: 'bowling' | 'batting' | 'result';
  bowlerZ: number;
  ballPos: [number, number, number] | null;
}) {
  const { camera } = useThree();

  useFrame(() => {
    if (mode === 'bowling') {
      // Camera behind bowler, following them
      camera.position.lerp(new THREE.Vector3(0.5, 2.5, bowlerZ + 5), 0.06);
      const lookTarget = new THREE.Vector3(0, 0.7, PITCH_LEN * 0.4);
      const currentLook = new THREE.Vector3();
      camera.getWorldDirection(currentLook);
      camera.lookAt(lookTarget);
    } else if (mode === 'batting') {
      // Camera behind batsman looking at bowler
      camera.position.lerp(new THREE.Vector3(0.3, 1.8, PITCH_LEN + 2), 0.08);
      const bTarget = ballPos 
        ? new THREE.Vector3(ballPos[0], ballPos[1], ballPos[2])
        : new THREE.Vector3(0, 1, PITCH_LEN * 0.3);
      camera.lookAt(bTarget);
    } else {
      // Follow ball after hit
      if (ballPos) {
        const bv = new THREE.Vector3(ballPos[0], ballPos[1], ballPos[2]);
        const camP = bv.clone().add(new THREE.Vector3(3, 8, -5));
        camera.position.lerp(camP, 0.04);
        camera.lookAt(bv);
      }
    }
  });

  return null;
}

/* ─── LIGHTING ─── */
function Lighting({ isNight }: { isNight: boolean }) {
  return (
    <>
      <ambientLight intensity={isNight ? 0.3 : 0.6} color={isNight ? '#aabbff' : '#ffffff'} />
      {!isNight && (
        <directionalLight
          position={[30, 50, 20]}
          intensity={1.5}
          color="#fff8e7"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
      )}
      {isNight && (
        <directionalLight position={[0, 40, 0]} intensity={0.4} color="#aaaaff" />
      )}
      <hemisphereLight args={[isNight ? '#1a1a3e' : '#87ceeb', '#228B22', isNight ? 0.2 : 0.4]} />
    </>
  );
}

/* ════════════════════════════════════════════ */
/* MAIN 3D SCENE - All game logic lives here   */
/* ════════════════════════════════════════════ */
function CricketScene({ 
  isNight, battingTeam, bowlingTeam, selectedShot, selectedDelivery,
  onBowlComplete, onShotResult, triggerRef
}: {
  isNight: boolean;
  battingTeam: { color: string; players: { skinTone: string }[] };
  bowlingTeam: { color: string; players: { skinTone: string }[] };
  selectedShot: number;
  selectedDelivery: number;
  onBowlComplete: () => void;
  onShotResult: (r: { runs: number; isWicket: boolean; shotName: string; type: string }) => void;
  triggerRef: React.MutableRefObject<(() => void) | null>;
}) {
  // Game state refs for animation loop
  const phaseRef = useRef<'idle' | 'runup' | 'bowling' | 'batting' | 'result'>('idle');
  const bowlerZRef = useRef(PITCH_LEN + 18);
  const ballPosRef = useRef<[number, number, number]>([0, 1.8, PITCH_LEN + 1]);
  const ballVisRef = useRef(false);
  const bowlPhaseRef = useRef(0);
  const batSwingRef = useRef(0);
  const runPhaseRef = useRef(0);
  const trailRef = useRef<[number, number, number][]>([]);
  const resultTimerRef = useRef(0);
  const ballVelRef = useRef<[number, number, number]>([0, 0, 0]);
  const camModeRef = useRef<'bowling' | 'batting' | 'result'>('bowling');

  // Render state (updates every frame)
  const [, setTick] = useState(0);

  // Connect trigger
  useEffect(() => {
    triggerRef.current = () => {
      if (phaseRef.current === 'idle') {
        phaseRef.current = 'runup';
        bowlerZRef.current = PITCH_LEN + 18;
        ballVisRef.current = false;
        bowlPhaseRef.current = 0;
        batSwingRef.current = 0;
        trailRef.current = [];
        camModeRef.current = 'bowling';
        resultTimerRef.current = 0;
      }
    };
  }, [triggerRef]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (phaseRef.current === 'runup') {
      // Bowler runs towards crease
      runPhaseRef.current += dt;
      bowlerZRef.current -= dt * 8;

      if (bowlerZRef.current <= PITCH_LEN + 1) {
        bowlerZRef.current = PITCH_LEN + 1;
        phaseRef.current = 'bowling';
        bowlPhaseRef.current = 0;
      }
    }

    if (phaseRef.current === 'bowling') {
      bowlPhaseRef.current += dt * 2.5;

      if (bowlPhaseRef.current >= 0.6 && !ballVisRef.current) {
        // Release ball
        ballVisRef.current = true;
        const del = DELIVERY_TYPES[selectedDelivery] || DELIVERY_TYPES[0];
        const speed = 18 * del.speed;
        ballPosRef.current = [0, 2.0, PITCH_LEN];
        ballVelRef.current = [del.swing * 0.3, 1.5, -speed];
        camModeRef.current = 'batting';
      }

      if (bowlPhaseRef.current >= 1) {
        bowlPhaseRef.current = 1;
      }

      // Ball in flight
      if (ballVisRef.current) {
        const [bx, by, bz] = ballPosRef.current;
        const [vx, vy, vz] = ballVelRef.current;
        const del = DELIVERY_TYPES[selectedDelivery] || DELIVERY_TYPES[0];

        // Gravity
        const newVy = vy - 12 * dt;
        let newBx = bx + vx * dt + del.spin * dt * 0.15;
        let newBy = by + newVy * dt;
        let newBz = bz + vz * dt;
        let newVx = vx;
        let curVy = newVy;
        let newVz = vz;

        // Bounce on pitch
        if (newBy <= 0.04 && curVy < 0) {
          newBy = 0.04;
          curVy = Math.abs(curVy) * 0.55;
          newVx += del.spin * 0.5;
        }

        ballPosRef.current = [newBx, newBy, newBz];
        ballVelRef.current = [newVx, curVy, newVz];

        // Add trail
        if (trailRef.current.length === 0 || 
            Math.abs(trailRef.current[0][2] - newBz) > 0.8) {
          const np: [number, number, number] = [newBx, newBy, newBz];
          trailRef.current = [np, ...trailRef.current].slice(0, 12);
        }

        // Ball reaches batsman
        if (newBz <= 0.5) {
          phaseRef.current = 'batting';
          batSwingRef.current = 0;
        }
      }
    }

    if (phaseRef.current === 'batting') {
      batSwingRef.current += dt * 5;

      if (batSwingRef.current >= 1) {
        // Calculate result
        const shot = SHOTS[selectedShot] || SHOTS[0];
        const batsmanSkill = 70 + Math.random() * 20;
        const bowlerSkill = 65 + Math.random() * 20;
        const luck = Math.random();
        const timing = 0.5 + (batsmanSkill - bowlerSkill) / 200;
        const isWicket = luck < shot.risk * (1 - timing * 0.5);

        let runs = 0;
        let type = 'dot';

        if (!isWicket) {
          const power = shot.power * timing * (0.8 + Math.random() * 0.4);
          if (power > 0.9) { runs = 6; type = 'SIX! 💥'; }
          else if (power > 0.7) { runs = 4; type = 'FOUR! 🏏'; }
          else if (power > 0.5) { runs = Math.random() > 0.5 ? 2 : 3; type = `${runs} runs`; }
          else if (power > 0.25) { runs = 1; type = 'Single'; }
          else { runs = 0; type = 'Dot ball'; }
        } else {
          type = 'OUT! 🔴';
        }

        // Send ball flying based on shot
        const angle = (shot.dir + (Math.random() - 0.5) * 30) * Math.PI / 180;
        const speed = runs >= 4 ? 25 : runs >= 1 ? 15 : 5;
        const loftRad = shot.loft * Math.PI / 180;

        ballVelRef.current = [
          Math.sin(angle) * speed,
          Math.sin(loftRad) * speed * 0.8,
          Math.cos(angle) * speed
        ];

        phaseRef.current = 'result';
        resultTimerRef.current = 0;
        camModeRef.current = 'result';

        onShotResult({ runs, isWicket, shotName: shot.name, type });
      }
    }

    if (phaseRef.current === 'result') {
      resultTimerRef.current += dt;

      // Ball continues flying
      const [bx, by, bz] = ballPosRef.current;
      const [vx, vy, vz] = ballVelRef.current;
      const newVy = vy - 8 * dt;
      let newBy = by + newVy * dt;
      if (newBy < 0.04) { newBy = 0.04; }
      ballPosRef.current = [bx + vx * dt, newBy, bz + vz * dt];
      ballVelRef.current = [vx * 0.98, newBy <= 0.05 ? Math.abs(newVy) * 0.3 : newVy, vz * 0.98];

      if (trailRef.current.length === 0 || 
          Math.abs(trailRef.current[0][2] - ballPosRef.current[2]) > 1) {
        const tp: [number, number, number] = [ballPosRef.current[0], ballPosRef.current[1], ballPosRef.current[2]];
        trailRef.current = [tp, ...trailRef.current].slice(0, 15);
      }

      if (resultTimerRef.current > 2.5) {
        phaseRef.current = 'idle';
        ballVisRef.current = false;
        bowlerZRef.current = PITCH_LEN + 18;
        camModeRef.current = 'bowling';
        trailRef.current = [];
        batSwingRef.current = 0;
        onBowlComplete();
      }
    }

    setTick(t => t + 1);
  });

  const bowlerRunning = phaseRef.current === 'runup';
  const isBowling = phaseRef.current === 'bowling' || (phaseRef.current === 'runup' && bowlerZRef.current < PITCH_LEN + 5);

  return (
    <>
      <Lighting isNight={isNight} />
      <GameCamera 
        mode={camModeRef.current} 
        bowlerZ={bowlerZRef.current}
        ballPos={ballVisRef.current ? ballPosRef.current : null}
      />
      <Stadium isNight={isNight} />

      {/* Bowler */}
      <HumanPlayer
        pos={[0, 0, bowlerZRef.current]}
        jerseyColor={bowlingTeam.color}
        skinColor={bowlingTeam.players[5]?.skinTone || '#c68642'}
        jerseyNumber={10}
        isRunning={bowlerRunning}
        runPhase={runPhaseRef.current}
        isBowling={isBowling}
        bowlPhase={bowlPhaseRef.current}
        lookDir={Math.PI}
      />

      {/* Batsman (at striker end) */}
      <HumanPlayer
        pos={[-0.5, 0, 0.5]}
        jerseyColor={battingTeam.color}
        skinColor={battingTeam.players[0]?.skinTone || '#c68642'}
        jerseyNumber={18}
        hasBat
        hasHelmet
        batSwing={batSwingRef.current}
        lookDir={0}
      />

      {/* Non-striker */}
      <HumanPlayer
        pos={[1.5, 0, PITCH_LEN - 1]}
        jerseyColor={battingTeam.color}
        skinColor={battingTeam.players[1]?.skinTone || '#a67b5b'}
        jerseyNumber={45}
        hasBat
        hasHelmet
        lookDir={Math.PI}
      />

      {/* Wicketkeeper */}
      <HumanPlayer
        pos={[0.3, 0, -2]}
        jerseyColor={bowlingTeam.color}
        skinColor={bowlingTeam.players[4]?.skinTone || '#c68642'}
        hasHelmet
        lookDir={0}
      />

      {/* Umpire at bowler's end */}
      <HumanPlayer
        pos={[-2, 0, PITCH_LEN / 2]}
        jerseyColor="#111111"
        skinColor="#deb887"
        lookDir={0}
      />

      {/* Umpire at square leg */}
      <HumanPlayer
        pos={[15, 0, PITCH_LEN / 2]}
        jerseyColor="#111111"
        skinColor="#d2a679"
        lookDir={-Math.PI / 2}
      />

      {/* 9 Fielders */}
      {FIELD_POS.map((fp, i) => (
        <HumanPlayer
          key={i}
          pos={[fp[0], 0, fp[1]]}
          jerseyColor={bowlingTeam.color}
          skinColor={bowlingTeam.players[i % bowlingTeam.players.length]?.skinTone || '#c68642'}
          jerseyNumber={i + 2}
          lookDir={Math.atan2(-fp[0], PITCH_LEN / 2 - fp[1])}
        />
      ))}

      {/* Cricket Ball */}
      <CricketBall pos={ballPosRef.current} visible={ballVisRef.current} />

      {/* Ball Trail */}
      <BallTrail trail={trailRef.current} />
    </>
  );
}


/* ═══════════════════════════════════════════════════ */
/* MATCH SCREEN - Main component with HUD overlay     */
/* ═══════════════════════════════════════════════════ */
export default function MatchScreen() {
  const store = useGameStore();
  const inn = store.getCurrentInnings();
  const triggerRef = useRef<(() => void) | null>(null);
  const [selectedShot, setSelectedShot] = useState(0);
  const [selectedDelivery, setSelectedDelivery] = useState(0);
  const [overlay, setOverlay] = useState<string | null>(null);
  const [canBowl, setCanBowl] = useState(true);
  const isUserBatting = store.currentInnings === 1 
    ? store.userChoice === 'bat' 
    : store.userChoice !== 'bat';

  const battingTeam = inn ? { 
    color: inn.battingTeam.color, 
    players: inn.battingTeam.players.map(p => ({ skinTone: p.skin }))
  } : { color: '#0066cc', players: [] as { skinTone: string }[] };
  
  const bowlingTeam = inn ? { 
    color: inn.bowlingTeam.color, 
    players: inn.bowlingTeam.players.map(p => ({ skinTone: p.skin }))
  } : { color: '#cc0000', players: [] as { skinTone: string }[] };

  const handleBowl = useCallback(() => {
    if (!canBowl) return;
    setCanBowl(false);

    // AI selects delivery if user is batting
    if (isUserBatting) {
      setSelectedDelivery(Math.floor(Math.random() * DELIVERY_TYPES.length));
    }

    setTimeout(() => {
      triggerRef.current?.();
    }, 100);
  }, [canBowl, isUserBatting]);

  const handleShotResult = useCallback((result: { runs: number; isWicket: boolean; shotName: string; type: string }) => {
    setOverlay(result.type);

    if (result.isWicket) {
      store.addWicket('bowled');
      store.addCommentary(`WICKET! ${result.shotName} attempt goes wrong! OUT!`);
    } else if (result.runs > 0) {
      store.addRuns(result.runs);
      const c = result.runs >= 6 ? `MASSIVE SIX! ${result.shotName}!` 
        : result.runs >= 4 ? `Beautiful ${result.shotName} to the boundary!`
        : `${result.runs} run${result.runs > 1 ? 's' : ''} with a ${result.shotName}`;
      store.addCommentary(c);
    } else {
      store.addRuns(0);
      store.addCommentary('Dot ball. Good bowling!');
    }
  }, [store]);

  const handleBowlComplete = useCallback(() => {
    setOverlay(null);
    const currentInn = store.getCurrentInnings();
    if (!currentInn) { setCanBowl(true); return; }

    const totalBalls = store.totalOvers * 6;
    const ballsBowled = currentInn.balls;

    // Check over completion
    if (ballsBowled > 0 && ballsBowled % 6 === 0) {
      store.nextBowler();
    }

    // Check innings end
    if (ballsBowled >= totalBalls || currentInn.wickets >= 10) {
      if (store.currentInnings === 1) {
        store.setScreen('innings');
      } else {
        store.setScreen('result');
      }
      return;
    }

    // Check target chased
    if (store.currentInnings === 2 && currentInn.target && currentInn.score >= currentInn.target) {
      store.setScreen('result');
      return;
    }

    setCanBowl(true);
  }, [store]);

  // Handle key presses for shots
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase();
      const shotIdx = SHOTS.findIndex(s => s.key === key);
      if (shotIdx >= 0) {
        setSelectedShot(shotIdx);
        if (canBowl) handleBowl();
      }
      if (key === ' ' && canBowl) handleBowl();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [canBowl, handleBowl]);

  if (!inn) return <div className="w-full h-screen bg-black flex items-center justify-center text-white text-2xl">Loading match...</div>;

  const overs = `${Math.floor(inn.balls / 6)}.${inn.balls % 6}`;
  const striker = inn.batsmen[inn.striker];
  const bowler = inn.bowlers[inn.currentBowler];

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', background: '#000' }}>
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0.5, 2.5, PITCH_LEN + 22], fov: 55, near: 0.1, far: 500 }}
        shadows
        style={{ position: 'absolute', inset: 0 }}
        gl={{ antialias: true, alpha: false }}
        onCreated={({ gl }) => {
          gl.setClearColor('#000000');
          gl.shadowMap.enabled = true;
        }}
      >
        <CricketScene
          isNight={store.isNight}
          battingTeam={battingTeam}
          bowlingTeam={bowlingTeam}
          selectedShot={selectedShot}
          selectedDelivery={selectedDelivery}
          onBowlComplete={handleBowlComplete}
          onShotResult={handleShotResult}
          triggerRef={triggerRef}
        />
      </Canvas>

      {/* ─── HUD OVERLAY ─── */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        
        {/* Top Scoreboard */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          display: 'flex', justifyContent: 'center', padding: '8px',
        }}>
          <div style={{
            background: 'rgba(0,0,0,0.85)', borderRadius: '0 0 12px 12px',
            padding: '8px 20px', display: 'flex', gap: '20px', alignItems: 'center',
            border: '1px solid rgba(255,255,255,0.15)',
            backdropFilter: 'blur(10px)',
          }}>
            {/* Batting team */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: inn.battingTeam.color }} />
              <span style={{ color: '#fff', fontWeight: 'bold', fontSize: 14 }}>{inn.battingTeam.short}</span>
            </div>
            
            {/* Score */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: '#fff', fontWeight: 'bold', fontSize: 28, lineHeight: 1 }}>
                {inn.score}/{inn.wickets}
              </div>
              <div style={{ color: '#aaa', fontSize: 12 }}>Overs: {overs}/{store.totalOvers}</div>
            </div>

            {/* VS */}
            <div style={{ color: '#666', fontSize: 12 }}>vs</div>
            
            {/* Bowling team */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: inn.bowlingTeam.color }} />
              <span style={{ color: '#aaa', fontSize: 14 }}>{inn.bowlingTeam.short}</span>
            </div>

            {/* Target info */}
            {inn.target && (
              <div style={{ color: '#fbbf24', fontSize: 12, borderLeft: '1px solid #333', paddingLeft: 12 }}>
                Need {Math.max(0, inn.target - inn.score)} off {Math.max(0, store.totalOvers * 6 - inn.balls)} balls
              </div>
            )}
          </div>
        </div>

        {/* Batsman & Bowler info */}
        <div style={{
          position: 'absolute', top: 60, left: 10,
          background: 'rgba(0,0,0,0.7)', borderRadius: 8, padding: '6px 12px',
          fontSize: 12, color: '#fff',
        }}>
          <div>🏏 <b>{striker?.player.name}</b> {striker?.runs}({striker?.balls})</div>
          <div style={{ color: '#aaa', marginTop: 2 }}>⚾ {bowler?.player.name} {bowler?.wickets}-{bowler?.runs} ({Math.floor((bowler?.balls || 0) / 6)}.{(bowler?.balls || 0) % 6})</div>
        </div>

        {/* This Over */}
        <div style={{
          position: 'absolute', top: 60, right: 10,
          background: 'rgba(0,0,0,0.7)', borderRadius: 8, padding: '6px 12px',
          display: 'flex', gap: 4, alignItems: 'center',
        }}>
          <span style={{ color: '#aaa', fontSize: 11, marginRight: 4 }}>This Over:</span>
          {inn.thisOver.map((b, i) => (
            <span key={i} style={{
              background: b === 'W' ? '#ef4444' : b === '6' ? '#a855f7' : b === '4' ? '#3b82f6' : '#374151',
              color: '#fff', borderRadius: 4, padding: '2px 6px', fontSize: 11, fontWeight: 'bold',
            }}>{b}</span>
          ))}
        </div>

        {/* Shot Selection Wheel */}
        <div style={{
          position: 'absolute', bottom: 100, left: 10,
          background: 'rgba(0,0,0,0.8)', borderRadius: 12, padding: 10,
          pointerEvents: 'auto',
        }}>
          <div style={{ color: '#aaa', fontSize: 10, marginBottom: 6, textAlign: 'center' }}>SHOTS (Press Key)</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 4 }}>
            {SHOTS.map((s, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setSelectedShot(i); }}
                style={{
                  background: selectedShot === i ? '#2563eb' : 'rgba(255,255,255,0.1)',
                  color: '#fff', border: selectedShot === i ? '2px solid #60a5fa' : '1px solid #444',
                  borderRadius: 6, padding: '6px 4px', fontSize: 10, cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                <div style={{ fontWeight: 'bold' }}>[{s.key}]</div>
                <div>{s.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Delivery Type Selector (when bowling) */}
        {!isUserBatting && (
          <div style={{
            position: 'absolute', bottom: 100, right: 10,
            background: 'rgba(0,0,0,0.8)', borderRadius: 12, padding: 10,
            pointerEvents: 'auto', maxWidth: 180,
          }}>
            <div style={{ color: '#aaa', fontSize: 10, marginBottom: 6, textAlign: 'center' }}>DELIVERY</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {DELIVERY_TYPES.map((d, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setSelectedDelivery(i); }}
                  style={{
                    background: selectedDelivery === i ? '#dc2626' : 'rgba(255,255,255,0.08)',
                    color: '#fff', border: selectedDelivery === i ? '2px solid #f87171' : '1px solid #444',
                    borderRadius: 6, padding: '5px 8px', fontSize: 11, cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  {d.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Bowl / Play button */}
        {canBowl && (
          <div
            onClick={handleBowl}
            style={{
              position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)',
              background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
              color: '#fff', padding: '14px 40px', borderRadius: 30,
              fontSize: 18, fontWeight: 'bold', cursor: 'pointer',
              pointerEvents: 'auto',
              boxShadow: '0 0 30px rgba(245,158,11,0.5)',
              animation: 'pulse 1.5s infinite',
              border: '2px solid rgba(255,255,255,0.3)',
              textAlign: 'center',
            }}
          >
            {isUserBatting ? '🏏 TAP TO FACE BALL' : '⚾ TAP TO BOWL'}
          </div>
        )}

        {/* Big Overlay for SIX/FOUR/WICKET */}
        {overlay && (
          <div style={{
            position: 'absolute', top: '35%', left: '50%', transform: 'translate(-50%, -50%)',
            fontSize: overlay.includes('SIX') ? 72 : overlay.includes('FOUR') ? 64 : overlay.includes('OUT') ? 60 : 36,
            fontWeight: 'bold',
            color: overlay.includes('OUT') ? '#ef4444' : overlay.includes('SIX') ? '#a855f7' : overlay.includes('FOUR') ? '#3b82f6' : '#fff',
            textShadow: '0 0 40px currentColor, 0 0 80px currentColor',
            animation: 'popIn 0.3s ease-out',
            letterSpacing: 4,
          }}>
            {overlay}
          </div>
        )}

        {/* Commentary */}
        {store.commentary.length > 0 && (
          <div style={{
            position: 'absolute', bottom: 75, left: '50%', transform: 'translateX(-50%)',
            background: 'rgba(0,0,0,0.75)', borderRadius: 8, padding: '6px 16px',
            color: '#fbbf24', fontSize: 13, maxWidth: '60%', textAlign: 'center',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>
            {store.commentary[0]}
          </div>
        )}

        {/* Exit button */}
        <button
          onClick={() => {
            store.setCoins(Math.max(0, store.coins - 200));
            store.resetMatch();
          }}
          style={{
            position: 'absolute', top: 10, right: 10,
            background: 'rgba(239,68,68,0.8)', color: '#fff',
            border: 'none', borderRadius: 8, padding: '6px 14px',
            fontSize: 12, cursor: 'pointer', pointerEvents: 'auto',
          }}
        >
          ✕ Exit (-200🪙)
        </button>

        {/* Innings info */}
        <div style={{
          position: 'absolute', top: 10, left: 10,
          color: '#aaa', fontSize: 11,
          background: 'rgba(0,0,0,0.5)', borderRadius: 6, padding: '4px 8px',
        }}>
          {store.isNight ? '🌙 Night' : '☀️ Day'} Match • Innings {store.currentInnings} • 🪙 {store.coins}
        </div>
      </div>

      {/* CSS Animation */}
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: translateX(-50%) scale(1); }
          50% { transform: translateX(-50%) scale(1.05); }
        }
        @keyframes popIn {
          0% { transform: translate(-50%, -50%) scale(0.3); opacity: 0; }
          100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
