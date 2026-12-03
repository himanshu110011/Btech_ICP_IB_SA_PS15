import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/cn';
import {
  ANGAAR_EASE,
  VIEWPORT_CONFIG,
  createRevealVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from './presets';

/**
 * Scroll-triggered reveal wrapper with automatic reduced-motion fallback.
 */
export function Reveal({
  children,
  direction = 'up',
  distance = 24,
  duration = 0.55,
  delay = 0,
  className,
  as = 'div',
  viewport = VIEWPORT_CONFIG,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const MotionComponent = motion[as] || motion.div;

  if (prefersReducedMotion) {
    const StaticTag = as;
    return (
      <StaticTag className={className} {...props}>
        {children}
      </StaticTag>
    );
  }

  return (
    <MotionComponent
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={createRevealVariants({ direction, distance, duration, delay })}
      className={cn(className)}
      {...props}
    >
      {children}
    </MotionComponent>
  );
}

/**
 * Staggered grid or list container coordinating child StaggerItem reveals.
 */
export function StaggerGroup({
  children,
  staggerDelay = 0.08,
  className,
  viewport = VIEWPORT_CONFIG,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className={className} {...props}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      custom={staggerDelay}
      variants={staggerContainerVariants}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, ...props }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className={className} {...props}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      variants={staggerItemVariants}
      transition={{ ease: ANGAAR_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;
