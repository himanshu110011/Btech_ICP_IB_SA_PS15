import { cn } from '@/lib/cn';

const SIZE_CLASSES = {
  sm: 'max-w-container-sm',
  md: 'max-w-container-md',
  lg: 'max-w-container-lg',
  xl: 'max-w-container-xl',
  '2xl': 'max-w-container-2xl',
  full: 'max-w-none',
};

/**
 * Responsive page width container following the Angaar Labs grid system.
 */
export function Container({ as: Component = 'div', size = 'xl', className, children, ...props }) {
  return (
    <Component
      className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', SIZE_CLASSES[size] || SIZE_CLASSES.xl, className)}
      {...props}
    >
      {children}
    </Component>
  );
}

export default Container;
