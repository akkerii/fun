import { AnimatePresence } from 'framer-motion';
import { useGameStore } from './stores/game-store';
import { FloatingHearts } from './components/effects/FloatingHearts';
import { CursorTrail } from './components/effects/CursorTrail';
import { Confetti } from './components/effects/Confetti';
import { TransitionOverlay } from './components/ui/TransitionOverlay';
import { SceneWrapper } from './components/ui/SceneWrapper';
import { IntroScene } from './components/scenes/IntroScene';
import { LoveMeScene } from './components/scenes/LoveMeScene';
import { MemoryGameScene } from './components/scenes/MemoryGameScene';
import { RateMeScene } from './components/scenes/RateMeScene';
import { FinaleScene } from './components/scenes/FinaleScene';

function App() {
  const scene = useGameStore((s) => s.scene);

  return (
    <div
      className="w-full h-full relative"
      style={{
        background: 'linear-gradient(135deg, #FFE5D9 0%, #FFCAD4 40%, #D4A5FF 100%)',
        backgroundSize: '200% 200%',
        animation: 'gradient-shift 12s ease infinite',
      }}
    >
      {/* Global background effects */}
      <FloatingHearts />
      <CursorTrail />
      <Confetti />
      <TransitionOverlay />

      {/* Scenes */}
      <AnimatePresence mode="wait">
        <SceneWrapper sceneKey={scene}>
          {scene === 'intro' && <IntroScene />}
          {scene === 'loveMe' && <LoveMeScene />}
          {scene === 'memoryGame' && <MemoryGameScene />}
          {scene === 'rateMe' && <RateMeScene />}
          {scene === 'finale' && <FinaleScene />}
        </SceneWrapper>
      </AnimatePresence>
    </div>
  );
}

export default App;
