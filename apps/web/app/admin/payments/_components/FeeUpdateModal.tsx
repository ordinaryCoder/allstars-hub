'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import {
  ALL_FEE_STATUSES,
  FeeRecord,
  FeeStatus,
  formatCurrency,
} from '@/lib/mock-fees-store';

interface FeeUpdateModalProps {
  record: FeeRecord | null;
  onClose: () => void;
  onConfirm: (id: string, nextStatus: FeeStatus, nextAmount: number) => void;
}

export function FeeUpdateModal({
  record,
  onClose,
  onConfirm,
}: FeeUpdateModalProps) {
  const [selectedStatus, setSelectedStatus] = useState<FeeStatus>(
    record?.status ?? 'Pending'
  );
  const [isEditingAmount, setIsEditingAmount] = useState(false);
  const [amountInput, setAmountInput] = useState(
    record ? String(record.amount) : ''
  );
  const [amountError, setAmountError] = useState('');

  const handleConfirm = () => {
    if (!record) return;

    const parsedAmount = Number(amountInput);
    if (!Number.isFinite(parsedAmount) || parsedAmount < 0) {
      setAmountError('Enter a valid non-negative amount');
      return;
    }

    onConfirm(record.id, selectedStatus, Math.round(parsedAmount));
  };

  return (
    <Modal
      isOpen={Boolean(record)}
      onClose={onClose}
      title={record?.playerName ?? 'Update Fee Record'}
      description={record ? `${record.phone} • ${record.period}` : undefined}
      showCloseButton={true}
      closeOnBackdropClick={false}
    >
      {record && (
        <div className="flex flex-col gap-5 pt-2">
          {/* Fee Amount Row with Edit Pencil Icon in front */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Fee Amount
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsEditingAmount((prev) => !prev);
                  setAmountError('');
                }}
                aria-label={isEditingAmount ? 'Finish editing fee amount' : 'Edit fee amount'}
                className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 active:scale-95 flex items-center justify-center shrink-0 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  {isEditingAmount ? 'check' : 'edit'}
                </span>
              </button>

              {isEditingAmount ? (
                <div className="flex-1">
                  <div className="relative flex items-center">
                    <span className="absolute left-3 text-base font-bold text-slate-500">
                      ₹
                    </span>
                    <input
                      type="number"
                      min={0}
                      step={1}
                      inputMode="numeric"
                      aria-label="Fee amount in rupees"
                      value={amountInput}
                      onChange={(e) => {
                        setAmountInput(e.target.value);
                        setAmountError('');
                      }}
                      className="w-full h-11 pl-8 pr-3 rounded-xl border border-slate-300 bg-white text-lg font-bold text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                    />
                  </div>
                  {amountError && (
                    <p className="text-xs font-medium text-rose-600 mt-1">
                      {amountError}
                    </p>
                  )}
                </div>
              ) : (
                <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  {formatCurrency(
                    Number.isFinite(Number(amountInput)) && amountInput !== ''
                      ? Math.round(Number(amountInput))
                      : record.amount
                  )}
                </span>
              )}
            </div>
          </div>

          {/* Status Selection List */}
          <fieldset className="flex flex-col gap-2">
            <legend className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Change Status
            </legend>
            <div className="grid grid-cols-1 gap-2">
              {ALL_FEE_STATUSES.map((option) => {
                const isSelected = selectedStatus === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedStatus(option.value)}
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                      isSelected
                        ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">
                        {option.label}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {option.description}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border shrink-0 ${option.pillClass}`}
                    >
                      {option.label.toUpperCase()}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Confirm Action */}
          <button
            type="button"
            onClick={handleConfirm}
            className="w-full min-h-[44px] h-12 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white text-sm font-semibold transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
          >
            Confirm
          </button>
        </div>
      )}
    </Modal>
  );
}
