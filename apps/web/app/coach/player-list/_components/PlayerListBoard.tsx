'use client';

import { useState, useMemo, useEffect } from 'react';
import { Tooltip } from '@/components/ui/Tooltip';
import { Pagination } from '@/components/ui/Pagination';

export interface SerializedPlayer {
  id: string;
  firstName: string;
  lastName: string;
  dob: string | null;
  age: number | null;
  isActive: boolean;
  locationId: string;
  locationName: string;
  parents: Array<{
    id: string;
    name: string;
    phone: string | null;
    email: string;
  }>;
}

export interface SerializedLocation {
  id: string;
  name: string;
  address?: string | null;
}

interface PlayerListBoardProps {
  players: SerializedPlayer[];
  locations: SerializedLocation[];
}

export function PlayerListBoard({ players, locations }: PlayerListBoardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'active' | 'inactive'>('active');
  const [selectedLocationId, setSelectedLocationId] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const filteredPlayers = useMemo(() => {
    return players.filter((player) => {
      // Status filter
      if (statusFilter === 'active' && !player.isActive) return false;
      if (statusFilter === 'inactive' && player.isActive) return false;

      // Location filter
      if (selectedLocationId !== 'all' && player.locationId !== selectedLocationId) {
        return false;
      }

      // Search term filter
      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase().trim();
        const fullName = `${player.firstName} ${player.lastName}`.toLowerCase();
        const locationName = player.locationName.toLowerCase();
        const parentNames = player.parents.map((p) => p.name.toLowerCase()).join(' ');

        return (
          fullName.includes(query) ||
          locationName.includes(query) ||
          parentNames.includes(query)
        );
      }

      return true;
    });
  }, [players, statusFilter, selectedLocationId, searchTerm]);

  // Reset to first page when search query, status filter, location filter, or page size changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, selectedLocationId, pageSize]);

  const totalRecords = filteredPlayers.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedPlayers = filteredPlayers.slice(startIndex, startIndex + pageSize);

  return (
    <div className="flex flex-col gap-4">
      {/* Search & Status/Location Filter Section */}
      <div className="flex flex-col gap-3">
        {/* Search Bar */}
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]" aria-hidden="true">
            search
          </span>
          <input
            type="search"
            aria-label="Search player by name or location"
            placeholder="Search player by name or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/10 focus:border-slate-400 transition-all"
          />
          {searchTerm && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
            </button>
          )}
        </div>

        {/* Status Filter Dropdown */}
        <div className="relative w-full">
          <label className="sr-only" htmlFor="coach-player-status-filter">Filter Players Status</label>
          <select
            id="coach-player-status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'active' | 'inactive')}
            className="w-full h-[44px] pl-4 pr-10 appearance-none bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus-visible:ring-2 focus-visible:ring-slate-900/10 focus:border-slate-400 outline-none shadow-sm cursor-pointer transition-all"
          >
            <option value="active">Active Players</option>
            <option value="inactive">Inactive Players</option>
          </select>
          <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500" aria-hidden="true">
            expand_more
          </span>
        </div>

        {/* Location Tabs (if coach has multiple locations) */}
        {locations.length > 1 && (
          <div role="tablist" aria-label="Filter by location" className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              role="tab"
              aria-selected={selectedLocationId === 'all'}
              onClick={() => setSelectedLocationId('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                selectedLocationId === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              All Locations ({players.length})
            </button>

            {locations.map((loc) => {
              const count = players.filter((p) => p.locationId === loc.id).length;
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedLocationId === loc.id}
                  key={loc.id}
                  onClick={() => setSelectedLocationId(loc.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                    selectedLocationId === loc.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {loc.name} ({count})
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Players List Section */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Players ({totalRecords})
          </span>
          {locations.length === 1 && (
            <span className="text-xs font-medium text-slate-600 bg-slate-200/60 px-2 py-0.5 rounded-md">
              📍 {locations[0]?.name}
            </span>
          )}
        </div>

        {totalRecords === 0 ? (
          <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center flex flex-col items-center justify-center gap-2">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
              <span className="material-symbols-outlined text-[28px]" aria-hidden="true">group_off</span>
            </div>
            <p className="text-sm font-semibold text-slate-800">No players found</p>
            <p className="text-xs text-slate-500 max-w-[240px]">
              {searchTerm
                ? 'Try adjusting your search criteria or clear the search filter.'
                : 'No players are currently registered under your assigned location(s).'}
            </p>
          </div>
        ) : (
          paginatedPlayers.map((player) => {
            const initials = `${player.firstName[0] || ''}${player.lastName[0] || ''}`.toUpperCase();
            const isParentRegistered = player.parents && player.parents.length > 0;

            return (
              <div
                key={player.id}
                className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col gap-3 transition-shadow hover:shadow-md"
              >
                {/* Main Header info */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm shadow-sm flex-shrink-0">
                      {initials}
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1">
                        <h3 className="font-semibold text-slate-900 text-base leading-tight">
                          {player.firstName} {player.lastName}
                        </h3>
                        {isParentRegistered && (
                          <Tooltip content="Registered by Parent">
                            <span className="material-symbols-outlined text-sm text-slate-500 flex-shrink-0 cursor-pointer hover:text-slate-800 transition-colors" aria-hidden="true">
                              family_restroom
                            </span>
                          </Tooltip>
                        )}
                      </div>
                      {player.age !== null && (
                        <span className="text-xs font-medium text-slate-500 mt-0.5">
                          Age: {player.age} yrs
                        </span>
                      )}
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wide uppercase border ${
                      player.isActive
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    {player.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            );
          })
        )}

        {/* Shared Pagination Controls */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalRecords}
          pageSize={pageSize}
          pageSizeOptions={[5, 10, 20]}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
          showPageSizeSelector={true}
        />
      </div>
    </div>
  );
}
