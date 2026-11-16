import React from 'react';

export interface AppShellProps {
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'full';
  className?: string;
  hasBottomNav?: boolean;
}

const maxWidthMap = {
  sm: 'max-w-[400px]',
  md: 'max-w-[448px]',
  lg: 'max-w-[512px]',
  full: 'max-w-full',
};

export function AppShell({
  children,
  maxWidth = 'md',
  className = '',
  hasBottomNav = true,
}: AppShellProps) {
  return (
    <div className="bg-slate-100 flex justify-center min-h-screen font-sans text-slate-900">
      <main
        className={`w-full ${maxWidthMap[maxWidth]} bg-slate-50 min-h-screen relative shadow-2xl shadow-slate-200 flex flex-col overflow-x-hidden ${
          hasBottomNav ? 'pb-24' : 'pb-8'
        } ${className}`}
      >
        {children}
      </main>
    </div>
  );
}
