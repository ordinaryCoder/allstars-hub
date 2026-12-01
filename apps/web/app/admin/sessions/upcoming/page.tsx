import { requireRole } from '@/lib/dal';
import { prisma } from '@packages/database';
import {
  UpcomingSessionsListView,
  type UpcomingSessionItem,
} from '../../_components/sessions/UpcomingSessionsListView';

export default async function UpcomingSessionsPage() {
  await requireRole('admin');

  const now = new Date();
  let upcomingSessionsList: UpcomingSessionItem[] = [];

  try {
    const [rawSessions, locationCounts] = await Promise.all([
      prisma.session.findMany({
        where: {
          start_time: { gt: now },
          attendance: { none: {} },
        },
        orderBy: { start_time: 'asc' },
        take: 50,
        select: {
          id: true,
          start_time: true,
          location_id: true,
          location: { select: { id: true, name: true } },
          coach: { select: { first_name: true, last_name: true } },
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
      const coachName = s.coach
        ? `${s.coach.first_name} ${s.coach.last_name}`.trim()
        : 'Unassigned';

      const startTime = new Date(s.start_time);
      const scheduledAtText = startTime.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
      const sessionDateText = startTime.toLocaleDateString([], {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });

      const locationTotalPlayers = s.location_id
        ? playerCountsByLocation.get(s.location_id) ?? 0
        : 0;

      upcomingSessionsList.push({
        id: s.id,
        locationName: s.location?.name || 'Unknown Location',
        coachName,
        scheduledAtText,
        totalPlayers: locationTotalPlayers,
        sessionDateText,
      });
    }
  } catch (e) {
    console.error('Upcoming sessions query failed:', e);
  }

  return (
    <main className="flex-1 p-4 space-y-6">
      <UpcomingSessionsListView sessions={upcomingSessionsList} />
    </main>
  );
}
