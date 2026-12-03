import { forwardRef, useId } from 'react';
import { cn } from '@/lib/cn';

const BASE_CONTROL_CLASSES = cn(
  'w-full rounded-sm border bg-surface-subtle px-4 py-3 text-sm sm:text-base text-smoke',
  'placeholder:text-stone-muted transition-all duration-fast ease-angaar',
  'border-smoke/15 hover:border-smoke/30',
  'focus:outline-none focus:border-ember focus:shadow-focus',
  'disabled:opacity-50 disabled:cursor-not-allowed'
);

/**
 * Accessible form field wrapper with label, helper hint, and error message.
 */
export function Field({ id, label, required = false, hint, error, className, children }) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {label && (
        <label htmlFor={fieldId} className="text-sm font-medium text-stone-light flex items-center gap-1">
          <span>{label}</span>
          {required && (
            <span className="text-flame" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      {typeof children === 'function'
        ? children({
            id: fieldId,
            'aria-invalid': Boolean(error) || undefined,
            'aria-describedby': error ? errorId : hint ? hintId : undefined,
            hasError: Boolean(error),
          })
        : children}

      {error ? (
        <p id={errorId} role="alert" className="text-xs sm:text-sm text-status-danger">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className="text-xs text-stone-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export const Input = forwardRef(function Input({ hasError = false, className, ...props }, ref) {
  return (
    <input
      ref={ref}
      className={cn(
        BASE_CONTROL_CLASSES,
        hasError && 'border-status-danger/70 focus:border-status-danger',
        className
      )}
      {...props}
    />
  );
});

export const Textarea = forwardRef(function Textarea(
  { hasError = false, rows = 4, className, ...props },
  ref
) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cn(
        BASE_CONTROL_CLASSES,
        'resize-y min-h-[120px]',
        hasError && 'border-status-danger/70 focus:border-status-danger',
        className
      )}
      {...props}
    />
  );
});

export const Select = forwardRef(function Select({ hasError = false, className, children, ...props }, ref) {
  return (
    <select
      ref={ref}
      className={cn(
        BASE_CONTROL_CLASSES,
        'appearance-none cursor-pointer pr-10',
        hasError && 'border-status-danger/70 focus:border-status-danger',
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
});

export default Field;
