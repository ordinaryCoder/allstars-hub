import { requireRole } from '@/lib/dal';
import { PlayerPaymentsView } from './_components/PlayerPaymentsView';

export default async function PlayerPaymentsPage() {
  await requireRole(['player', 'parent']);

  return <PlayerPaymentsView />;
}
