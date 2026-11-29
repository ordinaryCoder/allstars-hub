import { requireRole } from '@/lib/dal';
import { prisma } from '@packages/database';
import {
  PastSessionsListView,
  type PastSessionItem,
} from '../../_components/sessions/PastSessionsListView';

export default async function PastSessionsPage() {
  await requireRole('admin');

  const now = new Date();
  let pastSessionsList: PastSessionItem[] = [];

  try {
    const [rawSessions, locationCounts] = await Promise.all([
      prisma.session.findMany({
        where: {
          OR: [
            { start_time: { lte: now } },
            { attendance: { some: {} } },
          ],
        },
        orderBy: { start_time: 'desc' },
        take: 50,
        select: {
          id: true,
          start_time: true,
          location_id: true,
          location: { select: { id: true, name: true } },
          coach: { select: { first_name: true, last_name: true } },
          attendance: { select: { id: true, status: true, marked_at: true } },
        },
      }),
      prisma.player.groupBy({
        by: ['location_id'],
        where: { is_active: true },
        _count: { id: true },
      }),
    ]);

    const playerCountsByLocation = new Map<string, number>();
    for (const count of locationCounts) {
      if (count.location_id) {
        playerCountsByLocation.set(count.location_id, count._count.id);
      }
    }

    for (const s of rawSessions) {
      const startTime = new Date(s.start_time);
      const sessionDateText = startTime.toLocaleDateString([], {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });

      const attendedCount = s.attendance.filter(
        (a) => a.status === 'PRESENT'
      ).length;

      const latestMarkedAt = s.attendance.reduce<Date | null>((latest, a) => {
        if (!a.marked_at) return latest;
        const current = new Date(a.marked_at);
        return !latest || current > latest ? current : latest;
      }, null);

      const markedAtText = latestMarkedAt
        ? latestMarkedAt.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })
        : startTime.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          });

      const locationTotalPlayers = s.location_id
        ? playerCountsByLocation.get(s.location_id) ?? 0
        : 0;

      const coachName = s.coach
        ? `${s.coach.first_name} ${s.coach.last_name}`.trim()
        : 'Unassigned';

      pastSessionsList.push({
        id: s.id,
        locationName: s.location?.name || 'Unknown Location',
        coachName,
        markedAtText,
        attendedCount,
        totalPlayers: Math.max(locationTotalPlayers, s.attendance.length),
        sessionDateText,
      });
    }
  } catch (e) {
    console.error('Past sessions query failed:', e);
  }

  return (
    <main className="flex-1 p-4 space-y-6">
      <PastSessionsListView sessions={pastSessionsList} />
    </main>
  );
}
