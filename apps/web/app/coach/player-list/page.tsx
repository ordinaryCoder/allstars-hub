import { requireRole } from '@/lib/dal';
import { getCoachPlayersListCached } from '@/lib/cached-queries';
import { PlayerListBoard } from './_components/PlayerListBoard';

export default async function CoachPlayersListPage() {
  const user = await requireRole('coach');
  const { locations, players } = await getCoachPlayersListCached(user.id);

  return (
    <main className="flex-1 px-4 py-6">
      <PlayerListBoard players={players} locations={locations} />
    </main>
  );
}
