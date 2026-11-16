'use client';

import React, { useRef } from 'react';

export interface DateSelectorProps {
  id?: string;
  name?: string;
  label?: string;
  value: string; // Format: YYYY-MM-DD
  onChange: (value: string) => void;
  min?: string;
  max?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

export function DateSelector({
  id = 'date-selector',
  name = 'date',
  label,
  value,
  onChange,
  min,
  max,
  required = false,
  disabled = false,
  className = '',
}: DateSelectorProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleContainerClick = () => {
    if (disabled) return;
    if (inputRef.current) {
      if ('showPicker' in HTMLInputElement.prototype) {
        inputRef.current.showPicker();
      } else {
        inputRef.current.focus();
      }
    }
  };

  const formattedDisplay = React.useMemo(() => {
    if (!value) return '';
    try {
      const [year, month, day] = value.split('-').map(Number);
      const d = new Date(year, month - 1, day);
      if (isNaN(d.getTime())) return value;
      return d.toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return value;
    }
  }, [value]);

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="block text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-slate-400 text-base" aria-hidden="true">
            calendar_today
          </span>
          {label}
        </label>
      )}

      <div
        onClick={handleContainerClick}
        className={`relative w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between cursor-pointer transition-all hover:border-slate-300 hover:bg-slate-100/70 focus-within:ring-2 focus-within:ring-slate-900 focus-within:bg-white ${
          disabled ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        <span className={`text-sm font-medium ${value ? 'text-slate-900' : 'text-slate-400'}`}>
          {formattedDisplay || 'Select a session date...'}
        </span>

        <span className="material-symbols-outlined text-slate-500 text-lg select-none" aria-hidden="true">
          event
        </span>

        <input
          ref={inputRef}
          id={id}
          name={name}
          type="date"
          min={min}
          max={max}
          value={value}
          required={required}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer pointer-events-auto"
        />
      </div>
    </div>
  );
}
