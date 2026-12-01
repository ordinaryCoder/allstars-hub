'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function CoachBottomNav({
  currentTab,
}: {
  currentTab?:
    | 'home'
    | 'player-list'
    | 'report'
    | 'reports'
    | 'attendance-report'
    | 'profile';
}) {
  const pathname = usePathname() || '';

  if (pathname.startsWith('/coach/new-session')) {
    return null;
  }

  let activeTab = currentTab;
  if (!activeTab) {
    if (pathname.startsWith('/coach/player-list')) {
      activeTab = 'player-list';
    } else if (pathname.startsWith('/coach/attendance-report')) {
      activeTab = 'reports';
    } else if (pathname.startsWith('/coach/profile')) {
      activeTab = 'profile';
    } else {
      activeTab = 'home';
    }
  }

  const isHome = activeTab === 'home';
  const isPlayers = activeTab === 'player-list';
  const isReports =
    activeTab === 'report' ||
    activeTab === 'reports' ||
    activeTab === 'attendance-report';
  const isProfile = activeTab === 'profile';

  return (
    <nav
      aria-label="Coach navigation"
      className="fixed bottom-0 left-0 right-0 max-w-md mx-auto w-full z-50 flex justify-around items-center h-16 md:h-20 px-2 pb-safe bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-sm"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <Link
        href="/coach"
        aria-current={isHome ? 'page' : undefined}
        className={`flex flex-col items-center justify-center rounded-2xl px-3 py-1.5 transition-all active:scale-95 ${
          isHome
            ? 'text-slate-900 bg-slate-100 font-semibold'
            : 'text-slate-500 hover:bg-slate-50'
        }`}
      >
        <span
          className="material-symbols-outlined"
          aria-hidden="true"
          style={{ fontVariationSettings: isHome ? "'FILL' 1" : "'FILL' 0" }}
        >
          home
        </span>
        <span className="text-xs font-medium mt-0.5">Home</span>
      </Link>

      <Link
        href="/coach/player-list"
        aria-current={isPlayers ? 'page' : undefined}
        className={`flex flex-col items-center justify-center rounded-2xl px-3 py-1.5 transition-all active:scale-95 ${
          isPlayers
            ? 'text-slate-900 bg-slate-100 font-semibold'
            : 'text-slate-500 hover:bg-slate-50'
        }`}
      >
        <span
          className="material-symbols-outlined"
          aria-hidden="true"
          style={{ fontVariationSettings: isPlayers ? "'FILL' 1" : "'FILL' 0" }}
        >
          groups
        </span>
        <span className="text-xs font-medium mt-0.5">Roster</span>
      </Link>

      <Link
        href="/coach/attendance-report"
        aria-current={isReports ? 'page' : undefined}
        className={`flex flex-col items-center justify-center rounded-2xl px-3 py-1.5 transition-all active:scale-95 ${
          isReports
            ? 'text-slate-900 bg-slate-100 font-semibold'
            : 'text-slate-500 hover:bg-slate-50'
        }`}
      >
        <span
          className="material-symbols-outlined"
          aria-hidden="true"
          style={{ fontVariationSettings: isReports ? "'FILL' 1" : "'FILL' 0" }}
        >
          calendar_today
        </span>
        <span className="text-xs font-medium mt-0.5">Schedule</span>
      </Link>

      <Link
        href="/coach/profile"
        aria-current={isProfile ? 'page' : undefined}
        className={`flex flex-col items-center justify-center rounded-2xl px-3 py-1.5 transition-all active:scale-95 ${
          isProfile
            ? 'text-slate-900 bg-slate-100 font-semibold'
            : 'text-slate-500 hover:bg-slate-50'
        }`}
      >
        <span
          className="material-symbols-outlined"
          aria-hidden="true"
          style={{ fontVariationSettings: isProfile ? "'FILL' 1" : "'FILL' 0" }}
        >
          person
        </span>
        <span className="text-xs font-medium mt-0.5">Profile</span>
      </Link>
    </nav>
  );
}
