'use client';

import React, { useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('App Route Error:', error);
  }, [error]);

  return (
    <AppShell hasBottomNav={false}>
      <header className="sticky top-0 w-full z-40 flex items-center justify-between px-4 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
            <span className="material-symbols-outlined text-slate-900 text-xl" aria-hidden="true">
              sports_basketball
            </span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">AllStars Academy</h1>
        </div>
      </header>

      <div className="flex-1 w-full px-6 py-12 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 rounded-2xl bg-rose-50 border border-rose-200 shadow-sm flex items-center justify-center mb-6">
          <span className="material-symbols-outlined text-[48px] text-rose-600" aria-hidden="true">
            warning
          </span>
        </div>

        <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-2">
          Something went wrong
        </h2>
        <p className="text-sm font-medium text-slate-500 max-w-[300px] mb-8">
          An unexpected error occurred while loading this view. You can try reloading or return home.
        </p>

        <div className="w-full space-y-3 max-w-xs">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition-all active:scale-[0.98] flex items-center justify-center text-sm shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
          >
            Try Again
          </button>
          <a
            href="/"
            className="w-full h-12 bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 font-semibold rounded-xl transition-all flex items-center justify-center text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
          >
            Return to Dashboard
          </a>
        </div>
      </div>
    </AppShell>
  );
}
