'use client';

import { useMemo, useState } from 'react';
import { EmptyState } from '@/components/ui/EmptyState';
import { Modal } from '@/components/ui/Modal';
import { useSnackbar } from '@/components/ui/Snackbar';
import {
  FeeRecord,
  FeeStatus,
  formatCurrency,
  getStatusPillClass,
  useMockFees,
} from '@/lib/mock-fees-store';

const UPI_RECEIVER_ID = 'academy@upi';
const UPI_RECEIVER_NAME = 'Sports Academy';

const STATUS_ICON_MAP: Record<
  FeeStatus,
  { icon: string; containerClass: string }
> = {
  Paid: {
    icon: 'check_circle',
    containerClass: 'bg-emerald-50 text-emerald-600',
  },
  'In Review': {
    icon: 'schedule',
    containerClass: 'bg-amber-50 text-amber-600',
  },
  Pending: {
    icon: 'schedule',
    containerClass: 'bg-amber-50 text-amber-600',
  },
  Overdue: {
    icon: 'error',
    containerClass: 'bg-rose-50 text-rose-600',
  },
  Rejected: {
    icon: 'cancel',
    containerClass: 'bg-rose-50 text-rose-600',
  },
  Skipped: {
    icon: 'block',
    containerClass: 'bg-slate-100 text-slate-500',
  },
};

