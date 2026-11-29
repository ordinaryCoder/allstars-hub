import { Suspense } from 'react';
import { requireRole } from '@/lib/dal';
import { prisma } from '@packages/database';
import { signOut } from '@/app/(auth)/_actions/auth';
import { TopAppBar } from '@/components/layout/TopAppBar';
import { BottomNav } from '@/components/layout/BottomNav';
import { HeaderProvider } from '@/components/layout/HeaderContext';
import { AppShell } from '@/components/layout/AppShell';

export default async function PlayerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireRole(['player', 'parent']);

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: { first_name: true, last_name: true },
  });

  const userName = dbUser?.first_name && dbUser?.last_name
    ? `${dbUser.first_name} ${dbUser.last_name}`.trim()
    : user.email?.split('@')[0] || 'Player';

  const initials = userName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <HeaderProvider>
      <AppShell hasBottomNav={true}>
        <TopAppBar
          userName={userName}
          initials={initials}
          signOut={signOut}
        />
        <div className="flex-1 flex flex-col">{children}</div>
        <Suspense fallback={null}>
          <BottomNav />
        </Suspense>
      </AppShell>
    </HeaderProvider>
  );
}
