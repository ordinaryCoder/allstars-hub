import Link from 'next/link';
import { signOut } from '@/app/(auth)/_actions/auth';
import { AppShell } from '@/components/layout/AppShell';

export const metadata = {
  title: 'Access Restricted | AllStars Hub',
  description: 'You do not have permission to view this page.',
};

export default async function UnauthorizedPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const resolvedParams = await searchParams;
  const email: string | undefined = resolvedParams?.email;

  return (
    <AppShell hasBottomNav={false}>
      {/* TopAppBar */}
      <header className="sticky top-0 w-full z-40 flex items-center justify-between px-4 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
            <span className="material-symbols-outlined text-slate-900 text-xl" aria-hidden="true">
              sports_basketball
            </span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">AllStars Academy</h1>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 w-full px-6 py-12 flex flex-col items-center justify-center text-center">
        {/* Error Visual */}
        <div className="relative mb-8 flex flex-col items-center">
          <div className="w-32 h-32 rounded-2xl bg-rose-50 border border-rose-200 shadow-sm flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-[64px] text-rose-600" aria-hidden="true">
              lock_person
            </span>
          </div>

          <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-2">
            Access Restricted
          </h2>
          <p className="text-sm font-medium text-slate-500 max-w-[320px] mx-auto">
            {email ? (
              <>
                The account <span className="font-semibold text-slate-900">{email}</span> does not have permission to view this page.
              </>
            ) : (
              'You do not have permission to view this page.'
            )}
            {' '}Please contact your academy administrator.
          </p>
        </div>

        {/* Actions */}
        <div className="w-full space-y-3 max-w-xs">
          <Link
            href="/login"
            className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition-all active:scale-[0.98] flex items-center justify-center text-sm shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
          >
            Go to Login
          </Link>
          <form action={signOut} className="w-full">
            <button
              type="submit"
              className="w-full h-12 bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 font-semibold rounded-xl transition-all flex items-center justify-center text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
            >
              Sign Out
            </button>
          </form>
        </div>
      </div>
    </AppShell>
  );
}
