import Link from 'next/link';
import { requireRole } from '@/lib/dal';
import { TodaySessions } from './_components/TodaySessions';
import { prisma } from '@packages/database';

export default async function DashboardPage() {
  const user = await requireRole('coach');

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const todaySessions = await prisma.session.findMany({
    where: {
      start_time: {
        gte: today,
        lt: tomorrow,
      },
      OR: [
        { coach_id: user.id },
        { created_by: user.id },
        {
          coach_id: null,
          location: {
            coachLocations: {
              some: { user_id: user.id },
            },
          },
        },
      ],
    },
    include: {
      location: true,
      attendance: { select: { id: true } },
    },
    orderBy: { start_time: 'asc' },
  });
  
  const now = new Date();
  const futureSessionsCount = todaySessions.filter(
    (s) => new Date(s.start_time) > now && s.attendance.length === 0
  ).length;

  return (
    <main className="flex-1 px-4 py-6 flex flex-col gap-6">
      <CreateSessionCard futureSessionsCount={futureSessionsCount} />
      <TodaySessions sessions={todaySessions} />
    </main>
  );
}

// --- Components ---

function CreateSessionCard({ futureSessionsCount }: { futureSessionsCount: number }) {
  return (
    <section className="grid grid-cols-2 gap-3">
      <div className="col-span-2 bg-slate-900 rounded-2xl p-5 shadow-md flex flex-col justify-between min-h-[100px] relative overflow-hidden group">
        {futureSessionsCount > 0 && (
          <div className="relative z-10 mb-3">
            <p className="text-sm text-slate-400">
              {futureSessionsCount} session{futureSessionsCount !== 1 ? 's' : ''} scheduled for today
            </p>
          </div>
        )}
        <Link
          href="/coach/new-session"
          className="relative z-10 w-full bg-white text-slate-900 text-sm font-semibold py-3 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">add_circle</span>
          Mark Attendance
        </Link>
        <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
          <span className="material-symbols-outlined text-[140px]" aria-hidden="true" style={{ fontVariationSettings: "'FILL' 1" }}>sports_soccer</span>
        </div>
      </div>
    </section>
  );
}
