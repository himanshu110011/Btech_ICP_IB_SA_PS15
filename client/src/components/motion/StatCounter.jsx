import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Animated numeric metric counter for studio stats & proof sections.
 */
export function StatCounter({ value, prefix = '', suffix = '', duration = 1.2, className }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) {
      return undefined;
    }

    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, prefersReducedMotion, value, duration]);

  const renderedValue = prefersReducedMotion ? value : displayValue;

  return (
    <span ref={ref} className={className}>
      {prefix}
      {renderedValue}
      {suffix}
    </span>
  );
}

export default StatCounter;
