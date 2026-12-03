import { cn } from '@/lib/cn';

const VARIANT_CLASSES = {
  default: 'bg-surface-elevated text-stone-light border-smoke/15',
  ember: 'bg-ember/15 text-flame border-ember/40',
  gold: 'bg-gold/15 text-gold border-gold/35',
  outline: 'bg-transparent text-ash border-smoke/20',
  success: 'bg-status-success/15 text-status-success border-status-success/35',
  danger: 'bg-status-danger/15 text-status-danger border-status-danger/35',
};

const SIZE_CLASSES = {
  sm: 'px-2.5 py-0.5 text-xs gap-1.5',
  md: 'px-3 py-1 text-xs sm:text-sm gap-2',
};

/**
 * Status, industry, and eyebrow pill badge component.
 */
export function Badge({
  variant = 'default',
  size = 'sm',
  dot = false,
  className,
  children,
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border font-medium tracking-wide transition-colors duration-fast',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.default,
        SIZE_CLASSES[size] || SIZE_CLASSES.sm,
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            'h-1.5 w-1.5 rounded-full shrink-0',
            variant === 'gold'
              ? 'bg-gold'
              : variant === 'success'
                ? 'bg-status-success'
                : variant === 'danger'
                  ? 'bg-status-danger'
                  : 'bg-ember'
          )}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}

export default Badge;
