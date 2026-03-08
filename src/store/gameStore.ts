import { create } from 'zustand';
import { Team, Player } from '../data/teams';

type Screen = 'menu'|'teams'|'toss'|'settings'|'match'|'innings'|'result';

interface BatsmanScore { player: Player; runs: number; balls: number; fours: number; sixes: number; out: boolean; howOut: string; }
interface BowlerFigure { player: Player; overs: number; maidens: number; runs: number; wickets: number; balls: number; }
interface InningsData { battingTeam: Team; bowlingTeam: Team; score: number; wickets: number; overs: number; balls: number; batsmen: BatsmanScore[]; bowlers: BowlerFigure[]; extras: number; thisOver: string[]; striker: number; nonStriker: number; currentBowler: number; target?: number; }

interface GameState {
  screen: Screen;
  coins: number;
  userTeam: Team | null;
  oppTeam: Team | null;
  tossWinner: string;
  userChoice: string;
  isNight: boolean;
  totalOvers: number;
  currentInnings: number;
  innings1: InningsData | null;
  innings2: InningsData | null;
  commentary: string[];
  setScreen: (s: Screen) => void;
  setCoins: (c: number) => void;
  setUserTeam: (t: Team) => void;
  setOppTeam: (t: Team) => void;
  setTossWinner: (w: string) => void;
  setUserChoice: (c: string) => void;
  setIsNight: (n: boolean) => void;
  setTotalOvers: (o: number) => void;
  startInnings: () => void;
  startSecondInnings: () => void;
  addRuns: (r: number) => void;
  addWicket: (how: string) => void;
  addBall: (display: string) => void;
  addExtra: (t: string) => void;
  switchStrike: () => void;
  nextBowler: () => void;
  addCommentary: (c: string) => void;
  getCurrentInnings: () => InningsData | null;
  resetMatch: () => void;
}

const createInnings = (bat: Team, bowl: Team, target?: number): InningsData => ({
  battingTeam: bat, bowlingTeam: bowl, score: 0, wickets: 0, overs: 0, balls: 0,
  batsmen: bat.players.map(p => ({ player: p, runs: 0, balls: 0, fours: 0, sixes: 0, out: false, howOut: '' })),
  bowlers: bowl.players.filter(p => p.role !== 'BAT').map(p => ({ player: p, overs: 0, maidens: 0, runs: 0, wickets: 0, balls: 0 })),
  extras: 0, thisOver: [], striker: 0, nonStriker: 1, currentBowler: 0, target,
});

