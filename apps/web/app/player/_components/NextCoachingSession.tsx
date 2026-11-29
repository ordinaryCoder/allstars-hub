import { DEFAULT_LOCALE } from '@/lib/constants/locale';

export interface CoachingSession {
  start_time: Date | string;
  location?: { name?: string | null } | null;
  coach?: { first_name?: string | null; last_name?: string | null } | null;
  batches?: { batch?: { name?: string | null } | null }[] | null;
}

export function NextCoachingSession({ session }: { session: CoachingSession | null }) {
  if (!session) {
    return (
      <section className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">event_available</span>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">No Upcoming Session</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Your next scheduled training session will appear here.
          </p>
        </div>
      </section>
    );
  }

  const time = new Date(session.start_time).toLocaleString(DEFAULT_LOCALE, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

  const title = session.batches?.[0]?.batch?.name || 'Upcoming Session';
  const locationName = session.location?.name || 'TBD';
  const coachName = session.coach ? `${session.coach.first_name} ${session.coach.last_name}` : 'TBD';

  return (
    <section className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 space-y-4">
      <div className="flex justify-between items-start">
        <div>
          <span className="inline-block px-2.5 py-0.5 bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold rounded-full uppercase tracking-wider mb-2">
            Next Session
          </span>
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2 flex items-center gap-2.5">
          <span className="material-symbols-outlined text-slate-400 text-[20px]" aria-hidden="true">schedule</span>
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 uppercase font-semibold">Time</span>
            <span className="text-sm font-medium text-slate-900">{time}</span>
          </div>
        </div>
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="material-symbols-outlined text-slate-400 text-[20px] shrink-0" aria-hidden="true">location_on</span>
          <div className="flex flex-col min-w-0">
            <span className="text-xs text-slate-500 uppercase font-semibold">Location</span>
            <span className="text-sm font-medium text-slate-900 truncate">{locationName}</span>
          </div>
        </div>
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="material-symbols-outlined text-slate-400 text-[20px] shrink-0" aria-hidden="true">person</span>
          <div className="flex flex-col min-w-0">
            <span className="text-xs text-slate-500 uppercase font-semibold">Coach</span>
            <span className="text-sm font-medium text-slate-900 truncate">{coachName}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
