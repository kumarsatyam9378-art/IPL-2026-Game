import { useGameStore } from './store/gameStore';
import MainMenu from './screens/MainMenu';
import TeamSelect from './screens/TeamSelect';
import TossScreen from './screens/TossScreen';
import Settings from './screens/Settings';
import MatchScreen from './screens/MatchScreen';
import InningsBreak from './screens/InningsBreak';
import MatchResult from './screens/MatchResult';

export default function App() {
  const screen = useGameStore(s => s.screen);
  switch (screen) {
    case 'menu': return <MainMenu />;
    case 'teams': return <TeamSelect />;
    case 'toss': return <TossScreen />;
    case 'settings': return <Settings />;
    case 'match': return <MatchScreen />;
    case 'innings': return <InningsBreak />;
    case 'result': return <MatchResult />;
    default: return <MainMenu />;
  }
}
