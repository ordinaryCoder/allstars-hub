const CALENDAR_GRID_CELLS = 42;
const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export function CalendarWidget({
  monthName,
  attendanceMap,
}: {
  monthName: string;
  attendanceMap: Record<number, string>;
}) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const todayDate = now.getDate();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay(); // 0 is Sun, 1 is Mon
  const startOffset = firstDay === 0 ? 6 : firstDay - 1; // Mon=0..Sun=6

  const prevMonthDays = new Date(year, month, 0).getDate();
  const pastDates = Array.from({ length: startOffset }, (_, i) => prevMonthDays - startOffset + i + 1);
  const currentDates = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const futureDates = Array.from(
    { length: CALENDAR_GRID_CELLS - (pastDates.length + currentDates.length) },
    (_, i) => i + 1
  );

  return (
    <section className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-slate-900">{monthName}</h2>
      </div>
      <div role="grid" aria-label={`${monthName} attendance calendar`}>
        <div role="row" className="grid grid-cols-7 text-center mb-4">
          {WEEKDAYS.map((d) => (
            <span key={d} role="columnheader" className="text-xs font-semibold text-slate-400 tracking-wide">
              {d}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-2 gap-x-1">
          {pastDates.map((d, i) => (
            <div key={`p-${i}`} role="gridcell" aria-disabled="true" className="h-9 flex items-center justify-center opacity-25 text-sm">
              {d}
            </div>
          ))}
          {currentDates.map((d) => {
            const status = attendanceMap[d];
            const isToday = d === todayDate;
            if (status === 'ABSENT') {
              return (
                <div
                  key={d}
                  role="gridcell"
                  aria-label={`${monthName} ${d}: Absent`}
                  className={`h-9 w-9 mx-auto flex items-center justify-center font-bold text-white bg-rose-500 rounded-full shadow-sm ${
                    isToday ? 'ring-2 ring-slate-900 ring-offset-1' : ''
                  }`}
                >
                  {d}
                </div>
              );
            }
            if (status === 'PRESENT') {
              return (
                <div
                  key={d}
                  role="gridcell"
                  aria-label={`${monthName} ${d}: Present`}
                  className={`h-9 w-9 mx-auto flex items-center justify-center font-bold text-white bg-emerald-500 rounded-full shadow-sm ${
                    isToday ? 'ring-2 ring-slate-900 ring-offset-1' : ''
                  }`}
                >
                  {d}
                </div>
              );
            }
            if (status === 'LATE') {
              return (
                <div
                  key={d}
                  role="gridcell"
                  aria-label={`${monthName} ${d}: Late`}
                  className={`h-9 w-9 mx-auto flex items-center justify-center font-bold text-white bg-amber-500 rounded-full shadow-sm ${
                    isToday ? 'ring-2 ring-slate-900 ring-offset-1' : ''
                  }`}
                >
                  {d}
                </div>
              );
            }
            return (
              <div
                key={d}
                role="gridcell"
                aria-current={isToday ? 'date' : undefined}
                className={`h-9 w-9 mx-auto flex items-center justify-center text-sm rounded-full ${
                  isToday ? 'bg-slate-100 font-bold text-slate-900 ring-1 ring-slate-300' : 'text-slate-700'
                }`}
              >
                {d}
              </div>
            );
          })}
          {futureDates.map((d, i) => (
            <div key={`f-${i}`} role="gridcell" aria-disabled="true" className="h-9 flex items-center justify-center opacity-25 text-sm">
              {d}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-emerald-500 rounded-full" aria-hidden="true" />
          <span className="text-xs font-semibold text-slate-500 uppercase">Present</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-rose-500 rounded-full" aria-hidden="true" />
          <span className="text-xs font-semibold text-slate-500 uppercase">Absent</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-amber-500 rounded-full" aria-hidden="true" />
          <span className="text-xs font-semibold text-slate-500 uppercase">Late</span>
        </div>
      </div>
    </section>
  );
}
