import { motion } from 'framer-motion';
import type { MemoryCard as MemoryCardType } from '../../types/game';

interface MemoryCardProps {
  card: MemoryCardType;
  onClick: () => void;
}

export function MemoryCard({ card, onClick }: MemoryCardProps) {
  const isRevealed = card.isFlipped || card.isMatched;

  return (
    <motion.button
      onClick={onClick}
      className="relative cursor-pointer"
      style={{
        perspective: 600,
        width: '100%',
        aspectRatio: '1',
      }}
      whileTap={!isRevealed ? { scale: 0.92 } : undefined}
      layout
    >
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          transformStyle: 'preserve-3d',
        }}
        animate={{ rotateY: isRevealed ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        {/* Card Back (face-down) */}
        <div
          className="absolute inset-0 rounded-2xl flex items-center justify-center"
          style={{
            backfaceVisibility: 'hidden',
            background: 'linear-gradient(135deg, #FFCAD4, #D4A5FF)',
            boxShadow: '0 4px 16px rgba(212, 165, 255, 0.3)',
          }}
        >
          <span className="text-2xl md:text-3xl select-none">💝</span>
        </div>

        {/* Card Front (face-up) */}
        <div
          className="absolute inset-0 rounded-2xl flex items-center justify-center"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: card.isMatched
              ? 'linear-gradient(135deg, #FFE5D9, #fff)'
              : 'white',
            boxShadow: card.isMatched
              ? '0 4px 20px rgba(255, 143, 171, 0.4)'
              : '0 4px 12px rgba(0, 0, 0, 0.08)',
          }}
        >
          <motion.span
            className="text-3xl md:text-4xl select-none"
            animate={card.isMatched ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            {card.emoji}
          </motion.span>
        </div>
      </motion.div>
    </motion.button>
  );
}
