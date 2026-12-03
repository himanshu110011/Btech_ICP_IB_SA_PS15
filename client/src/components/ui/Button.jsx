import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';

const VARIANT_CLASSES = {
  primary:
    'bg-ember-gradient text-smoke shadow-ember-sm hover:brightness-110 hover:shadow-ember-md active:brightness-95 border border-flame/30',
  secondary:
    'bg-surface text-smoke border border-smoke/15 hover:bg-surface-elevated hover:border-ember/45 active:bg-surface-subtle',
  outline:
    'bg-transparent text-smoke border border-ember/50 hover:bg-ember/15 hover:border-flame active:bg-ember/25',
  ghost:
    'bg-transparent text-ash border border-transparent hover:text-smoke hover:bg-smoke/5 active:bg-smoke/10',
  danger:
    'bg-status-danger/15 text-status-danger border border-status-danger/35 hover:bg-status-danger/25 active:bg-status-danger/30',
};

const SIZE_CLASSES = {
  sm: 'h-9 px-3.5 text-sm gap-1.5 rounded-sm',
  md: 'h-11 px-5 text-sm sm:text-base gap-2 rounded-sm',
  lg: 'h-13 py-3.5 px-7 text-base gap-2.5 rounded-md',
};

/**
 * Shared brand button supporting native buttons, external links, and React Router navigation.
 */
export const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    to,
    href,
    leftIcon,
    rightIcon,
    isLoading = false,
    disabled = false,
    className,
    children,
    type = 'button',
    ...props
  },
  ref
) {
  const isDisabled = disabled || isLoading;

  const classes = cn(
    'inline-flex items-center justify-center font-display font-semibold tracking-tight',
    'transition-all duration-base ease-angaar select-none whitespace-nowrap',
    'focus-visible:outline-none focus-visible:shadow-focus',
    'active:scale-[0.98]',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    isDisabled && 'opacity-50 pointer-events-none cursor-not-allowed',
    className
  );

  const content = (
    <>
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
      ) : (
        leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
    </>
  );

  if (to && !isDisabled) {
    return (
      <Link ref={ref} to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href && !isDisabled) {
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button ref={ref} type={type} disabled={isDisabled} aria-busy={isLoading || undefined} className={classes} {...props}>
      {content}
    </button>
  );
});

export default Button;
