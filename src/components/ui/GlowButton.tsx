import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlowButtonProps {
  children: ReactNode;
  onClick: () => void;
  delay?: number;
}

export function GlowButton({ children, onClick, delay = 0 }: GlowButtonProps) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay,
        type: 'spring',
        stiffness: 300,
        damping: 15,
      }}
      onClick={onClick}
      className="relative px-10 py-4 font-nunito font-bold text-xl text-white rounded-full cursor-pointer"
      style={{
        background: 'linear-gradient(135deg, #FF8FAB, #D4A5FF)',
        boxShadow: '0 4px 20px rgba(255, 143, 171, 0.4), 0 0 40px rgba(212, 165, 255, 0.2)',
      }}
      whileHover={{ scale: 1.08, boxShadow: '0 6px 30px rgba(255, 143, 171, 0.6)' }}
      whileTap={{ scale: 0.92 }}
    >
      {children}
    </motion.button>
  );
}
