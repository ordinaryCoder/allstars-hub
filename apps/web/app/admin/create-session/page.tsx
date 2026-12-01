import { requireRole } from '@/lib/dal';
import { prisma } from '@packages/database';
import { CreateSessionForm, type LocationItem, type CoachItem } from './_components/CreateSessionForm';

export default async function CreateSessionPage() {
  await requireRole('admin');

  const [rawLocations, activeUsers] = await Promise.all([
    prisma.location.findMany({
      where: { academy: { is_active: true } },
      select: { id: true, name: true, address: true },
      orderBy: { name: 'asc' },
    }),
    prisma.user.findMany({
      where: { status: 'ACTIVE' },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        academy_roles: { select: { permissions: true } },
        coachLocations: { select: { location: { select: { name: true } } } },
      },
      orderBy: { first_name: 'asc' },
    }),
  ]);

  const locations: LocationItem[] = rawLocations.map((l) => ({
    id: l.id,
    name: l.name,
    address: l.address,
  }));

  const coaches: CoachItem[] = activeUsers
    .filter((u) => {
      const perms = u.academy_roles?.[0]?.permissions;
      if (!perms) return false;
      const permStr = Array.isArray(perms) ? perms.join(',').toLowerCase() : String(perms).toLowerCase();
      return permStr.includes('coach') || (!permStr.includes('player') && !permStr.includes('parent'));
    })
    .map((c) => ({
      id: c.id,
      name: `${c.first_name} ${c.last_name}`.trim(),
      email: c.email,
      assignedLocations: c.coachLocations.map((cl) => cl.location.name).join(', ') || 'Academy Coach',
    }));

  return (
    <main className="flex-1 p-4 space-y-6">
      <CreateSessionForm locations={locations} coaches={coaches} />
    </main>
  );
}
