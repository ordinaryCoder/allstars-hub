'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';

export function BottomNavBar({ currentTab }: { currentTab?: string }) {
  const pathname = usePathname() || '';
  const searchParams = useSearchParams();

  let activeTab = currentTab;
  if (!activeTab) {
    if (pathname.startsWith('/admin/create-session')) {
      activeTab = 'schedule';
    } else if (pathname.startsWith('/admin/payments')) {
      activeTab = 'payments';
    } else if (
      searchParams.get('tab') === 'users' ||
      pathname.startsWith('/admin/players') ||
      pathname.startsWith('/admin/pending-users')
    ) {
      activeTab = 'users';
    } else {
      activeTab = 'home';
    }
  }

  return (
    <nav
      aria-label="Admin navigation"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50 flex justify-around items-center h-16 md:h-20 px-2 pb-safe bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-sm"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <Link
        href="/admin?tab=home"
        aria-current={activeTab === 'home' ? 'page' : undefined}
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
          activeTab === 'home'
            ? 'text-slate-900 bg-slate-100 font-semibold'
            : 'text-slate-500 hover:bg-slate-50'
        }`}
      >
        <span
          className="material-symbols-outlined"
          aria-hidden="true"
          style={{
            fontVariationSettings: activeTab === 'home' ? "'FILL' 1" : "'FILL' 0",
          }}
        >
          home
        </span>
        <span className="text-xs font-medium mt-0.5">Home</span>
      </Link>
      <Link
        href="/admin/create-session"
        aria-current={activeTab === 'create-session' || activeTab === 'schedule' ? 'page' : undefined}
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
          activeTab === 'create-session' || activeTab === 'schedule'
            ? 'text-slate-900 bg-slate-100 font-semibold'
            : 'text-slate-500 hover:bg-slate-50'
        }`}
      >
        <span
          className="material-symbols-outlined"
          aria-hidden="true"
          style={{
            fontVariationSettings:
              activeTab === 'create-session' || activeTab === 'schedule'
                ? "'FILL' 1"
                : "'FILL' 0",
          }}
        >
          calendar_month
        </span>
        <span className="text-xs font-medium mt-0.5">Schedule</span>
      </Link>
      <Link
        href="/admin/payments"
        aria-current={activeTab === 'payments' ? 'page' : undefined}
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
          activeTab === 'payments'
            ? 'text-slate-900 bg-slate-100 font-semibold'
            : 'text-slate-500 hover:bg-slate-50'
        }`}
      >
        <span
          className="material-symbols-outlined"
          aria-hidden="true"
          style={{
            fontVariationSettings: activeTab === 'payments' ? "'FILL' 1" : "'FILL' 0",
          }}
        >
          payments
        </span>
        <span className="text-xs font-medium mt-0.5">Payments</span>
      </Link>
      <Link
        href="/admin?tab=users"
        aria-current={activeTab === 'users' ? 'page' : undefined}
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
          activeTab === 'users'
            ? 'text-slate-900 bg-slate-100 font-semibold'
            : 'text-slate-500 hover:bg-slate-50'
        }`}
      >
        <span
          className="material-symbols-outlined"
          aria-hidden="true"
          style={{
            fontVariationSettings: activeTab === 'users' ? "'FILL' 1" : "'FILL' 0",
          }}
        >
          group
        </span>
        <span className="text-xs font-medium mt-0.5">Users</span>
      </Link>
    </nav>
  );
}
