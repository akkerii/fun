import type { Variants } from 'framer-motion';

export const bounceIn: Variants = {
  hidden: { opacity: 0, scale: 0.3, y: 40 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay,
      type: 'spring',
      stiffness: 260,
      damping: 20,
    },
  }),
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.6, ease: 'easeOut' },
  }),
};

export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay,
      type: 'spring',
      stiffness: 400,
      damping: 15,
    },
  }),
};

export const sceneTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.5, ease: 'easeIn' } },
};
