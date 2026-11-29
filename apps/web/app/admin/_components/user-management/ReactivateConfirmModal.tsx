'use client';

import type { NamedEntity } from './types';
import { Modal } from '@/components/ui/Modal';

interface ReactivateConfirmModalProps {
  user: NamedEntity | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isSubmitting: boolean;
}

export function ReactivateConfirmModal({
  user,
  isOpen,
  onClose,
  onConfirm,
  isSubmitting,
}: ReactivateConfirmModalProps) {
  return (
    <Modal
      isOpen={isOpen && Boolean(user)}
      onClose={() => {
        if (!isSubmitting) onClose();
      }}
      maxWidth="sm"
      showCloseButton={false}
      aria-label="Reactivate Player"
      className="border border-slate-100"
    >
      {user && (
        <div className="flex flex-col gap-5 pt-2">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">person_add</span>
            </div>
            <div>
              <h3 className="text-[17px] font-bold text-slate-900 leading-tight">Reactivate Player</h3>
              <p className="text-[12px] font-medium text-slate-500 mt-0.5">Confirmation Required</p>
            </div>
          </div>

          <p className="text-[14px] leading-relaxed text-slate-600">
            Are you sure you want to reactivate{' '}
            <strong className="text-slate-900 font-semibold">
              {user.first_name} {user.last_name}
            </strong>
            ?
            <br />
            <br />
            This player will be restored to active status and will appear in attendance marking and performance reports.
          </p>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 h-11 rounded-xl text-[14px] font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onConfirm}
              disabled={isSubmitting}
              className="flex-1 h-11 rounded-xl text-[14px] font-semibold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <span className="material-symbols-outlined text-[18px] animate-spin" aria-hidden="true">
                    progress_activity
                  </span>
                  <span>Reactivating...</span>
                </>
              ) : (
                'Reactivate'
              )}
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
