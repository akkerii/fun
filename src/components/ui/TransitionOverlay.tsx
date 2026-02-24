import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../../stores/game-store';

export function TransitionOverlay() {
  const transitioning = useGameStore((s) => s.transitioning);

  return (
    <AnimatePresence>
      {transitioning && (
        <motion.div
          className="fixed inset-0 z-50"
          style={{ background: 'linear-gradient(135deg, #FFE5D9, #FFCAD4)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
      )}
    </AnimatePresence>
  );
}
