'use client';

import React, { useEffect } from 'react';

export default function PlayerError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Player Module Error:', error);
  }, [error]);

  return (
    <div className="flex-1 w-full p-6 flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200 shadow-sm flex items-center justify-center mb-4">
        <span className="material-symbols-outlined text-[32px] text-rose-600" aria-hidden="true">
          person
        </span>
      </div>

      <h2 className="text-lg font-bold tracking-tight text-slate-900 mb-1">
        Unable to load athlete data
      </h2>
      <p className="text-xs font-medium text-slate-500 max-w-[280px] mb-6">
        There was an issue fetching your profile or attendance records.
      </p>

      <button
        type="button"
        onClick={() => reset()}
        className="w-full max-w-xs h-11 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition-all active:scale-[0.98] flex items-center justify-center text-xs shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
      >
        Retry
      </button>
    </div>
  );
}
