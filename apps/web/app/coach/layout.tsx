import { Suspense } from 'react';
import { requireRole } from '@/lib/dal';
import { prisma } from '@packages/database';
import { signOut } from '@/app/(auth)/_actions/auth';
import { TopAppBar } from '@/components/layout/TopAppBar';
import { CoachBottomNav } from '@/components/layout/CoachBottomNav';
import { HeaderProvider } from '@/components/layout/HeaderContext';
import { AppShell } from '@/components/layout/AppShell';
import { getUserDisplayInfo } from '@/lib/user-display';

export default async function CoachLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireRole('coach');

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: { first_name: true, last_name: true },
  });

  const { displayName: coachName, initials } = getUserDisplayInfo(
    dbUser,
    user.email,
    'Coach'
  );

  return (
    <HeaderProvider>
      <AppShell hasBottomNav={true}>
        <TopAppBar
          userName={coachName}
          initials={initials}
          signOut={signOut}
        />
        <div className="flex-1 flex flex-col">{children}</div>
        <Suspense fallback={null}>
          <CoachBottomNav />
        </Suspense>
      </AppShell>
    </HeaderProvider>
  );
}
