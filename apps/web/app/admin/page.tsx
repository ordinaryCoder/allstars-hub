import { redirect } from 'next/navigation';
import { UserManagementBoard } from './_components/UserManagementBoard';
import { HomeTab } from './_components/HomeTab';
import { HeaderSetter } from '@/components/layout/HeaderContext';

export default async function AdminPage({
  searchParams,
}: {
  searchParams?: Promise<{ tab?: string }>;
}) {
  const params = await searchParams;
  const tab = params?.tab || 'home';

  if (tab === 'create-session' || tab === 'schedule') {
    redirect('/admin/create-session');
  }

  return (
    <>
      <HeaderSetter title={tab === 'users' ? 'Users' : 'Home'} />
      <div className="flex-1 p-4 space-y-6">
        {tab === 'home' && <HomeTab />}
        {tab === 'users' && <UserManagementBoard />}
        {tab !== 'home' && tab !== 'users' && (
          <div className="flex items-center justify-center h-64 text-slate-500">
            Content for {tab} coming soon.
          </div>
        )}
      </div>
    </>
  );
}
