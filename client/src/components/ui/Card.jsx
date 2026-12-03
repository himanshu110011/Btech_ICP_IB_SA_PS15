import { cn } from '@/lib/cn';

const VARIANT_CLASSES = {
  default: 'bg-surface border-smoke/10 shadow-card',
  elevated: 'bg-surface-elevated border-smoke/15 shadow-elevated',
  interactive:
    'bg-surface border-smoke/10 shadow-card hover:bg-surface-elevated hover:border-ember/45 hover:shadow-ember-sm hover:-translate-y-1',
  glass: 'bg-surface/75 backdrop-blur-md border-smoke/12 shadow-card',
  subtle: 'bg-surface-subtle border-smoke/10',
};

const PADDING_CLASSES = {
  none: 'p-0',
  sm: 'p-4 sm:p-5',
  md: 'p-6 sm:p-7',
  lg: 'p-7 sm:p-9',
};

/**
 * Reusable surface container with Angaar Labs dark charcoal & ember hover treatments.
 */
export function Card({
  as: Component = 'div',
  variant = 'default',
  padding = 'md',
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={cn(
        'rounded-md border transition-all duration-base ease-angaar',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.default,
        PADDING_CLASSES[padding] || PADDING_CLASSES.md,
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ as: Component = 'h3', className, children, ...props }) {
  return (
    <Component className={cn('font-display text-xl font-semibold text-smoke', className)} {...props}>
      {children}
    </Component>
  );
}

export function CardDescription({ className, children, ...props }) {
  return (
    <p className={cn('text-sm text-ash leading-relaxed', className)} {...props}>
      {children}
    </p>
  );
}

export function CardContent({ className, children, ...props }) {
  return (
    <div className={cn('mt-4', className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className, children, ...props }) {
  return (
    <div
      className={cn('mt-6 pt-4 border-t border-smoke/10 flex items-center justify-between gap-4', className)}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
