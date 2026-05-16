import type { Variants, Transition } from 'framer-motion';

export const EASE_BREATHE: Transition['ease'] = [0.22, 1, 0.36, 1];

export const DURATION = {
  fast: 0.4,
  medium: 0.8,
  slow: 1.2,
  ceremonial: 1.8,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE_BREATHE } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.medium, ease: EASE_BREATHE } },
};

export const staggerChildren: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
