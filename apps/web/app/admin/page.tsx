import { redirect } from 'next/navigation'
import { requireRole } from '@/lib/dal'
import { prisma } from '@packages/database'
import { UserManagementBoard } from './_components/UserManagementBoard'
import { TopAppBar } from '@/components/layout/TopAppBar'
import { AppShell } from '@/components/layout/AppShell'
import { HomeTab } from './_components/HomeTab'
import { BottomNavBar } from './_components/BottomNavBar'
import { signOut } from '@/app/(auth)/_actions/auth'

export default async function AdminPage({
  searchParams,
}: {
  searchParams?: Promise<{ tab?: string }>
}) {
  const params = await searchParams
  const tab = params?.tab || 'home'

  if (tab === 'create-session' || tab === 'schedule') {
    redirect('/admin/create-session')
  }

  const user = await requireRole('admin')

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: { first_name: true, last_name: true },
  })

  const adminName = dbUser
    ? `${dbUser.first_name} ${dbUser.last_name}`.trim()
    : (user.user_metadata?.first_name ? `${user.user_metadata.first_name} ${user.user_metadata.last_name || ''}`.trim() : user.email || 'Admin')

  const adminInitials = dbUser
    ? `${dbUser.first_name?.[0] || ''}${dbUser.last_name?.[0] || ''}`.toUpperCase() || 'A'
    : (user.email?.[0] || 'A').toUpperCase()

  return (
    <AppShell>
      <TopAppBar
        title={tab === 'users' ? 'Users' : 'Home'}
        userName={adminName}
        initials={adminInitials}
        signOut={signOut}
      />
      
      <div className="flex-1 p-4 space-y-6">
        {tab === 'home' && <HomeTab />}
        {tab === 'users' && <UserManagementBoard />}
        {tab !== 'home' && tab !== 'users' && (
          <div className="flex items-center justify-center h-64 text-slate-500">
            Content for {tab} coming soon.
          </div>
        )}
      </div>

      <BottomNavBar currentTab={tab} />
    </AppShell>
  )
}
