export const ANGAAR_EASE = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
};

export const REVEAL_DISTANCES = {
  sm: 14,
  md: 24,
  lg: 36,
};

/**
 * Generates directional reveal variants using transform + opacity only.
 */
export function createRevealVariants({ direction = 'up', distance = 24, duration = 0.55, delay = 0 } = {}) {
  const offset = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  }[direction] || { y: distance, x: 0 };

  return {
    hidden: {
      opacity: 0,
      ...offset,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        delay,
        ease: ANGAAR_EASE,
      },
    },
  };
}

export const staggerContainerVariants = {
  hidden: {},
  visible: (staggerDelay = 0.08) => ({
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.04,
    },
  }),
};

export const staggerItemVariants = createRevealVariants({
  direction: 'up',
  distance: 20,
  duration: 0.5,
});

export const pageTransitionVariants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: ANGAAR_EASE },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2, ease: ANGAAR_EASE },
  },
};

export const cardHoverVariants = {
  rest: { y: 0 },
  hover: {
    y: -4,
    transition: { duration: 0.25, ease: ANGAAR_EASE },
  },
};
