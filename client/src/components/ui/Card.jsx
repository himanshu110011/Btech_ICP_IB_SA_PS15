const VARIANT_CLASSES = {
  default: 'bg-surface border-border-subtle',
  service: 'bg-surface border-border-subtle hover:border-border-accent',
  industry: 'bg-surface-subtle border-border-subtle hover:bg-surface hover:border-border-accent',
  project: 'bg-surface border-border-subtle overflow-hidden',
  stat: 'bg-surface/80 border-border-accent/40',
};

const PADDING_CLASSES = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

/**
 * Reusable surface container supporting service, industry, project, and stat presentations.
 */
export default function Card({
  as: Component = 'div',
  variant = 'default',
  padding = 'md',
  interactive = false,
  className = '',
  children,
  ...rest
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.default;
  const paddingClass = PADDING_CLASSES[padding] || PADDING_CLASSES.md;
  const interactiveClass = interactive
    ? 'transition-all duration-base ease-ember hover:-translate-y-1 hover:border-border-accent hover:shadow-ember-md'
    : 'transition-colors duration-base ease-ember';

  return (
    <Component
      className={`rounded-md border shadow-surface ${variantClass} ${paddingClass} ${interactiveClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
}
