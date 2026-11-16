import Link from 'next/link';
import { signOut } from '@/app/(auth)/_actions/auth';

export default async function UnauthorizedPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const resolvedParams = await searchParams;
  const email: string | undefined = resolvedParams?.email;

  return (
    <>

      <div className="bg-gray-50 flex flex-col items-center justify-center min-h-screen font-['Inter']">
        {/* Mobile PWA Canvas */}
        <div className="w-full max-w-[448px] bg-[#F8FAFC] text-[#1b1b1d] flex flex-col min-h-screen sm:shadow-xl sm:border border-black/10 relative overflow-x-hidden">
          {/* TopAppBar */}
          <header className="sticky top-0 w-full z-50 flex items-center justify-between px-4 min-h-[44px] bg-[#FFFFFF] shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#f0edef] flex items-center justify-center overflow-hidden">
                <span className="material-symbols-outlined text-[#000000]" aria-hidden="true" data-icon="sports_basketball">sports_basketball</span>
              </div>
              <h1 className="text-[18px] font-bold leading-[24px] text-[#1b1b1d]">AllStars Academy</h1>
            </div>
          </header>

          {/* Main Content Canvas */}
          <main className="flex-1 w-full px-4 py-12 flex flex-col items-center justify-center text-center">
            {/* Error Visual */}
            <div className="relative mb-8 group">
              <div className="absolute inset-0 bg-[#ffdad6]/30 blur-2xl rounded-full scale-125"></div>
              <div className="relative w-40 h-40 rounded-full bg-[#FFFFFF] shadow-md flex items-center justify-center">
                <span className="material-symbols-outlined text-[#ba1a1a] leading-none animate-pulse hover:animate-none hover:scale-110 hover:-rotate-12 transition-transform duration-300" aria-hidden="true" style={{ fontSize: '100px' }} data-icon="lock_person">lock_person</span>
              </div>
            </div>

            {/* Error Text */}
            <h2 className="text-[20px] font-bold leading-[28px] text-[#1b1b1d] mb-2">Unauthorized Page</h2>
            <p className="text-[16px] font-normal leading-[24px] text-[#45464d] mb-10 leading-relaxed px-4">
              {email ? (
                <>The account <span className="font-semibold text-black">{email}</span> does not have permission to view this page. </>
              ) : (
                'You do not have permission to view this page. '
              )}
              Please contact your administrator if you believe this is an error.
            </p>

            {/* Dynamic Action Card */}
            <div className="w-full mb-8">
              <a href="mailto:support@academy.com" className="w-full h-[44px] bg-[#000000] text-[#ffffff] rounded-xl text-[14px] font-medium leading-[20px] shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2 hover:opacity-90">
                <span className="material-symbols-outlined" aria-hidden="true" data-icon="mail">mail</span>
                Contact Us
              </a>
            </div>

            {/* Primary Action */}
            <form action={signOut} className="w-full">
              <button type="submit" className="w-full h-[44px] bg-[#000000] text-[#ffffff] rounded-xl text-[14px] font-medium leading-[20px] shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2 hover:opacity-90">
                <span className="material-symbols-outlined" aria-hidden="true" data-icon="login">login</span>
                Go to Login Page
              </button>
            </form>
          </main>
        </div>
      </div>
    </>
  );
}
