import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';

export const metadata = {
  title: 'Page Not Found | AllStars Hub',
  description: 'The requested page could not be found.',
};

export default function NotFoundPage() {
  return (
    <AppShell hasBottomNav={false}>
      {/* TopAppBar */}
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

      {/* Main Content */}
      <div className="flex-1 w-full px-6 py-12 flex flex-col items-center justify-center text-center">
        {/* Error Visual */}
        <div className="relative mb-8 w-full flex flex-col items-center">
          <div className="relative w-32 h-32 mb-6 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-[64px] text-rose-600" aria-hidden="true">
              error
            </span>
          </div>

          <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-2">
            Page Not Found
          </h2>
          <p className="text-sm font-medium text-slate-500 max-w-[300px] mx-auto">
            The link you followed may be broken or the page may have been moved.
          </p>
        </div>

        {/* Action Button */}
        <div className="w-full space-y-3 max-w-xs">
          <Link
            href="/login"
            className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition-all active:scale-[0.98] flex items-center justify-center text-sm shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
          >
            Back to Login
          </Link>
          <Link
            href="/contactus"
            className="w-full h-12 bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 font-semibold rounded-xl transition-all flex items-center justify-center text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
