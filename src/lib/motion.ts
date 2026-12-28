import type { Transition, Variants } from 'motion/react';

/** Hardware-accelerated motion tokens (opacity / transform only) */
export const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 460,
  damping: 34,
  mass: 0.85,
};

export const SPRING_SOFT: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 28,
  mass: 0.9,
};

export const PAGE_TRANSITION: Transition = {
  duration: 0.2,
  ease: EASE_EDITORIAL,
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.02,
    },
  },
};

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.24,
      ease: EASE_EDITORIAL,
    },
  },
};
