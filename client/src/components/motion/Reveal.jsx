import { motion, useReducedMotion } from 'framer-motion';
import { EMBER_EASE, MOTION_DURATION } from './motionVariants';

const DIRECTION_OFFSET = {
  up: { x: 0, y: 20 },
  down: { x: 0, y: -20 },
  left: { x: 24, y: 0 },
  right: { x: -24, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * Scroll-triggered entrance wrapper using opacity + transform.
 * Automatically falls back to static rendering when prefers-reduced-motion is enabled.
 */
export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = MOTION_DURATION.base,
  once = true,
  amount = 0.15,
  className = '',
  as = 'div',
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  const offset = DIRECTION_OFFSET[direction] || DIRECTION_OFFSET.up;
  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: EMBER_EASE }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
