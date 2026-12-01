import { requireRole } from '@/lib/dal';
import { prisma } from '@packages/database';
import AttendanceRoster from './_components/AttendanceRoster';
import { saveAttendance } from './_actions/action';

export default async function NewSessionPage({ searchParams }: { searchParams: Promise<{ locationId?: string; sessionId?: string }> }) {
  const user = await requireRole('coach');

  const resolvedParams = await searchParams;
  const sessionId = resolvedParams.sessionId || undefined;
  const targetLocationId = resolvedParams.locationId;

  // 1. Fetch locations assigned to the coach (and players in parallel if locationId is known)
  const [coachLocations, initialPlayers] = await Promise.all([
    prisma.coachLocation.findMany({
      where: { user_id: user.id },
      include: { location: true },
    }),
    targetLocationId
      ? prisma.player.findMany({
          where: { location_id: targetLocationId, is_active: true },
          orderBy: { first_name: 'asc' },
          select: { id: true, first_name: true, last_name: true },
        })
      : Promise.resolve(null),
  ]);

  const locations = coachLocations.map(cl => ({
    id: cl.location.id,
    name: cl.location.name,
    address: cl.location.address,
  }));

  // Auto-select first location if coach has locations and none is explicitly selected
  const selectedLocationId = targetLocationId || (locations.length > 0 ? locations[0].id : '');
  const selectedLocation = locations.find(l => l.id === selectedLocationId);

  // 2. Fetch players for the selected location if not already fetched
  let players: { id: string; firstName: string; lastName: string }[] = [];
  
  if (targetLocationId && initialPlayers) {
    players = initialPlayers.map(p => ({
      id: p.id,
      firstName: p.first_name,
      lastName: p.last_name,
    }));
  } else if (selectedLocationId) {
    const dbPlayers = await prisma.player.findMany({
      where: {
        location_id: selectedLocationId,
        is_active: true,
      },
      orderBy: { first_name: 'asc' },
      select: {
        id: true,
        first_name: true,
        last_name: true,
      },
    });

    players = dbPlayers.map(p => ({
      id: p.id,
      firstName: p.first_name,
      lastName: p.last_name,
    }));
  }

  const playersByLocation = selectedLocation ? [{
    locationId: selectedLocation.id,
    locationName: selectedLocation.name,
    players,
  }] : [];

  return (
    <AttendanceRoster 
      locations={locations}
      selectedLocationId={selectedLocationId}
      playersByLocation={playersByLocation} 
      sessionId={sessionId}
      onSave={saveAttendance} 
    />
  );
}
