import { prisma } from '@packages/database';
import { requireRole } from '@/lib/dal';
import {
  AttendanceReportView,
  RecordedSessionItem,
  LowAttendancePlayerItem,
} from './_components/AttendanceReportView';
import { PerformanceData } from '../_components/PerformanceTrack';

export const revalidate = 30;

export default async function AttendanceReportPage() {
  const user = await requireRole('coach');

  const now = new Date();
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  const thirtyDaysAgo = new Date(today);
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  // Execute all queries in parallel
  const [
    activeLocationPlayers,
    totalLocationPlayersCount,
    pastPerformanceSessions,
    sessions,
  ] = await Promise.all([
    prisma.player.findMany({
      where: {
        location: {
          coachLocations: { some: { user_id: user.id } },
        },
        is_active: true,
      },
      select: { id: true },
    }),
    prisma.player.count({
      where: {
        location: {
          coachLocations: { some: { user_id: user.id } },
        },
      },
    }),
    prisma.session.findMany({
      where: {
        OR: [
          { coach_id: user.id },
          { created_by: user.id },
        ],
        start_time: { gte: thirtyDaysAgo },
      },
      select: {
        start_time: true,
        attendance: {
          where: {
            player: { is_active: true },
          },
          select: {
            player_id: true,
            status: true,
          },
        },
      },
    }),
    prisma.session.findMany({
      where: {
        OR: [
          { coach_id: user.id },
          { created_by: user.id },
        ],
      },
      select: {
        id: true,
        start_time: true,
        location: { select: { name: true } },
        _count: { select: { attendance: true } },
        attendance: {
          where: {
            player: { is_active: true },
          },
          select: {
            player_id: true,
            status: true,
            player: { select: { first_name: true, last_name: true, is_active: true } },
          },
        },
      },
      orderBy: { start_time: 'desc' },
      take: 100,
    }),
  ]);

  const locationPlayerIdsSet = new Set(activeLocationPlayers.map((p) => p.id));

  let weeklyMarked = 0;
  let weeklyPresent = 0;
  const weeklyAttendedPlayers = new Set<string>();

  let monthlyMarked = 0;
  let monthlyPresent = 0;
  const monthlyAttendedPlayers = new Set<string>();

  pastPerformanceSessions.forEach((session) => {
    const isWeekly = session.start_time >= sevenDaysAgo;

    session.attendance.forEach((att) => {
      monthlyMarked++;
      if (att.status === 'PRESENT' || att.status === 'LATE') {
        monthlyPresent++;
        if (locationPlayerIdsSet.has(att.player_id)) {
          monthlyAttendedPlayers.add(att.player_id);
        }
      }

      if (isWeekly) {
        weeklyMarked++;
        if (att.status === 'PRESENT' || att.status === 'LATE') {
          weeklyPresent++;
          if (locationPlayerIdsSet.has(att.player_id)) {
            weeklyAttendedPlayers.add(att.player_id);
          }
        }
      }
    });
  });

  const performanceData: PerformanceData = {
    weeklyAvgAttendance: weeklyMarked > 0 ? Math.round((weeklyPresent / weeklyMarked) * 100) : 0,
    monthlyAvgAttendance: monthlyMarked > 0 ? Math.round((monthlyPresent / monthlyMarked) * 100) : 0,
    weeklyActivePlayers: weeklyAttendedPlayers.size,
    monthlyActivePlayers: monthlyAttendedPlayers.size,
    totalLocationPlayers: totalLocationPlayersCount,
  };

  const recordedSessions: RecordedSessionItem[] = sessions.map((session) => {
    const dateStr = new Date(session.start_time).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    const timeStr = new Date(session.start_time).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });

    const sessionPresent = session.attendance.filter(
      (a) => a.status === 'PRESENT' || a.status === 'LATE'
    ).length;
    const sessionTotal = session._count.attendance;
    const sessionRate = sessionTotal > 0 ? Math.round((sessionPresent / sessionTotal) * 100) : 0;

    return {
      id: session.id,
      locationName: session.location?.name || 'Assigned Location',
      dateStr,
      timeStr,
      sessionPresent,
      sessionTotal,
      sessionRate,
    };
  });

  // 4. Calculate low attendance players (< 80%) for strictly ACTIVE players
  const playerStatsMap = new Map<
    string,
    { name: string; locationName: string; expected: number; attended: number }
  >();

  sessions.forEach((session) => {
    session.attendance.forEach((att) => {
      // Exclude inactive players (safety check)
      if (att.player?.is_active === false) return;

      const playerId = att.player_id;
      const playerName = att.player ? `${att.player.first_name} ${att.player.last_name}` : 'Player';
      const locationName = session.location?.name || 'Assigned Location';

      const existing = playerStatsMap.get(playerId) || {
        name: playerName,
        locationName,
        expected: 0,
        attended: 0,
      };
      existing.expected += 1;
      if (att.status === 'PRESENT' || att.status === 'LATE') {
        existing.attended += 1;
      }
      playerStatsMap.set(playerId, existing);
    });
  });

  const lowAttendancePlayers: LowAttendancePlayerItem[] = Array.from(playerStatsMap.entries())
    .map(([id, data]) => {
      const percentage = data.expected > 0 ? Math.round((data.attended / data.expected) * 100) : 0;
      return {
        id,
        name: data.name,
        locationName: data.locationName,
        attendancePercentage: percentage,
        absences: data.expected - data.attended,
      };
    })
    .filter((p) => p.attendancePercentage < 80 && p.absences > 0)
    .sort((a, b) => a.attendancePercentage - b.attendancePercentage);

  return (
    <main className="px-4 py-6 flex-1">
      <AttendanceReportView
        performanceData={performanceData}
        recordedSessions={recordedSessions}
        lowAttendancePlayers={lowAttendancePlayers}
      />
    </main>
  );
}
