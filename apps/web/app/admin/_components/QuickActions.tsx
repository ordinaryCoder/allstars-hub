'use client';

import { useState } from 'react';
import { useSnackbar } from '@/components/ui/Snackbar';
import { Modal } from '@/components/ui/Modal';
import {
  CredentialSuccessModal,
  type CreatedCredentials,
} from './quick-actions/CredentialSuccessModal';
import { AddPlayerModal, type LocationOption } from './quick-actions/AddPlayerModal';
import { AddCoachModal } from './quick-actions/AddCoachModal';

export type { LocationOption as QuickActionsLocation };

export interface QuickActionsProps {
  locations?: LocationOption[];
}

export function QuickActions({ locations = [] }: QuickActionsProps) {
  const [modal, setModal] = useState<'none' | 'player' | 'coach' | 'credentials'>('none');
  const [createdCredentials, setCreatedCredentials] = useState<CreatedCredentials | null>(null);
  const { showSnackbar } = useSnackbar();

  const handleCopyCredentials = () => {
    if (!createdCredentials) return;
    const textToCopy = `Account Credentials:\nEmail: ${createdCredentials.email}\nPassword: ${createdCredentials.passwordUsed}`;
    navigator.clipboard.writeText(textToCopy);
    showSnackbar({ message: 'Credentials copied to clipboard!', type: 'success' });
  };

  const handleSuccess = (credentials: CreatedCredentials) => {
    setCreatedCredentials(credentials);
    setModal('credentials');
  };

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-bold text-slate-900 px-1">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => setModal('player')}
          className="bg-white hover:bg-slate-50 border border-slate-100 rounded-2xl p-4 shadow-sm flex flex-col items-center justify-center gap-2 transition-transform active:scale-95 min-h-[100px]"
        >
          <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center">
            <span className="material-symbols-outlined" aria-hidden="true">person_add</span>
          </div>
          <span className="text-xs font-semibold text-slate-900">Add Player</span>
        </button>
        <button
          onClick={() => setModal('coach')}
          className="bg-white hover:bg-slate-50 border border-slate-100 rounded-2xl p-4 shadow-sm flex flex-col items-center justify-center gap-2 transition-transform active:scale-95 min-h-[100px]"
        >
          <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center">
            <span className="material-symbols-outlined" aria-hidden="true">person_outline</span>
          </div>
          <span className="text-xs font-semibold text-slate-900">Add Coach</span>
        </button>
      </div>

      <Modal
        isOpen={modal !== 'none'}
        onClose={() => setModal('none')}
        closeOnBackdropClick={modal === 'credentials'}
        aria-label={
          modal === 'credentials'
            ? 'Account Created'
            : modal === 'player'
            ? 'Add Player'
            : 'Add Coach'
        }
        className="max-w-[448px] max-h-[85vh]"
      >
        {modal === 'credentials' && createdCredentials && (
          <CredentialSuccessModal
            credentials={createdCredentials}
            onClose={() => setModal('none')}
            onCopy={handleCopyCredentials}
          />
        )}

        {modal === 'player' && (
          <AddPlayerModal locations={locations} onClose={() => setModal('none')} />
        )}

        {modal === 'coach' && (
          <AddCoachModal locations={locations} onSuccess={handleSuccess} />
        )}
      </Modal>
    </section>
  );
}
