import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useCallback } from 'react';
import { useGameStore } from '../../stores/game-store';
import { useMemoryGame } from '../../hooks/useMemoryGame';
import { MemoryCard } from '../game/MemoryCard';
import { triggerConfetti } from '../effects/Confetti';

export function MemoryGameScene() {
  const moves = useGameStore((s) => s.moves);
  const matchedPairIds = useGameStore((s) => s.matchedPairIds);
  const setScene = useGameStore((s) => s.setScene);
  const setTransitioning = useGameStore((s) => s.setTransitioning);
  const { cards, flipCard, latestMatchMessage, allMatched } = useMemoryGame();

  // Confetti on each match
  useEffect(() => {
    if (matchedPairIds.length > 0) {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      triggerConfetti(cx, cy);
    }
  }, [matchedPairIds.length]);

  // Auto-transition to next scene when all matched
  const goToNext = useCallback(() => {
    setTransitioning(true);
    setTimeout(() => {
      setScene('rateMe');
      setTransitioning(false);
    }, 700);
  }, [setScene, setTransitioning]);

  useEffect(() => {
    if (allMatched) {
      const timer = setTimeout(goToNext, 2000);
      return () => clearTimeout(timer);
    }
  }, [allMatched, goToNext]);

  return (
    <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 py-6 gap-4">
      {/* Header */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <h2 className="font-nunito font-extrabold text-2xl md:text-3xl text-deep-rose">
          Find the Pairs! 💕
        </h2>
        <p className="font-nunito font-semibold text-sm md:text-base text-[#4a3040]/60 mt-1">
          Moves: {moves} &nbsp;·&nbsp; Matched: {matchedPairIds.length}/4
        </p>
      </motion.div>

      {/* Match message popup */}
      <div className="h-10 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {latestMatchMessage && (
            <motion.div
              key={latestMatchMessage}
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -10 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              className="font-nunito font-bold text-base md:text-lg text-rose text-center px-4 py-1 rounded-full"
              style={{
                background: 'rgba(255, 255, 255, 0.85)',
                boxShadow: '0 4px 20px rgba(255, 143, 171, 0.3)',
              }}
            >
              {latestMatchMessage}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card grid: 4 columns x 2 rows */}
      <motion.div
        className="grid grid-cols-4 gap-2.5 md:gap-3 w-full"
        style={{ maxWidth: 380 }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 25 }}
      >
        {cards.map((card, i) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.4 + i * 0.05,
              type: 'spring',
              stiffness: 200,
              damping: 20,
            }}
          >
            <MemoryCard card={card} onClick={() => flipCard(card.id)} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
