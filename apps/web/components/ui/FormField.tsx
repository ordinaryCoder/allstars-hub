import React, { useId } from 'react';

export interface FormFieldProps {
  label: string;
  htmlFor?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  className?: string;
  children:
    | React.ReactNode
    | ((fieldProps: {
        id: string;
        'aria-invalid': boolean;
        'aria-describedby'?: string;
      }) => React.ReactNode);
}

/**
 * Compound form field wrapper for <select>, <textarea>, and custom controls.
 * Pairs <label htmlFor>, error (<p role="alert">), and helperText with stable IDs.
 */
export function FormField({
  label,
  htmlFor,
  error,
  helperText,
  required = false,
  className = '',
  children,
}: FormFieldProps) {
  const generatedId = useId();
  const fieldId = htmlFor || generatedId;
  const errorId = `${fieldId}-error`;
  const helperId = `${fieldId}-helper`;
  const describedBy = error ? errorId : helperText ? helperId : undefined;

  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      <label
        htmlFor={fieldId}
        className="text-sm font-medium text-slate-700 flex items-center gap-0.5"
      >
        <span>{label}</span>
        {required && (
          <span className="text-rose-500" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {typeof children === 'function'
        ? children({
            id: fieldId,
            'aria-invalid': Boolean(error),
            'aria-describedby': describedBy,
          })
        : children}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="text-xs font-medium text-rose-600 flex items-center gap-1 mt-0.5"
        >
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
            error
          </span>
          <span>{error}</span>
        </p>
      )}

      {!error && helperText && (
        <p id={helperId} className="text-xs font-normal text-slate-500 mt-0.5">
          {helperText}
        </p>
      )}
    </div>
  );
}

export interface FormFieldGroupProps {
  legend: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Semantic <fieldset> + <legend> wrapper for radio groups, role switchers,
 * and multi-input date/gender groups per design.md Section 6.
 */
export function FormFieldGroup({
  legend,
  error,
  helperText,
  required = false,
  className = '',
  children,
}: FormFieldGroupProps) {
  const generatedId = useId();
  const errorId = `${generatedId}-error`;
  const helperId = `${generatedId}-helper`;

  return (
    <fieldset
      className={`flex flex-col gap-1.5 w-full border-0 p-0 m-0 ${className}`}
      aria-describedby={error ? errorId : helperText ? helperId : undefined}
    >
      <legend className="text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-0.5">
        <span>{legend}</span>
        {required && (
          <span className="text-rose-500" aria-hidden="true">
            *
          </span>
        )}
      </legend>

      {children}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="text-xs font-medium text-rose-600 flex items-center gap-1 mt-1"
        >
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
            error
          </span>
          <span>{error}</span>
        </p>
      )}

      {!error && helperText && (
        <p id={helperId} className="text-xs font-normal text-slate-500 mt-1">
          {helperText}
        </p>
      )}
    </fieldset>
  );
}
