import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { randomBetween } from '../../lib/utils';

interface FloatingItem {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
  emoji: string;
}

const FLOATING_EMOJIS = ['💕', '💗', '✨', '⭐', '🌸'];

export function FloatingHearts({ count = 18 }: { count?: number }) {
  const items = useMemo<FloatingItem[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: randomBetween(2, 98),
      delay: randomBetween(0, 8),
      duration: randomBetween(6, 14),
      size: randomBetween(14, 28),
      opacity: randomBetween(0.15, 0.4),
      emoji: FLOATING_EMOJIS[i % FLOATING_EMOJIS.length],
    }));
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {items.map((item) => (
        <motion.div
          key={item.id}
          className="absolute select-none"
          style={{
            left: `${item.x}%`,
            bottom: -40,
            fontSize: item.size,
            opacity: item.opacity,
          }}
          animate={{
            y: [0, -(window.innerHeight + 80)],
            x: [0, randomBetween(-30, 30), 0],
            rotate: [0, randomBetween(-20, 20), 0],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
}
