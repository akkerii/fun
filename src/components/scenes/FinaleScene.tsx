import { useMemo, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FINALE_LINES } from '../../lib/constants';
import { randomBetween } from '../../lib/utils';
import { triggerConfetti } from '../effects/Confetti';

export function FinaleScene() {
  const [showRings, setShowRings] = useState(false);

  const baseDelay = 1;
  const lineDelay = 1.2;
  // "You will be my wife" is line index 3
  const ringsDelay = baseDelay + 3 * lineDelay + 0.5;

  // Confetti when rings appear
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowRings(true);
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      triggerConfetti(cx, cy - 60);
      setTimeout(() => {
        triggerConfetti(cx - 120, cy);
        triggerConfetti(cx + 120, cy);
      }, 400);
      setTimeout(() => {
        triggerConfetti(cx, cy + 40);
      }, 800);
    }, ringsDelay * 1000);
    return () => clearTimeout(timer);
  }, [ringsDelay]);

  const floatingEmojis = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        x: randomBetween(5, 95),
        delay: randomBetween(0, 5),
        duration: randomBetween(6, 12),
        size: randomBetween(14, 28),
        opacity: randomBetween(0.12, 0.3),
        emoji: ['💍', '💕', '👰', '🤵', '💒', '✨'][i % 6],
      })),
    []
  );

  return (
    <div className="relative z-10 w-full h-full flex flex-col items-center justify-center overflow-hidden px-6">
      {/* Warm bloom background */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(255, 202, 212, 0.5) 0%, rgba(212, 165, 255, 0.25) 40%, transparent 70%)',
        }}
      />

      {/* Floating wedding emojis */}
      {floatingEmojis.map((h) => (
        <motion.div
          key={h.id}
          className="absolute select-none pointer-events-none"
          style={{
            left: `${h.x}%`,
            bottom: -40,
            fontSize: h.size,
            opacity: h.opacity,
          }}
          animate={{
            y: [0, -(window.innerHeight + 80)],
            x: [0, randomBetween(-20, 20), 0],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {h.emoji}
        </motion.div>
      ))}

      {/* Reveal text lines */}
      <div className="relative z-10 max-w-lg flex flex-col items-center gap-3">
        {FINALE_LINES.map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: baseDelay + i * lineDelay,
              duration: 0.8,
              ease: 'easeOut',
            }}
            className={`font-nunito text-center leading-relaxed ${
              i === 0
                ? 'text-3xl md:text-4xl font-extrabold text-deep-rose'
                : i === 3
                  ? 'text-2xl md:text-3xl font-extrabold text-deep-rose mt-2'
                  : i === FINALE_LINES.length - 1
                    ? 'text-xl md:text-2xl font-bold text-rose mt-4'
                    : 'text-xl md:text-2xl font-semibold text-[#4a3040]/90'
            }`}
          >
            {line}
          </motion.p>
        ))}
      </div>

      {/* Bride & Groom with rings */}
      <AnimatePresence>
        {showRings && (
          <motion.div
            className="relative z-10 mt-8 flex flex-col items-center gap-3"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          >
            {/* Couple */}
            <motion.div
              className="flex items-end gap-2"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <motion.span
                className="text-6xl md:text-7xl"
                initial={{ x: -40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 15 }}
              >
                🤵
              </motion.span>
              <motion.span
                className="text-3xl md:text-4xl -mb-1"
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.4, 1], rotate: [0, -10, 10, 0] }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                💍
              </motion.span>
              <motion.span
                className="text-6xl md:text-7xl"
                initial={{ x: 40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 15 }}
              >
                👰
              </motion.span>
            </motion.div>

            {/* Forever label */}
            <motion.p
              className="font-nunito font-extrabold text-lg md:text-xl text-deep-rose/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              forever & always
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