export const useGameStore = create<GameState>((set, get) => ({
  screen: 'menu', coins: 2000, userTeam: null, oppTeam: null,
  tossWinner: '', userChoice: '', isNight: false, totalOvers: 5,
  currentInnings: 0, innings1: null, innings2: null, commentary: [],

  setScreen: (s) => set({ screen: s }),
  setCoins: (c) => set({ coins: c }),
  setUserTeam: (t) => set({ userTeam: t }),
  setOppTeam: (t) => set({ oppTeam: t }),
  setTossWinner: (w) => set({ tossWinner: w }),
  setUserChoice: (c) => set({ userChoice: c }),
  setIsNight: (n) => set({ isNight: n }),
  setTotalOvers: (o) => set({ totalOvers: o }),

  addCommentary: (c) => set(s => ({ commentary: [c, ...s.commentary].slice(0, 20) })),

  startInnings: () => {
    const { userTeam, oppTeam, userChoice } = get();
    if (!userTeam || !oppTeam) return;
    const batTeam = userChoice === 'bat' ? userTeam : oppTeam;
    const bowlTeam = userChoice === 'bat' ? oppTeam : userTeam;
    set({ innings1: createInnings(batTeam, bowlTeam), currentInnings: 1, commentary: [] });
  },

  startSecondInnings: () => {
    const { innings1 } = get();
    if (!innings1) return;
    const target = innings1.score + 1;
    set({ innings2: createInnings(innings1.bowlingTeam, innings1.battingTeam, target), currentInnings: 2 });
  },

  getCurrentInnings: () => { const s = get(); return s.currentInnings === 1 ? s.innings1 : s.innings2; },

  addRuns: (r) => set(s => {
    const key = s.currentInnings === 1 ? 'innings1' : 'innings2';
    const inn = s[key]; if (!inn) return {};
    const batsmen = [...inn.batsmen];
    batsmen[inn.striker] = { ...batsmen[inn.striker], runs: batsmen[inn.striker].runs + r, balls: batsmen[inn.striker].balls + 1, fours: r === 4 ? batsmen[inn.striker].fours + 1 : batsmen[inn.striker].fours, sixes: r >= 6 ? batsmen[inn.striker].sixes + 1 : batsmen[inn.striker].sixes };
    const bowlers = [...inn.bowlers];
    bowlers[inn.currentBowler] = { ...bowlers[inn.currentBowler], runs: bowlers[inn.currentBowler].runs + r, balls: bowlers[inn.currentBowler].balls + 1 };
    const balls = inn.balls + 1;
    const newStriker = r % 2 === 1 ? inn.nonStriker : inn.striker;
    const newNon = r % 2 === 1 ? inn.striker : inn.nonStriker;
    const thisOver = balls % 6 === 0 ? [] : [...inn.thisOver, String(r)];
    return { [key]: { ...inn, score: inn.score + r, batsmen, bowlers, balls, overs: balls >= 6 ? Math.floor(balls / 6) : inn.overs, thisOver, striker: newStriker, nonStriker: newNon } };
  }),

  addWicket: (how) => set(s => {
    const key = s.currentInnings === 1 ? 'innings1' : 'innings2';
    const inn = s[key]; if (!inn) return {};
    const batsmen = [...inn.batsmen];
    batsmen[inn.striker] = { ...batsmen[inn.striker], out: true, howOut: how, balls: batsmen[inn.striker].balls + 1 };
    const bowlers = [...inn.bowlers];
    bowlers[inn.currentBowler] = { ...bowlers[inn.currentBowler], wickets: bowlers[inn.currentBowler].wickets + 1, balls: bowlers[inn.currentBowler].balls + 1 };
    const nextBat = batsmen.findIndex((b, i) => i > 1 && !b.out && i !== inn.nonStriker);
    const balls = inn.balls + 1;
    const thisOver = balls % 6 === 0 ? [] : [...inn.thisOver, 'W'];
    return { [key]: { ...inn, wickets: inn.wickets + 1, batsmen, bowlers, balls, overs: Math.floor(balls / 6), thisOver, striker: nextBat >= 0 ? nextBat : inn.striker } };
  }),

  addBall: (display) => set(s => {
    const key = s.currentInnings === 1 ? 'innings1' : 'innings2';
    const inn = s[key]; if (!inn) return {};
    const thisOver = [...inn.thisOver, display];
    return { [key]: { ...inn, thisOver } };
  }),

  addExtra: (t) => set(s => {
    const key = s.currentInnings === 1 ? 'innings1' : 'innings2';
    const inn = s[key]; if (!inn) return {};
    return { [key]: { ...inn, score: inn.score + 1, extras: inn.extras + 1, thisOver: [...inn.thisOver, t] } };
  }),

  switchStrike: () => set(s => {
    const key = s.currentInnings === 1 ? 'innings1' : 'innings2';
    const inn = s[key]; if (!inn) return {};
    return { [key]: { ...inn, striker: inn.nonStriker, nonStriker: inn.striker } };
  }),

  nextBowler: () => set(s => {
    const key = s.currentInnings === 1 ? 'innings1' : 'innings2';
    const inn = s[key]; if (!inn) return {};
    const next = (inn.currentBowler + 1) % inn.bowlers.length;
    return { [key]: { ...inn, currentBowler: next, thisOver: [], striker: inn.nonStriker, nonStriker: inn.striker } };
  }),

  resetMatch: () => set({ innings1: null, innings2: null, currentInnings: 0, commentary: [], userTeam: null, oppTeam: null, screen: 'menu' }),
}));
