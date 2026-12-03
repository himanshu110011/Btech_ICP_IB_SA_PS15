import { Loader2 } from 'lucide-react';

const SIZE_CLASSES = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-9 w-9',
};

/**
 * Reusable ember-themed loading indicator.
 * Respects reduced-motion via CSS and provides an accessible status role.
 */
export default function Loader({
  size = 'md',
  label = 'Loading...',
  showLabel = false,
  className = '',
}) {
  const iconSize = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2 text-ember ${className}`.trim()}
    >
      <Loader2 className={`${iconSize} animate-spin motion-reduce:animate-none`} aria-hidden="true" />
      <span className={showLabel ? 'text-sm font-medium text-ash' : 'sr-only'}>{label}</span>
    </span>
  );
}
