import { motion, AnimatePresence } from 'framer-motion';
import type { ReactNode } from 'react';

interface SceneWrapperProps {
  children: ReactNode;
  sceneKey: string;
}

export function SceneWrapper({ children, sceneKey }: SceneWrapperProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={sceneKey}
        className="fixed inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
