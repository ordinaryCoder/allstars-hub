'use client';

interface SearchInputProps {
  value: string;
  onChange: (val: string) => void;
}

export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div className="relative w-full">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]" aria-hidden="true">
        search
      </span>
      <input
        type="search"
        aria-label="Search users"
        placeholder="Search by name, email, or mobile..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-[44px] pl-10 pr-9 bg-white border border-slate-200 rounded-xl text-[14px] font-medium text-slate-900 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-slate-900 focus:border-transparent outline-none shadow-sm transition-all"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
        </button>
      )}
    </div>
  );
}
