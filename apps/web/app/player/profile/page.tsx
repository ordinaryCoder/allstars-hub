import { requireRole } from '@/lib/dal';
import { getUserProfileDataCached } from '@/lib/cached-queries';
import { signOut } from '@/app/(auth)/_actions/auth';
import { ChangePasswordButton } from '@/components/ui/ChangePasswordButton';
import { getUserDisplayInfo } from '@/lib/user-display';

export default async function PlayerProfilePage() {
  const user = await requireRole(['player', 'parent']);

  const { dbUser, player } = await getUserProfileDataCached(user.id);

  const { displayName: userName, initials } = getUserDisplayInfo(
    player ?? dbUser,
    user.email,
    'Player'
  );

  return (
    <main className="flex-1 px-4 py-6 flex flex-col gap-6">
      <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col items-center text-center">
        <div className="w-20 h-20 rounded-full bg-slate-900 text-white flex items-center justify-center text-xl font-bold mb-4 shadow-sm">
          {initials}
        </div>
        <h2 className="text-xl font-bold text-slate-900">{userName}</h2>
        <p className="text-sm text-slate-500 mt-1">{player ? 'Player Account' : 'Parent Account'}</p>
      </section>

      <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">Profile Information</h3>
        
        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold text-slate-400">Registered Email</span>
          <span className="text-sm font-medium text-slate-900">{dbUser?.email || user.email}</span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold text-slate-400">Phone Number</span>
          <span className="text-sm font-medium text-slate-900">{dbUser?.mobile_number || 'Not Provided'}</span>
        </div>
      </section>

      {/* Account Security */}
      <section className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 space-y-3">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2 flex items-center gap-2">
          <span className="material-symbols-outlined text-[16px] text-slate-500" aria-hidden="true">security</span>
          Account Security
        </h3>
        <ChangePasswordButton />
      </section>

      {/* Sign Out */}
      <section>
        <form action={signOut}>
          <button
            type="submit"
            className="w-full bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-600 border border-slate-200 hover:border-rose-200 font-semibold py-3 rounded-xl transition-colors active:scale-95 flex items-center justify-center gap-2 text-sm"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">logout</span>
            Sign Out
          </button>
        </form>
      </section>
    </main>
  );
}
