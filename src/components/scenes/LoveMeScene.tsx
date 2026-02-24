import { motion, AnimatePresence } from 'framer-motion';
import { useState, useCallback, useRef } from 'react';
import { useGameStore } from '../../stores/game-store';
import { triggerConfetti } from '../effects/Confetti';

const NO_TEXTS = ['No', 'Stop trying 😤', 'Give up already 😭', '...'];

export function LoveMeScene() {
  const setScene = useGameStore((s) => s.setScene);
  const setTransitioning = useGameStore((s) => s.setTransitioning);

  const [dodgeCount, setDodgeCount] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const noText = NO_TEXTS[Math.min(dodgeCount, NO_TEXTS.length - 1)];
  const noShrunk = dodgeCount >= NO_TEXTS.length;

  const dodge = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    // Keep button within bounds with some padding
    const pad = 80;
    const x = Math.random() * (rect.width - pad * 2) + pad;
    const y = Math.random() * (rect.height - pad * 2) + pad;
    setNoPos({ x, y });
    setDodgeCount((c) => c + 1);
  }, []);

  const handleYes = useCallback(() => {
    if (answered) return;
    setAnswered(true);
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    triggerConfetti(cx, cy);
    setTimeout(() => {
      triggerConfetti(cx - 100, cy - 50);
      triggerConfetti(cx + 100, cy - 50);
    }, 300);

    setTimeout(() => {
      setTransitioning(true);
      setTimeout(() => {
        setScene('memoryGame');
        setTransitioning(false);
      }, 700);
    }, 2000);
  }, [answered, setScene, setTransitioning]);

  return (
    <div
      ref={containerRef}
      className="relative z-10 flex flex-col items-center justify-center h-full px-6 gap-6 overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {!answered ? (
          <motion.div
            key="question"
            className="flex flex-col items-center gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            {/* Question */}
            <motion.h2
              className="font-nunito font-extrabold text-3xl md:text-5xl text-center text-deep-rose"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 18 }}
            >
              Do you love me? 🥺
            </motion.h2>

            {/* Buttons row */}
            <div className="flex items-center gap-6">
              {/* Yes button — stays put */}
              <motion.button
                onClick={handleYes}
                className="px-10 py-4 font-nunito font-bold text-xl text-white rounded-full cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #FF8FAB, #D4A5FF)',
                  boxShadow: '0 4px 20px rgba(255, 143, 171, 0.4), 0 0 40px rgba(212, 165, 255, 0.2)',
                }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, type: 'spring', stiffness: 300, damping: 15 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.92 }}
              >
                Yes 💕
              </motion.button>

              {/* No button — dodges! Only show in original position if not dodged yet */}
              {!noPos && !noShrunk && (
                <motion.button
                  onMouseEnter={dodge}
                  onTouchStart={(e) => {
                    e.preventDefault();
                    dodge();
                  }}
                  className="px-8 py-4 font-nunito font-bold text-xl text-[#4a3040]/70 rounded-full cursor-pointer border-2 border-[#4a3040]/20"
                  style={{ background: 'rgba(255,255,255,0.6)' }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7, type: 'spring', stiffness: 300, damping: 15 }}
                  whileHover={{ scale: 1.05 }}
                >
                  No
                </motion.button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="answer"
            className="flex flex-col items-center gap-4"
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          >
            <motion.h2
              className="font-nunito font-extrabold text-4xl md:text-6xl text-center text-deep-rose"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.6, repeat: 2, ease: 'easeInOut' }}
            >
              I knew it! 💕
            </motion.h2>
            <motion.p
              className="font-nunito font-semibold text-lg text-[#4a3040]/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Now let's play a game...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Runaway No button — absolute positioned after first dodge */}
      {noPos && !noShrunk && !answered && (
        <motion.button
          onMouseEnter={dodge}
          onTouchStart={(e) => {
            e.preventDefault();
            dodge();
          }}
          className="absolute px-8 py-4 font-nunito font-bold text-xl text-[#4a3040]/70 rounded-full cursor-pointer border-2 border-[#4a3040]/20 z-20"
          style={{ background: 'rgba(255,255,255,0.6)' }}
          animate={{
            left: noPos.x,
            top: noPos.y,
            scale: dodgeCount >= NO_TEXTS.length - 1 ? 0.7 : 1,
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 25 }}
        >
          {noText}
        </motion.button>
      )}

      {/* Shrunk away — No button disappears */}
      {noShrunk && !answered && (
        <motion.div
          className="absolute font-nunito font-bold text-sm text-[#4a3040]/30"
          style={{ left: noPos?.x ?? '50%', top: noPos?.y ?? '50%' }}
          initial={{ opacity: 1, scale: 0.7 }}
          animate={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.8 }}
        >
          poof 💨
        </motion.div>
      )}
    </div>
  );
}
