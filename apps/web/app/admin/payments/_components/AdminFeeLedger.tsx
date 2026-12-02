'use client';

import { useMemo, useState } from 'react';
import { EmptyState } from '@/components/ui/EmptyState';
import { useSnackbar } from '@/components/ui/Snackbar';
import {
  FEE_TABS,
  FeeRecord,
  FeeStatus,
  FeeTabKey,
  LOCATIONS,
  PERIODS,
  formatCurrency,
  getStatusPillClass,
  useMockFees,
} from '@/lib/mock-fees-store';
import { FeeUpdateModal } from './FeeUpdateModal';

export function AdminFeeLedger() {
  const { showSnackbar } = useSnackbar();
  const { records, updateFeeRecord } = useMockFees();
  const [selectedLocation, setSelectedLocation] = useState<string>(LOCATIONS[0]);
  const [selectedPeriod, setSelectedPeriod] = useState<string>(PERIODS[0]);
  const [activeTab, setActiveTab] = useState<FeeTabKey>('pending');
  const [editingRecord, setEditingRecord] = useState<FeeRecord | null>(null);

  const scopedRecords = useMemo(
    () =>
      records.filter(
        (r) => r.location === selectedLocation && r.period === selectedPeriod
      ),
    [records, selectedLocation, selectedPeriod]
  );

  const tabCounts = useMemo(() => {
    const counts: Record<FeeTabKey, number> = {
      pending: 0,
      review: 0,
      paid: 0,
      skipped: 0,
    };
    for (const tab of FEE_TABS) {
      counts[tab.key] = scopedRecords.filter((r) =>
        tab.statuses.includes(r.status)
      ).length;
    }
    return counts;
  }, [scopedRecords]);

  const activeTabConfig =
    FEE_TABS.find((t) => t.key === activeTab) ?? FEE_TABS[0];

  const visibleRecords = useMemo(
    () =>
      scopedRecords.filter((r) =>
        activeTabConfig.statuses.includes(r.status)
      ),
    [scopedRecords, activeTabConfig]
  );

  const handleCopyList = async () => {
    if (visibleRecords.length === 0) {
      showSnackbar({
        message: `No players in ${activeTabConfig.label.toLowerCase()} to copy`,
        type: 'info',
      });
      return;
    }

    const names = visibleRecords.map((r) => r.playerName).join('\n');
    try {
      await navigator.clipboard.writeText(names);
      showSnackbar({
        message: `Copied ${visibleRecords.length} player ${
          visibleRecords.length === 1 ? 'name' : 'names'
        }`,
        type: 'success',
      });
    } catch {
      showSnackbar({
        message: 'Could not copy to clipboard',
        type: 'error',
      });
    }
  };

  const handleConfirmUpdate = (
    id: string,
    nextStatus: FeeStatus,
    nextAmount: number
  ) => {
    updateFeeRecord(id, {
      status: nextStatus,
      amount: nextAmount,
      ...(nextStatus === 'Paid'
        ? {
            paidAt:
              records.find((r) => r.id === id)?.paidAt ?? 'Oct 24, 2026',
            paymentMethod:
              records.find((r) => r.id === id)?.paymentMethod ?? 'Admin Verified',
            transactionRef:
              records.find((r) => r.id === id)?.transactionRef ??
              `TRX-${id.replace(/\D/g, '') || '9001'}`,
            approvedBy: 'Admin',
          }
        : {}),
    });
    setEditingRecord(null);
    showSnackbar({
      message: `Updated status to ${nextStatus} (${formatCurrency(nextAmount)})`,
      type: 'success',
    });
  };

  return (
    <div className="px-4 py-4 flex flex-col gap-4">
      {/* Filters Row */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="relative">
          <label htmlFor="fee-location-filter" className="sr-only">
            Filter by location
          </label>
          <div className="flex items-center bg-white border border-slate-200 rounded-xl px-3 min-h-[44px] shadow-xs focus-within:ring-2 focus-within:ring-slate-900">
            <span className="text-xs font-medium text-slate-500 mr-1.5 shrink-0">
              Loc:
            </span>
            <select
              id="fee-location-filter"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-slate-900 py-2 pr-1 focus:outline-none cursor-pointer truncate"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="relative">
          <label htmlFor="fee-period-filter" className="sr-only">
            Filter by period
          </label>
          <div className="flex items-center bg-white border border-slate-200 rounded-xl px-3 min-h-[44px] shadow-xs focus-within:ring-2 focus-within:ring-slate-900">
            <span className="text-xs font-medium text-slate-500 mr-1.5 shrink-0">
              Period:
            </span>
            <select
              id="fee-period-filter"
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-slate-900 py-2 pr-1 focus:outline-none cursor-pointer truncate"
            >
              {PERIODS.map((period) => (
                <option key={period} value={period}>
                  {period}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Quick Utility Action: Copy List */}
      <button
        type="button"
        onClick={handleCopyList}
        className="w-full min-h-[44px] px-4 py-2.5 bg-white hover:bg-slate-50 active:scale-[0.98] border border-slate-200 rounded-xl shadow-xs flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          content_copy
        </span>
        Copy List
      </button>

      {/* Status Tabs */}
      <div
        role="tablist"
        aria-label="Fee status categories"
        className="flex items-center gap-1.5 overflow-x-auto pb-1"
      >
        {FEE_TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.key)}
              className={`min-h-[44px] px-3.5 py-2 rounded-full text-xs font-bold tracking-wide whitespace-nowrap shrink-0 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {tab.label} ({tabCounts[tab.key]})
            </button>
          );
        })}
      </div>

      {/* Player Fee Roster List */}
      {visibleRecords.length === 0 ? (
        <EmptyState
          icon="payments"
          title={`No ${activeTabConfig.label.toLowerCase()} records`}
          description={`There are no fee records under ${activeTabConfig.label} for ${selectedLocation} in ${selectedPeriod}.`}
        />
      ) : (
        <div className="flex flex-col gap-3">
          {visibleRecords.map((record) => (
            <button
              key={record.id}
              type="button"
              onClick={() => setEditingRecord(record)}
              className="w-full text-left bg-white hover:bg-slate-50/70 active:scale-[0.99] rounded-2xl border border-slate-200 p-4 shadow-sm flex items-center justify-between gap-3 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-sm font-bold text-slate-700 shrink-0">
                  {record.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {record.playerName}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">
                    {record.phone}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="text-base font-bold text-slate-900">
                  {formatCurrency(record.amount)}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getStatusPillClass(
                    record.status
                  )}`}
                >
                  {record.status}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Confirmation & Edit Modal */}
      <FeeUpdateModal
        key={editingRecord?.id ?? 'closed'}
        record={editingRecord}
        onClose={() => setEditingRecord(null)}
        onConfirm={handleConfirmUpdate}
      />
    </div>
  );
}
