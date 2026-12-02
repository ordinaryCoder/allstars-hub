'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function BottomNav({
  currentTab,
}: {
  currentTab?: 'home' | 'payments' | 'profile';
}) {
  const pathname = usePathname() || '';

  let activeTab = currentTab;
  if (!activeTab) {
    if (pathname.startsWith('/player/payments')) {
      activeTab = 'payments';
    } else if (pathname.startsWith('/player/profile')) {
      activeTab = 'profile';
    } else {
      activeTab = 'home';
    }
  }

  const isHome = activeTab === 'home';
  const isPayments = activeTab === 'payments';
  const isProfile = activeTab === 'profile';

  return (
    <nav
      aria-label="Player navigation"
      className="fixed bottom-0 left-0 right-0 max-w-md mx-auto w-full z-50 flex justify-around items-center h-16 md:h-20 px-2 pb-safe bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-sm"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <Link
        aria-current={isHome ? 'page' : undefined}
        className={`flex flex-col items-center justify-center rounded-xl px-3 py-1 active:scale-95 transition-all ${
          isHome
            ? 'text-slate-900 bg-slate-100 font-semibold'
            : 'text-slate-500 hover:text-slate-700'
        }`}
        href="/player"
      >
        <span
          className="material-symbols-outlined"
          aria-hidden="true"
          style={{ fontVariationSettings: isHome ? "'FILL' 1" : "'FILL' 0" }}
        >
          home
        </span>
        <span className="text-xs font-medium">Home</span>
      </Link>
      <Link
        aria-current={isPayments ? 'page' : undefined}
        className={`flex flex-col items-center justify-center rounded-xl px-3 py-1 active:scale-95 transition-all ${
          isPayments
            ? 'text-slate-900 bg-slate-100 font-semibold'
            : 'text-slate-500 hover:text-slate-700'
        }`}
        href="/player/payments"
      >
        <span
          className="material-symbols-outlined"
          aria-hidden="true"
          style={{ fontVariationSettings: isPayments ? "'FILL' 1" : "'FILL' 0" }}
        >
          payments
        </span>
        <span className="text-xs font-medium">Payments</span>
      </Link>
      <Link
        aria-current={isProfile ? 'page' : undefined}
        className={`flex flex-col items-center justify-center rounded-xl px-3 py-1 active:scale-95 transition-all ${
          isProfile
            ? 'text-slate-900 bg-slate-100 font-semibold'
            : 'text-slate-500 hover:text-slate-700'
        }`}
        href="/player/profile"
      >
        <span
          className="material-symbols-outlined"
          aria-hidden="true"
          style={{ fontVariationSettings: isProfile ? "'FILL' 1" : "'FILL' 0" }}
        >
          person
        </span>
        <span className="text-xs font-medium">Profile</span>
      </Link>
    </nav>
  );
}