export function PlayerPaymentsView() {
  const { showSnackbar } = useSnackbar();
  const { records, updateFeeRecord } = useMockFees();

  const players = useMemo(() => {
    const seen = new Map<string, { name: string; initials: string }>();
    for (const r of records) {
      if (!seen.has(r.playerName)) {
        seen.set(r.playerName, { name: r.playerName, initials: r.initials });
      }
    }
    return Array.from(seen.values());
  }, [records]);

  const [selectedPlayer, setSelectedPlayer] = useState<string>('Liam Doe');
  const [confirmUpiRecord, setConfirmUpiRecord] = useState<FeeRecord | null>(
    null
  );

  const playerRecords = useMemo(
    () => records.filter((r) => r.playerName === selectedPlayer),
    [records, selectedPlayer]
  );

  // Due card stays visible for Pending, Overdue, and In Review until admin marks Paid, Skipped, or Rejected
  const activeDueRecord = useMemo(
    () =>
      playerRecords.find(
        (r) =>
          r.status === 'Pending' ||
          r.status === 'Overdue' ||
          r.status === 'In Review'
      ) ?? null,
    [playerRecords]
  );

  const activePlayerMeta = players.find((p) => p.name === selectedPlayer) ?? {
    name: selectedPlayer,
    initials: selectedPlayer.slice(0, 2).toUpperCase(),
  };

  const handleMarkAsPaid = (record: FeeRecord) => {
    updateFeeRecord(record.id, {
      status: 'In Review',
      paymentMethod: 'Cash / Manual',
      paidAt: 'Oct 24, 2026',
    });
    showSnackbar({
      message: `${record.period} marked as paid — awaiting admin verification`,
      type: 'success',
    });
  };

  const handleConfirmUpiRedirect = () => {
    if (!confirmUpiRecord) return;

    const note =
      confirmUpiRecord.feeTitle ?? `${confirmUpiRecord.period} Training Fee`;
    const params = new URLSearchParams({
      pa: UPI_RECEIVER_ID,
      pn: UPI_RECEIVER_NAME,
      am: String(confirmUpiRecord.amount),
      cu: 'INR',
      tn: note,
    });
    const upiUrl = `upi://pay?${params.toString()}`;

    setConfirmUpiRecord(null);
    window.location.href = upiUrl;
  };

  return (
    <div className="px-4 py-4 flex flex-col gap-5">
      {/* Sub-Controls below header: Player Switcher */}
      <div className="flex items-center">
        <div className="relative flex-1 min-w-0">
          <label htmlFor="player-switcher" className="sr-only">
            Select player
          </label>
          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-full pl-1.5 pr-3 min-h-[44px] shadow-xs focus-within:ring-2 focus-within:ring-slate-900">
            <span className="w-8 h-8 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
              {activePlayerMeta.initials}
            </span>
            <select
              id="player-switcher"
              value={selectedPlayer}
              onChange={(e) => setSelectedPlayer(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-slate-900 py-2 focus:outline-none cursor-pointer truncate"
            >
              {players.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Due Card: stays visible for Pending, Overdue, and In Review until admin marks Paid, Skipped, or Rejected */}
      {activeDueRecord && (
        <section
          aria-label="Current due fee"
          className={`rounded-2xl border-2 bg-white p-4 shadow-sm flex flex-col gap-3 ${
            activeDueRecord.status === 'Overdue'
              ? 'border-rose-300'
              : 'border-amber-300'
          }`}
        >
          <div className="flex items-center gap-2">
            <span
              className={`material-symbols-outlined text-[18px] ${
                activeDueRecord.status === 'Overdue'
                  ? 'text-rose-600'
                  : 'text-amber-600'
              }`}
              aria-hidden="true"
            >
              {activeDueRecord.status === 'Overdue' ? 'error' : 'schedule'}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getStatusPillClass(
                activeDueRecord.status
              )}`}
            >
              {activeDueRecord.status}
            </span>
          </div>

          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-base font-bold text-slate-900">
                {activeDueRecord.feeTitle ??
                  `${activeDueRecord.period} Training Fee`}
              </h2>
              <p
                className={`text-xs font-medium mt-0.5 ${
                  activeDueRecord.status === 'Overdue'
                    ? 'text-rose-600'
                    : 'text-amber-700'
                }`}
              >
                {activeDueRecord.status === 'In Review'
                  ? 'Awaiting admin verification'
                  : activeDueRecord.dueDateLabel ??
                    `Billing period: ${activeDueRecord.period}`}
              </p>
            </div>
            <span className="text-2xl font-extrabold text-slate-900 shrink-0">
              {formatCurrency(activeDueRecord.amount)}
            </span>
          </div>

          {activeDueRecord.status !== 'In Review' && (
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConfirmUpiRecord(activeDueRecord)}
                className="min-h-[44px] h-11 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  payments
                </span>
                Pay Now
              </button>
              <button
                type="button"
                onClick={() => handleMarkAsPaid(activeDueRecord)}
                className="min-h-[44px] h-11 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 active:scale-[0.98] text-slate-700 text-sm font-semibold flex items-center justify-center gap-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                Mark as Paid
              </button>
            </div>
          )}
        </section>
      )}

      {/* Payment History / Fee Records */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">Payment History</h2>
            <p className="text-xs text-slate-500">
              Fee records for {selectedPlayer}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-600 shrink-0 select-none">
            <span
              className="material-symbols-outlined text-[15px] text-slate-500"
              aria-hidden="true"
            >
              calendar_today
            </span>
            Last 1 Year
          </span>
        </div>

        {playerRecords.length === 0 ? (
          <EmptyState
            icon="receipt_long"
            title="No fee records"
            description={`No fee records found for ${selectedPlayer}.`}
          />
        ) : (
          <div className="flex flex-col gap-2.5">
            {playerRecords.map((record) => {
              const iconMeta = STATUS_ICON_MAP[record.status];
              return (
                <div
                  key={record.id}
                  className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-sm flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${iconMeta.containerClass}`}
                    >
                      <span
                        className="material-symbols-outlined text-[20px]"
                        aria-hidden="true"
                      >
                        {iconMeta.icon}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {record.feeTitle ?? `${record.period} Fee`}
                      </p>
                      <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
                        <span className="text-xs text-slate-500">
                          {record.paidAt ?? record.period}
                        </span>
                        {record.paymentMethod && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[11px] font-medium text-slate-600">
                            {record.paymentMethod}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className="text-sm font-bold text-slate-900">
                      {formatCurrency(record.amount)}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusPillClass(
                        record.status
                      )}`}
                    >
                      {record.status === 'Paid' ? 'Successful' : record.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* UPI App Redirect Confirmation Box */}
      <Modal
        isOpen={Boolean(confirmUpiRecord)}
        onClose={() => setConfirmUpiRecord(null)}
        title="Proceed to UPI App"
        showCloseButton={true}
        closeOnBackdropClick={false}
      >
        {confirmUpiRecord && (
          <div className="flex flex-col gap-4 pt-1">
            <p className="text-sm text-slate-600">
              You will be navigated to your preferred UPI app for payment
              processing with the preset receiver and amount details below.
            </p>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 flex flex-col gap-2 text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-500">Receiver</span>
                <span className="font-semibold text-slate-900">
                  {UPI_RECEIVER_NAME} ({UPI_RECEIVER_ID})
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-500">Amount</span>
                <span className="text-base font-bold text-slate-900">
                  {formatCurrency(confirmUpiRecord.amount)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConfirmUpiRecord(null)}
                className="min-h-[44px] h-11 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 active:scale-[0.98] text-slate-700 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmUpiRedirect}
                className="min-h-[44px] h-11 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white text-sm font-semibold transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
              >
                Confirm
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
