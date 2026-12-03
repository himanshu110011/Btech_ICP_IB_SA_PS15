import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import Loader from './Loader';

const VARIANT_CLASSES = {
  primary:
    'bg-ember text-[var(--color-text-on-primary)] font-semibold shadow-ember-sm hover:bg-flame hover:shadow-ember-md active:bg-[var(--color-primary-active)]',
  secondary:
    'bg-surface-elevated text-smoke border border-border hover:border-border-accent hover:bg-surface active:bg-charcoal',
  outline:
    'bg-transparent text-smoke border border-border-accent hover:bg-ember/10 hover:border-flame active:bg-ember/20',
  link:
    'bg-transparent text-ember hover:text-flame underline-offset-4 hover:underline px-1 py-1 min-h-0',
};

const SIZE_CLASSES = {
  sm: 'min-h-[38px] px-4 py-2 text-sm rounded-sm gap-1.5',
  md: 'min-h-[44px] px-6 py-2.5 text-base rounded-sm gap-2',
  lg: 'min-h-[52px] px-8 py-3.5 text-lg rounded-md gap-2.5',
};

/**
 * Shared Button primitive supporting primary, secondary, outline, and link variants.
 * Renders as a React Router <Link> when `to` is provided, <a> when `href` is provided,
 * or <button> otherwise.
 */
const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    type = 'button',
    to,
    href,
    disabled = false,
    loading = false,
    icon: Icon,
    iconPosition = 'left',
    fullWidth = false,
    className = '',
    onClick,
    ...rest
  },
  ref
) {
  const isDisabled = disabled || loading;
  const variantStyle = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeStyle = variant === 'link' ? 'text-sm sm:text-base rounded-sm gap-1.5' : SIZE_CLASSES[size] || SIZE_CLASSES.md;

  const baseClasses = [
    'inline-flex items-center justify-center font-display tracking-tight transition-all duration-base ease-ember select-none',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal',
    variantStyle,
    sizeStyle,
    fullWidth ? 'w-full' : '',
    isDisabled ? 'opacity-50 cursor-not-allowed pointer-events-none shadow-none' : 'cursor-pointer',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {loading && <Loader size="sm" label="Loading" className="text-current" />}
      {!loading && Icon && iconPosition === 'left' && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {!loading && Icon && iconPosition === 'right' && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </>
  );

  if (to && !isDisabled) {
    return (
      <Link ref={ref} to={to} className={baseClasses} {...rest}>
        {content}
      </Link>
    );
  }

  if (href && !isDisabled) {
    return (
      <a ref={ref} href={href} className={baseClasses} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-disabled={isDisabled || undefined}
      onClick={onClick}
      className={baseClasses}
      {...rest}
    >
      {content}
    </button>
  );
});

export default Button;
