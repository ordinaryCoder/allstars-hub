'use client';

import React, { useState, useEffect, useMemo } from 'react';

export interface DobInputProps {
  id?: string;
  name?: string;
  label?: string;
  value: string; // Expected format: YYYY-MM-DD
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md';
}

const MONTHS = [
  { value: '1', label: 'January' },
  { value: '2', label: 'February' },
  { value: '3', label: 'March' },
  { value: '4', label: 'April' },
  { value: '5', label: 'May' },
  { value: '6', label: 'June' },
  { value: '7', label: 'July' },
  { value: '8', label: 'August' },
  { value: '9', label: 'September' },
  { value: '10', label: 'October' },
  { value: '11', label: 'November' },
  { value: '12', label: 'December' },
] as const;

export function DobInput({
  id = 'dob',
  name = 'dob',
  label,
  value,
  onChange,
  required = false,
  disabled = false,
  size = 'md',
}: DobInputProps) {
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');

  // Synchronize internal state when value prop changes externally
  useEffect(() => {
    if (value) {
      const [y, m, d] = value.split('-');
      if (y && m && d) {
        setYear(y);
        setMonth(parseInt(m, 10).toString());
        setDay(parseInt(d, 10).toString());
      }
    } else {
      setDay('');
      setMonth('');
      setYear('');
    }
  }, [value]);

  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const years = useMemo(
    () => Array.from({ length: 100 }, (_, i) => (currentYear - i).toString()),
    [currentYear]
  );

  const daysInMonth = useMemo(() => {
    if (!month) return 31;
    const y = year ? parseInt(year, 10) : 2000;
    const m = parseInt(month, 10);
    return new Date(y, m, 0).getDate();
  }, [month, year]);

  const days = useMemo(
    () => Array.from({ length: daysInMonth }, (_, i) => (i + 1).toString()),
    [daysInMonth]
  );

  const handleDateChange = (type: 'day' | 'month' | 'year', val: string) => {
    let newDay = type === 'day' ? val : day;
    let newMonth = type === 'month' ? val : month;
    let newYear = type === 'year' ? val : year;

    if ((type === 'month' || type === 'year') && newMonth && newDay) {
      const targetYear = newYear ? parseInt(newYear, 10) : 2000;
      const targetMonth = parseInt(newMonth, 10);
      const maxDays = new Date(targetYear, targetMonth, 0).getDate();
      if (parseInt(newDay, 10) > maxDays) {
        newDay = maxDays.toString();
      }
    }

    setDay(newDay);
    setMonth(newMonth);
    setYear(newYear);

    if (newDay && newMonth && newYear) {
      const formattedDay = newDay.padStart(2, '0');
      const formattedMonth = newMonth.padStart(2, '0');
      onChange(`${newYear}-${formattedMonth}-${formattedDay}`);
    } else {
      onChange('');
    }
  };

  const selectClasses =
    size === 'sm'
      ? 'h-10 px-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus-visible:focus:ring-2 focus:outline-none focus-visible:focus:ring-slate-900 focus:outline-none transition-all hover:border-slate-300 cursor-pointer disabled:opacity-50 disabled:bg-slate-50'
      : 'h-12 px-3 bg-white border border-gray-300 rounded-xl text-base text-gray-900 focus:outline-none focus-visible:focus:ring-2 focus:outline-none focus-visible:focus:ring-black focus:outline-none focus:border-transparent transition-all hover:border-gray-400 cursor-pointer disabled:opacity-50 disabled:bg-gray-50';

  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-sm font-medium text-gray-900" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="flex gap-2 sm:gap-3 w-full">
        <select
          value={month}
          onChange={(e) => handleDateChange('month', e.target.value)}
          className={`flex-[3] ${selectClasses}`}
          required={required}
          disabled={disabled}
          aria-label="Month of birth"
        >
          <option value="" disabled>
            Month
          </option>
          {MONTHS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>

        <select
          value={day}
          onChange={(e) => handleDateChange('day', e.target.value)}
          className={`flex-[2] ${selectClasses}`}
          required={required}
          disabled={disabled}
          aria-label="Day of birth"
        >
          <option value="" disabled>
            Day
          </option>
          {days.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <select
          value={year}
          onChange={(e) => handleDateChange('year', e.target.value)}
          className={`flex-[3] ${selectClasses}`}
          required={required}
          disabled={disabled}
          aria-label="Year of birth"
        >
          <option value="" disabled>
            Year
          </option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>
      <input type="hidden" id={id} name={name} value={value} />
    </div>
  );
}
