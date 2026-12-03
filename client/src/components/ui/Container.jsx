const MAX_WIDTH_CLASSES = {
  narrow: 'max-w-container-narrow',
  default: 'max-w-container',
  wide: 'max-w-container-wide',
};

/**
 * Consistent page width and responsive horizontal padding wrapper.
 */
export default function Container({
  as: Component = 'div',
  size = 'default',
  className = '',
  children,
  ...rest
}) {
  const widthClass = MAX_WIDTH_CLASSES[size] || MAX_WIDTH_CLASSES.default;

  return (
    <Component
      className={`mx-auto w-full ${widthClass} px-4 sm:px-6 lg:px-8 ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
}
