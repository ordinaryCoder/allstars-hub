'use client';

import { useSyncExternalStore } from 'react';

export type FeeStatus =
  | 'Pending'
  | 'Overdue'
  | 'In Review'
  | 'Paid'
  | 'Rejected'
  | 'Skipped';

export type FeeTabKey = 'pending' | 'review' | 'paid' | 'skipped';

export interface FeeRecord {
  id: string;
  playerName: string;
  initials: string;
  phone: string;
  amount: number;
  status: FeeStatus;
  location: string;
  period: string;
  feeTitle?: string;
  dueDateLabel?: string;
  paymentMethod?: string;
  paidAt?: string;
  transactionRef?: string;
  approvedBy?: string;
  utr?: string;
}

export const LOCATIONS = ['Main Campus', 'North Field', 'Indoor Complex'] as const;

export const PERIODS = ['Oct 2026', 'Sep 2026', 'Aug 2026'] as const;

export const FEE_TABS: { key: FeeTabKey; label: string; statuses: FeeStatus[] }[] = [
  { key: 'pending', label: 'PENDING', statuses: ['Pending', 'Overdue', 'Rejected'] },
  { key: 'review', label: 'REVIEW', statuses: ['In Review'] },
  { key: 'paid', label: 'PAID', statuses: ['Paid'] },
  { key: 'skipped', label: 'SKIPPED', statuses: ['Skipped'] },
];

export const ALL_FEE_STATUSES: {
  value: FeeStatus;
  label: string;
  description: string;
  pillClass: string;
}[] = [
  {
    value: 'Pending',
    label: 'Pending',
    description: 'Payment not yet submitted',
    pillClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    value: 'Overdue',
    label: 'Overdue',
    description: 'Past due date without payment',
    pillClass: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    value: 'In Review',
    label: 'In Review',
    description: 'Payment proof awaiting verification',
    pillClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    value: 'Paid',
    label: 'Paid',
    description: 'Verified and settled for this period',
    pillClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    value: 'Rejected',
    label: 'Rejected',
    description: 'Submitted proof could not be verified',
    pillClass: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    value: 'Skipped',
    label: 'Skipped',
    description: 'Ignore player fee for this month',
    pillClass: 'bg-slate-100 text-slate-600 border-slate-200',
  },
];

const STATUS_STYLE_MAP: Record<FeeStatus, string> = ALL_FEE_STATUSES.reduce(
  (acc, item) => {
    acc[item.value] = item.pillClass;
    return acc;
  },
  {} as Record<FeeStatus, string>
);

export function getStatusPillClass(status: FeeStatus): string {
  return STATUS_STYLE_MAP[status];
}

export function formatCurrency(amount: number): string {
  return `₹${new Intl.NumberFormat('en-IN').format(amount)}`;
}

