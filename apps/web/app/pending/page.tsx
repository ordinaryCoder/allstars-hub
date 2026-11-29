import { redirect } from 'next/navigation'
import { createClient } from '@/lib/server'
import { prisma } from '@packages/database'
import { signOut } from '@/app/(auth)/_actions/auth'
import { SUPPORT_EMAIL } from '@/lib/constant'

export default async function PendingApprovalPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // No session → nothing to wait for, go to login
  if (!user) {
    redirect('/login')
  }

  // If the admin has already approved this user, send them to login
  // so they pick up a fresh JWT with their roles.
  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: { status: true },
  })

  if (dbUser?.status === 'ACTIVE') {
    redirect('/login')
  }

  const params = await searchParams
  const email = user.email || params.email || 'your account'

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-4">
      <div className="w-full max-w-md bg-white shadow-sm border border-slate-200 rounded-2xl p-8 text-center">
        <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
          <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
            pending_actions
          </span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-3">Approval Pending</h1>
        <p className="text-sm text-slate-600 mb-4">
          The account <span className="font-semibold text-slate-900">{email}</span> is under review.
        </p>
        <p className="text-sm text-slate-500 mb-6">
          An administrator will approve your access shortly. If you need help, please contact support.
        </p>
        <div className="space-y-3">
          <form action={signOut}>
            <button
              type="submit"
              className="w-full h-12 bg-slate-900 text-white rounded-xl font-semibold text-sm hover:bg-slate-800 active:scale-[0.98] transition-all flex items-center justify-center shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
            >
              Return to Login
            </button>
          </form>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="w-full h-12 bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">mail</span>
            <span>Contact Support</span>
          </a>
        </div>
      </div>
    </main>
  )
}
