import { motion, useReducedMotion } from 'framer-motion';
import { pageTransitionVariants } from './motionVariants';

/**
 * Lightweight route transition wrapper.
 * Renders immediately without motion when prefers-reduced-motion is enabled.
 */
export default function PageTransition({ children, className = '' }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={className}
    >
      {children}
    </motion.div>
  );
}
