import { motion } from 'framer-motion';
import { useCallback } from 'react';
import { useGameStore } from '../../stores/game-store';
import { GlowButton } from '../ui/GlowButton';

export function IntroScene() {
  const setScene = useGameStore((s) => s.setScene);
  const setTransitioning = useGameStore((s) => s.setTransitioning);

  const handlePlay = useCallback(() => {
    setTransitioning(true);
    setTimeout(() => {
      setScene('loveMe');
      setTransitioning(false);
    }, 700);
  }, [setScene, setTransitioning]);

  return (
    <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 gap-6">
      {/* Main greeting */}
      <motion.h1
        className="font-nunito font-extrabold text-4xl md:text-6xl text-center"
        style={{ color: '#FF6B8A' }}
        initial={{ opacity: 0, scale: 0.3, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          delay: 0.2,
          type: 'spring',
          stiffness: 300,
          damping: 18,
        }}
      >
        Hey Ichrak! 💕
      </motion.h1>

      {/* Subtext */}
      <motion.p
        className="font-nunito font-semibold text-xl md:text-2xl text-[#4a3040]/70 text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.4, ease: 'easeOut' }}
      >
        I made something for you...
      </motion.p>

      {/* Play button */}
      <motion.div className="mt-4">
        <GlowButton onClick={handlePlay} delay={1}>
          Let's play! 💗
        </GlowButton>
      </motion.div>
    </div>
  );
}
