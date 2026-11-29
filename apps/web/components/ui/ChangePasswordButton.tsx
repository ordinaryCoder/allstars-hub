'use client';

import { useState } from 'react';
import { ChangePasswordModal } from '@/components/ui/ChangePasswordModal';

/**
 * A self-contained client component: renders a "Change Password" button
 * and manages the modal open/close state internally.
 * Designed to be embedded inside server-rendered profile pages.
 */
export function ChangePasswordButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        id="change-password-btn"
        type="button"
        onClick={() => setOpen(true)}
        className="w-full flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 hover:border-slate-300 group transition-all active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0 group-hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">key</span>
          </div>
          <div className="flex flex-col items-start">
            <span className="text-sm font-semibold text-slate-900 transition-colors">
              Change Password
            </span>
            <span className="text-xs text-slate-500">Update your account password</span>
          </div>
        </div>
        <span className="material-symbols-outlined text-[18px] text-slate-400 group-hover:text-slate-700 transition-colors" aria-hidden="true">
          chevron_right
        </span>
      </button>

      {open && <ChangePasswordModal onClose={() => setOpen(false)} />}
    </>
  );
}
