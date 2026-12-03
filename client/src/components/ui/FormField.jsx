import { useId } from 'react';

/**
 * Accessible form field supporting input, textarea, and select controls.
 * Associates label, helper text, and error message programmatically.
 * Does not contain business-specific validation rules.
 */
export default function FormField({
  label,
  name,
  as = 'input',
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  helperText,
  error,
  required = false,
  disabled = false,
  rows = 4,
  options = [],
  className = '',
  inputClassName = '',
  ...rest
}) {
  const generatedId = useId();
  const fieldId = name ? `field-${name}-${generatedId}` : generatedId;
  const helperId = helperText ? `${fieldId}-helper` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [errorId, helperId].filter(Boolean).join(' ') || undefined;

  const baseControlClasses = [
    'w-full rounded-sm border bg-surface px-4 py-3 text-base text-smoke placeholder:text-ash/60',
    'transition-colors duration-base ease-ember',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal',
    error
      ? 'border-status-error focus-visible:ring-status-error'
      : 'border-border hover:border-border-accent focus:border-ember',
    disabled ? 'opacity-50 cursor-not-allowed bg-surface-subtle' : '',
    inputClassName,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={`flex flex-col gap-2 ${className}`.trim()}>
      {label && (
        <label htmlFor={fieldId} className="text-sm font-medium text-smoke">
          {label}
          {required && (
            <span className="ml-1 text-ember" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      {as === 'textarea' ? (
        <textarea
          id={fieldId}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          rows={rows}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={`${baseControlClasses} resize-y min-h-[120px]`}
          {...rest}
        />
      ) : as === 'select' ? (
        <select
          id={fieldId}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={`${baseControlClasses} min-h-[48px]`}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => {
            const optionValue = typeof opt === 'string' ? opt : opt.value;
            const optionLabel = typeof opt === 'string' ? opt : opt.label;
            return (
              <option key={optionValue} value={optionValue} className="bg-surface text-smoke">
                {optionLabel}
              </option>
            );
          })}
        </select>
      ) : (
        <input
          id={fieldId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={describedBy}
          className={`${baseControlClasses} min-h-[48px]`}
          {...rest}
        />
      )}

      {helperText && !error && (
        <p id={helperId} className="text-xs text-ash sm:text-sm">
          {helperText}
        </p>
      )}

      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-status-error sm:text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
