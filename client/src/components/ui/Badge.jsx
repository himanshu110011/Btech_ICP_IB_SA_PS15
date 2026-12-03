const VARIANT_CLASSES = {
  default: 'bg-surface-elevated text-smoke border-border',
  industry: 'bg-ember/15 text-flame border-ember/30',
  category: 'bg-surface-elevated text-ash border-border-subtle',
  tech: 'bg-charcoal text-smoke/90 border-border font-mono',
  status: 'bg-gold/15 text-gold border-gold/30',
  success: 'bg-status-success/15 text-status-success border-status-success/30',
  warning: 'bg-status-warning/15 text-status-warning border-status-warning/30',
  error: 'bg-status-error/15 text-status-error border-status-error/30',
};

const SIZE_CLASSES = {
  sm: 'px-2.5 py-0.5 text-xs',
  md: 'px-3 py-1 text-xs sm:text-sm',
};

/**
 * Compact label for industries, service categories, project tech stacks, and statuses.
 */
export default function Badge({
  variant = 'default',
  size = 'sm',
  icon: Icon,
  className = '',
  children,
  ...rest
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.default;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.sm;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium leading-none tracking-wide ${variantClass} ${sizeClass} ${className}`.trim()}
      {...rest}
    >
      {Icon && <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}