export const INITIAL_MOCK_FEES: FeeRecord[] = [
  // Liam Doe — shared across Admin (Main Campus) & Player view
  {
    id: 'fee-liam-oct',
    playerName: 'Liam Doe',
    initials: 'LD',
    phone: '+91 98765 43200',
    amount: 2500,
    status: 'Pending',
    location: 'Main Campus',
    period: 'Oct 2026',
    feeTitle: 'October 2026 Training Fee',
    dueDateLabel: 'Due on Oct 15, 2026 • 5 days left',
  },
  {
    id: 'fee-liam-sep',
    playerName: 'Liam Doe',
    initials: 'LD',
    phone: '+91 98765 43200',
    amount: 2500,
    status: 'Paid',
    location: 'Main Campus',
    period: 'Sep 2026',
    feeTitle: 'September 2026 Fee',
    paymentMethod: 'UPI / GPay',
    paidAt: 'Sep 10, 2026',
    transactionRef: 'TRX-9876543210',
    approvedBy: 'Coach Michael',
  },
  {
    id: 'fee-liam-aug',
    playerName: 'Liam Doe',
    initials: 'LD',
    phone: '+91 98765 43200',
    amount: 2500,
    status: 'Paid',
    location: 'Main Campus',
    period: 'Aug 2026',
    feeTitle: 'August 2026 Fee',
    paymentMethod: 'UPI',
    paidAt: 'Aug 08, 2026',
    transactionRef: 'TRX-9876543188',
    approvedBy: 'Coach Michael',
  },
  {
    id: 'fee-liam-jul',
    playerName: 'Liam Doe',
    initials: 'LD',
    phone: '+91 98765 43200',
    amount: 2500,
    status: 'Paid',
    location: 'Main Campus',
    period: 'Jul 2026',
    feeTitle: 'July 2026 Fee',
    paymentMethod: 'Cash / Verified',
    paidAt: 'Jul 12, 2026',
    transactionRef: 'TRX-9876543104',
    approvedBy: 'Admin Desk',
  },
  {
    id: 'fee-liam-jun',
    playerName: 'Liam Doe',
    initials: 'LD',
    phone: '+91 98765 43200',
    amount: 2500,
    status: 'Paid',
    location: 'Main Campus',
    period: 'Jun 2026',
    feeTitle: 'June 2026 Fee',
    paymentMethod: 'UPI',
    paidAt: 'Jun 10, 2026',
    transactionRef: 'TRX-9876543051',
    approvedBy: 'Coach Michael',
  },
  {
    id: 'fee-liam-may',
    playerName: 'Liam Doe',
    initials: 'LD',
    phone: '+91 98765 43200',
    amount: 2500,
    status: 'Paid',
    location: 'Main Campus',
    period: 'May 2026',
    feeTitle: 'May 2026 Fee',
    paymentMethod: 'UPI',
    paidAt: 'May 09, 2026',
    transactionRef: 'TRX-9876542990',
    approvedBy: 'Coach Michael',
  },
  // Other Main Campus players - Oct 2026
  {
    id: 'fee-1',
    playerName: 'Marcus Johnson',
    initials: 'MJ',
    phone: '+91 98765 43210',
    amount: 2500,
    status: 'Overdue',
    location: 'Main Campus',
    period: 'Oct 2026',
    feeTitle: 'October 2026 Training Fee',
    dueDateLabel: 'Overdue by 12 days',
  },
  {
    id: 'fee-2',
    playerName: 'Sarah Williams',
    initials: 'SW',
    phone: '+91 98765 43211',
    amount: 3200,
    status: 'Overdue',
    location: 'Main Campus',
    period: 'Oct 2026',
  },
  {
    id: 'fee-3',
    playerName: 'David Chen',
    initials: 'DC',
    phone: '+91 98765 43212',
    amount: 1800,
    status: 'Overdue',
    location: 'Main Campus',
    period: 'Oct 2026',
  },
  {
    id: 'fee-4',
    playerName: 'Emma Thompson',
    initials: 'ET',
    phone: '+91 98765 43213',
    amount: 2200,
    status: 'Pending',
    location: 'Main Campus',
    period: 'Oct 2026',
  },
  {
    id: 'fee-5',
    playerName: 'Liam Garcia',
    initials: 'LG',
    phone: '+91 98765 43214',
    amount: 2500,
    status: 'Rejected',
    location: 'Main Campus',
    period: 'Oct 2026',
  },
  {
    id: 'fee-6',
    playerName: 'Aarav Patel',
    initials: 'AP',
    phone: '+91 98765 43215',
    amount: 2500,
    status: 'In Review',
    location: 'Main Campus',
    period: 'Oct 2026',
  },
  {
    id: 'fee-7',
    playerName: 'Noah Martinez',
    initials: 'NM',
    phone: '+91 98765 43216',
    amount: 2500,
    status: 'In Review',
    location: 'Main Campus',
    period: 'Oct 2026',
  },
  {
    id: 'fee-8',
    playerName: 'Rohan Sharma',
    initials: 'RS',
    phone: '+91 98765 43217',
    amount: 2500,
    status: 'Paid',
    location: 'Main Campus',
    period: 'Oct 2026',
  },
  {
    id: 'fee-9',
    playerName: 'Chloe Davis',
    initials: 'CD',
    phone: '+91 98765 43218',
    amount: 3200,
    status: 'Paid',
    location: 'Main Campus',
    period: 'Oct 2026',
  },
  {
    id: 'fee-10',
    playerName: 'Kabir Verma',
    initials: 'KV',
    phone: '+91 98765 43219',
    amount: 2500,
    status: 'Skipped',
    location: 'Main Campus',
    period: 'Oct 2026',
  },
  // North Field - Oct 2026
  {
    id: 'fee-11',
    playerName: 'Vikram Nair',
    initials: 'VN',
    phone: '+91 98765 43220',
    amount: 2800,
    status: 'Pending',
    location: 'North Field',
    period: 'Oct 2026',
  },
  {
    id: 'fee-12',
    playerName: 'Ananya Rao',
    initials: 'AR',
    phone: '+91 98765 43221',
    amount: 2800,
    status: 'Paid',
    location: 'North Field',
    period: 'Oct 2026',
  },
  // Indoor Complex - Oct 2026
  {
    id: 'fee-13',
    playerName: 'Ishaan Gupta',
    initials: 'IG',
    phone: '+91 98765 43222',
    amount: 3000,
    status: 'In Review',
    location: 'Indoor Complex',
    period: 'Oct 2026',
  },
  // Main Campus - Sep 2026
  {
    id: 'fee-14',
    playerName: 'Marcus Johnson',
    initials: 'MJ',
    phone: '+91 98765 43210',
    amount: 2500,
    status: 'Paid',
    location: 'Main Campus',
    period: 'Sep 2026',
  },
  {
    id: 'fee-15',
    playerName: 'Sarah Williams',
    initials: 'SW',
    phone: '+91 98765 43211',
    amount: 3200,
    status: 'Paid',
    location: 'Main Campus',
    period: 'Sep 2026',
  },
];

const STORAGE_KEY = 'allstars_mock_fees_v1';
const CHANGE_EVENT = 'allstars-mock-fees-updated';

let cachedRaw: string | null = null;
let cachedRecords: FeeRecord[] = INITIAL_MOCK_FEES;

function readStore(): FeeRecord[] {
  if (typeof window === 'undefined') return INITIAL_MOCK_FEES;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cachedRaw = null;
      cachedRecords = INITIAL_MOCK_FEES;
      return cachedRecords;
    }
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedRecords = JSON.parse(raw) as FeeRecord[];
    }
    return cachedRecords;
  } catch {
    return INITIAL_MOCK_FEES;
  }
}

export function updateFeeRecord(id: string, patch: Partial<FeeRecord>) {
  const current = readStore();
  const next = current.map((item) =>
    item.id === id ? { ...item, ...patch } : item
  );
  if (typeof window !== 'undefined') {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedRecords = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Ignore storage quota errors in mock mode
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }
}

function subscribe(callback: () => void) {
  if (typeof window === 'undefined') return () => {};

  const handler = () => {
    cachedRaw = null;
    callback();
  };

  window.addEventListener('storage', handler);
  window.addEventListener(CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(CHANGE_EVENT, handler);
  };
}

export function useMockFees() {
  const records = useSyncExternalStore(
    subscribe,
    readStore,
    () => INITIAL_MOCK_FEES
  );

  return { records, updateFeeRecord };
}
