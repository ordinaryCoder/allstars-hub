const RADIUS = 42;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function AttendanceStats({
  stats,
}: {
  stats: { percentage: number; attended: number; missed: number; total: number };
}) {
  const dashOffset = CIRCUMFERENCE - (CIRCUMFERENCE * stats.percentage) / 100;

  return (
    <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <p className="text-slate-500 text-xs font-semibold mb-4 uppercase tracking-wider">
        Attendance Stats
      </p>
      <div className="flex items-center gap-8">
        <div className="relative flex items-center justify-center">
          <svg
            className="w-24 h-24 transform -rotate-90"
            role="img"
            aria-label={`${stats.percentage}% attendance rate`}
          >
            <circle
              className="text-slate-100"
              cx="48"
              cy="48"
              fill="transparent"
              r={RADIUS}
              stroke="currentColor"
              strokeWidth="8"
            />
            <circle
              className="text-emerald-500 transition-all duration-1000 ease-out"
              cx="48"
              cy="48"
              fill="transparent"
              r={RADIUS}
              stroke="currentColor"
              strokeDasharray={CIRCUMFERENCE.toFixed(2)}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              strokeWidth="8"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center" aria-hidden="true">
            <span className="text-2xl font-bold text-slate-900">{stats.percentage}%</span>
          </div>
        </div>
        <div className="flex-1 grid grid-cols-1 gap-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span className="text-slate-600 text-sm">Attended</span>
            </div>
            <span className="text-sm font-medium text-slate-900">{stats.attended}</span>
          </div>
          <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500" aria-hidden="true" />
              <span className="text-slate-600 text-sm">Missed</span>
            </div>
            <span className="text-sm font-medium text-slate-900">{stats.missed}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-slate-300" aria-hidden="true" />
              <span className="text-slate-600 text-sm">Total Sessions</span>
            </div>
            <span className="text-sm font-medium text-slate-900">{stats.total}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
