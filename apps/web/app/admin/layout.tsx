import { Suspense } from 'react';
import { requireRole } from '@/lib/dal';
import { prisma } from '@packages/database';
import { signOut } from '@/app/(auth)/_actions/auth';
import { TopAppBar } from '@/components/layout/TopAppBar';
import { BottomNavBar } from '@/app/admin/_components/BottomNavBar';
import { HeaderProvider } from '@/components/layout/HeaderContext';
import { AppShell } from '@/components/layout/AppShell';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireRole('admin');

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: { first_name: true, last_name: true },
  });

  const adminName = dbUser
    ? `${dbUser.first_name} ${dbUser.last_name}`.trim()
    : user.email || 'Admin';

  const adminInitials = dbUser
    ? `${dbUser.first_name?.[0] || ''}${dbUser.last_name?.[0] || ''}`.toUpperCase() || 'A'
    : (user.email?.[0] || 'A').toUpperCase();

  return (
    <HeaderProvider>
      <AppShell hasBottomNav={true}>
        <TopAppBar
          userName={adminName}
          initials={adminInitials}
          signOut={signOut}
        />
        <div className="flex-1 flex flex-col">{children}</div>
        <Suspense fallback={null}>
          <BottomNavBar />
        </Suspense>
      </AppShell>
    </HeaderProvider>
  );
}
