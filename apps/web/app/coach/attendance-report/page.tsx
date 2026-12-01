import { requireRole } from '@/lib/dal';
import { AttendanceReportView } from './_components/AttendanceReportView';
import { getAttendanceReportData } from './_lib/getAttendanceReportData';

export const revalidate = 30;

export default async function AttendanceReportPage() {
  const user = await requireRole('coach');
  const { performanceData, recordedSessions, lowAttendancePlayers } =
    await getAttendanceReportData(user.id);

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
