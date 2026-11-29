/**
 * Shared Tailwind input class definitions aligned with design.md.
 * Use these directly on native <input>/<select> controls or via <TextInput>.
 */
export const INPUT_BASE_CLASS =
  'w-full h-12 bg-white border rounded-xl text-sm font-normal text-slate-900 placeholder:text-slate-400 transition-all outline-none focus-visible:ring-2 focus:outline-none disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed';

export const INPUT_DEFAULT_BORDER_CLASS =
  'border-slate-200 focus:border-slate-900 focus-visible:ring-slate-900/10';

export const INPUT_ERROR_BORDER_CLASS =
  'border-rose-300 focus:border-rose-500 focus-visible:ring-rose-200 text-rose-900';

export function getInputClassName({
  error = false,
  leftPadding = 'pl-4',
  rightPadding = 'pr-4',
  className = '',
}: {
  error?: boolean;
  leftPadding?: string;
  rightPadding?: string;
  className?: string;
} = {}): string {
  return `${INPUT_BASE_CLASS} ${leftPadding} ${rightPadding} ${
    error ? INPUT_ERROR_BORDER_CLASS : INPUT_DEFAULT_BORDER_CLASS
  } ${className}`.trim();
}
