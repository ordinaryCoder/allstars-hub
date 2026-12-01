'use client';

import { useState } from 'react';

export type PerformanceData = {
  weeklyAvgAttendance: number;
  monthlyAvgAttendance: number;
  weeklyActivePlayers: number;
  monthlyActivePlayers: number;
  totalLocationPlayers?: number;
};

export function PerformanceTrack({ data }: { data: PerformanceData }) {
  const [period, setPeriod] = useState<'weekly' | 'monthly'>('weekly');

  const avgAttendance = period === 'weekly' ? data.weeklyAvgAttendance : data.monthlyAvgAttendance;
  const activePlayers = period === 'weekly' ? data.weeklyActivePlayers : data.monthlyActivePlayers;
  const totalPlayers = data.totalLocationPlayers;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex justify-between items-center px-1">
        <h2 className="text-lg font-bold text-slate-900">Performance Track</h2>
        <div role="tablist" aria-label="Performance period" className="flex bg-slate-200 rounded-lg p-1">
          <button
            type="button"
            role="tab"
            aria-selected={period === 'weekly'}
            onClick={() => setPeriod('weekly')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
              period === 'weekly' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Weekly
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={period === 'monthly'}
            onClick={() => setPeriod('monthly')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
              period === 'monthly' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-2">
          <span className="material-symbols-outlined text-slate-400" aria-hidden="true" style={{ fontVariationSettings: "'FILL' 1" }}>
            trending_up
          </span>
          <span className="text-2xl font-bold text-slate-900 leading-tight">{avgAttendance}%</span>
          <span className="text-xs font-semibold text-slate-500 tracking-wider uppercase">Avg. Attendance</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-2">
          <span className="material-symbols-outlined text-slate-400" aria-hidden="true" style={{ fontVariationSettings: "'FILL' 1" }}>
            groups
          </span>
          <span className="text-2xl font-bold text-slate-900 leading-tight">
            {activePlayers}{totalPlayers !== undefined ? ` / ${totalPlayers}` : ''}
          </span>
          <span className="text-xs font-semibold text-slate-500 tracking-wider uppercase">Active Players</span>
        </div>
      </div>
    </section>
  );
}
