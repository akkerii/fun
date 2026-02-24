import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { randomBetween } from '../../lib/utils';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  angle: number;
  velocity: number;
}

const COLORS = ['#FF6B8A', '#FFCAD4', '#D4A5FF', '#FFE5D9', '#FFB3C6', '#FF8FAB', '#fff'];

let pieceId = 0;

export function Confetti() {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    const handler = (e: CustomEvent<{ x: number; y: number }>) => {
      const { x, y } = e.detail;
      const newPieces: ConfettiPiece[] = Array.from({ length: 30 }, () => ({
        id: pieceId++,
        x,
        y,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: randomBetween(4, 10),
        angle: randomBetween(0, 360),
        velocity: randomBetween(100, 300),
      }));
      setPieces((prev) => [...prev, ...newPieces]);
      setTimeout(() => {
        setPieces((prev) => prev.filter((p) => !newPieces.includes(p)));
      }, 1500);
    };

    window.addEventListener('confetti-burst' as string, handler as EventListener);
    return () => window.removeEventListener('confetti-burst' as string, handler as EventListener);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {pieces.map((p) => {
          const rad = (p.angle * Math.PI) / 180;
          const dx = Math.cos(rad) * p.velocity;
          const dy = Math.sin(rad) * p.velocity;
          return (
            <motion.div
              key={p.id}
              className="absolute rounded-sm"
              style={{
                left: p.x,
                top: p.y,
                width: p.size,
                height: p.size * 0.6,
                backgroundColor: p.color,
              }}
              initial={{ opacity: 1, scale: 1 }}
              animate={{
                x: dx,
                y: [dy - 100, dy + 200],
                opacity: [1, 1, 0],
                rotate: randomBetween(0, 720),
                scale: [1, 0.8, 0.5],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export function triggerConfetti(x: number, y: number) {
  window.dispatchEvent(new CustomEvent('confetti-burst', { detail: { x, y } }));
}
