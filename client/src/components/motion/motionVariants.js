/**
 * Shared Framer Motion presets for The Angaar Labs.
 * Uses transform + opacity only for smooth 60fps performance.
 */

export const EMBER_EASE = [0.22, 1, 0.36, 1];

export const MOTION_DURATION = {
  fast: 0.25,
  base: 0.45,
  slow: 0.65,
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: MOTION_DURATION.base, ease: EMBER_EASE },
  },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.base, ease: EMBER_EASE },
  },
};

export const fadeDown = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.base, ease: EMBER_EASE },
  },
};

export const fadeLeft = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: MOTION_DURATION.base, ease: EMBER_EASE },
  },
};

export const fadeRight = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: MOTION_DURATION.base, ease: EMBER_EASE },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: MOTION_DURATION.base, ease: EMBER_EASE },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerItem = fadeUp;

export const pageTransitionVariants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.fast, ease: EMBER_EASE },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.18, ease: EMBER_EASE },
  },
};
