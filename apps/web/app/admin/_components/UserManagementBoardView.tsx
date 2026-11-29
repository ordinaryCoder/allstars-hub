'use client';

import { useReducer, useMemo, useEffect } from 'react';
import { Pagination } from '@/components/ui/Pagination';
import { ListSkeleton } from '@/components/ui/Loading';
import { useSnackbar } from '@/components/ui/Snackbar';
import {
  getUsersByCategory,
  getPlayerRecords,
  deactivatePlayerById,
  reactivatePlayerById,
  getFilterOptionsAdmin,
} from '../_actions/action';

import type { User, PlayerRecord, ViewMode, PendingConflictCheckResult } from './user-management/types';
import { getPermissionsStr } from './user-management/types';
import { FilterDropdown } from './user-management/FilterDropdown';
import { SearchInput } from './user-management/SearchInput';
import { ActiveUserCard } from './user-management/ActiveUserCard';
import { PlayerRecordCard } from './user-management/PlayerRecordCard';
import { PendingUserCard } from './user-management/PendingUserCard';
import { DeactivateConfirmModal } from './user-management/DeactivateConfirmModal';
import { ReactivateConfirmModal } from './user-management/ReactivateConfirmModal';
import { PlayerConflictModal } from './user-management/PlayerConflictModal';

export type { User };

// ── helpers ──────────────────────────────────────────────────────────────────

/** True for view modes that show individual player records */
const isPlayerView = (mode: ViewMode) => mode === 'players' || mode === 'inactive';

interface BoardState {
  viewMode: ViewMode;
  searchQuery: string;
  selectedLocationId: string;
  filterLocations: Array<{ id: string; name: string }>;
  playerRecordMap: Partial<Record<'players' | 'inactive', PlayerRecord[]>>;
  userMap: Record<string, User[]>;
  isLoading: boolean;
  currentPage: number;
  pageSize: number;
  playerToDeactivate: PlayerRecord | null;
  playerToReactivate: PlayerRecord | null;
  isSubmittingAction: boolean;
  conflictData: PendingConflictCheckResult | null;
}

type BoardAction =
  | { type: 'SET_VIEW_MODE'; payload: ViewMode }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_LOCATION_ID'; payload: string }
  | { type: 'SET_FILTER_LOCATIONS'; payload: Array<{ id: string; name: string }> }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_PLAYER_RECORDS'; key: 'players' | 'inactive'; payload: PlayerRecord[] }
  | { type: 'SET_USERS'; key: string; payload: User[] }
  | { type: 'REMOVE_PENDING_USER'; id: string }
  | { type: 'CLEAR_PLAYER_CACHE' }
  | { type: 'DEACTIVATE_PLAYER_SUCCESS'; player: PlayerRecord }
  | { type: 'REACTIVATE_PLAYER_SUCCESS'; player: PlayerRecord }
  | { type: 'SET_PAGE'; payload: number }
  | { type: 'SET_PAGE_SIZE'; payload: number }
  | { type: 'SET_PLAYER_TO_DEACTIVATE'; payload: PlayerRecord | null }
  | { type: 'SET_PLAYER_TO_REACTIVATE'; payload: PlayerRecord | null }
  | { type: 'SET_SUBMITTING_ACTION'; payload: boolean }
  | { type: 'SET_CONFLICT_DATA'; payload: PendingConflictCheckResult | null };

function boardReducer(state: BoardState, action: BoardAction): BoardState {
  switch (action.type) {
    case 'SET_VIEW_MODE':
      return {
        ...state,
        viewMode: action.payload,
        selectedLocationId: 'all',
        currentPage: 1,
      };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload, currentPage: 1 };
    case 'SET_LOCATION_ID':
      return { ...state, selectedLocationId: action.payload, currentPage: 1 };
    case 'SET_FILTER_LOCATIONS':
      return { ...state, filterLocations: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_PLAYER_RECORDS':
      return {
        ...state,
        playerRecordMap: { ...state.playerRecordMap, [action.key]: action.payload },
        isLoading: false,
      };
    case 'SET_USERS':
      return {
        ...state,
        userMap: { ...state.userMap, [action.key]: action.payload },
        isLoading: false,
      };
    case 'REMOVE_PENDING_USER':
      return {
        ...state,
        userMap: {
          ...state.userMap,
          pending: (state.userMap.pending || []).filter((u) => u.id !== action.id),
        },
      };
    case 'CLEAR_PLAYER_CACHE':
      return { ...state, playerRecordMap: {} };
    case 'DEACTIVATE_PLAYER_SUCCESS':
      return {
        ...state,
        playerRecordMap: {
          ...state.playerRecordMap,
          players: (state.playerRecordMap.players ?? []).filter((p) => p.id !== action.player.id),
          ...(state.playerRecordMap.inactive
            ? { inactive: [{ ...action.player, is_active: false }, ...state.playerRecordMap.inactive] }
            : {}),
        },
        playerToDeactivate: null,
      };
    case 'REACTIVATE_PLAYER_SUCCESS':
      return {
        ...state,
        playerRecordMap: {
          ...state.playerRecordMap,
          inactive: (state.playerRecordMap.inactive ?? []).filter((p) => p.id !== action.player.id),
          ...(state.playerRecordMap.players
            ? { players: [{ ...action.player, is_active: true }, ...state.playerRecordMap.players] }
            : {}),
        },
        playerToReactivate: null,
      };
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    case 'SET_PAGE_SIZE':
      return { ...state, pageSize: action.payload, currentPage: 1 };
    case 'SET_PLAYER_TO_DEACTIVATE':
      return { ...state, playerToDeactivate: action.payload };
    case 'SET_PLAYER_TO_REACTIVATE':
      return { ...state, playerToReactivate: action.payload };
    case 'SET_SUBMITTING_ACTION':
      return { ...state, isSubmittingAction: action.payload };
    case 'SET_CONFLICT_DATA':
      return { ...state, conflictData: action.payload };
  }
}

export function UserManagementBoardView({ initialPlayers = [] }: { initialPlayers?: PlayerRecord[] }) {
  const { showSnackbar } = useSnackbar();
  const [state, dispatch] = useReducer(boardReducer, {
    viewMode: 'players',
    searchQuery: '',
    selectedLocationId: 'all',
    filterLocations: [],
    playerRecordMap: { players: initialPlayers },
    userMap: {},
    isLoading: false,
    currentPage: 1,
    pageSize: 10,
    playerToDeactivate: null,
    playerToReactivate: null,
    isSubmittingAction: false,
    conflictData: null,
  });

  const {
    viewMode,
    searchQuery,
    selectedLocationId,
    filterLocations,
    playerRecordMap,
    userMap,
    isLoading,
    currentPage,
    pageSize,
    playerToDeactivate,
    playerToReactivate,
    isSubmittingAction,
    conflictData,
  } = state;

  // Load location filter options on mount
  useEffect(() => {
    getFilterOptionsAdmin()
      .then((opts) => dispatch({ type: 'SET_FILTER_LOCATIONS', payload: opts.locations }))
      .catch((err) => console.error('Failed to load filter options:', err));
  }, []);

  // Fetch data when view mode changes (cached after first load)
  useEffect(() => {
    if (isPlayerView(viewMode)) {
      const key = viewMode as 'players' | 'inactive';
      if (playerRecordMap[key]) {
        dispatch({ type: 'SET_LOADING', payload: false });
        return;
      }

      let mounted = true;
      dispatch({ type: 'SET_LOADING', payload: true });
      getPlayerRecords(viewMode === 'players' ? 'active' : 'inactive')
        .then((data) => {
          if (mounted) {
            dispatch({ type: 'SET_PLAYER_RECORDS', key, payload: data });
          }
        })
        .catch((err) => {
          console.error('Failed to fetch player records:', err);
          if (mounted) dispatch({ type: 'SET_LOADING', payload: false });
        });
      return () => { mounted = false; };
    } else {
      if (userMap[viewMode]) {
        dispatch({ type: 'SET_LOADING', payload: false });
        return;
      }

      let mounted = true;
      dispatch({ type: 'SET_LOADING', payload: true });
      getUsersByCategory(viewMode as 'coaches' | 'pending')
        .then((data) => {
          if (mounted) {
            dispatch({ type: 'SET_USERS', key: viewMode, payload: data });
          }
        })
        .catch((err) => {
          console.error('Failed to fetch users:', err);
          if (mounted) dispatch({ type: 'SET_LOADING', payload: false });
        });
      return () => { mounted = false; };
    }
  }, [viewMode]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Filtered list ─────────────────────────────────────────────────────────

  const filteredPlayerRecords = useMemo<PlayerRecord[]>(() => {
    if (!isPlayerView(viewMode)) return [];
    const key = viewMode as 'players' | 'inactive';
    const records = playerRecordMap[key] ?? [];

    return records.filter((p) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const fullName = `${p.first_name} ${p.last_name}`.toLowerCase();
        const parentNames = (p.parent_accounts ?? [])
          .map((a) => `${a.first_name} ${a.last_name}`)
          .join(' ')
          .toLowerCase();
        const linkedName = p.linked_user
          ? `${p.linked_user.first_name} ${p.linked_user.last_name}`.toLowerCase()
          : '';
        if (
          !fullName.includes(q) &&
          !parentNames.includes(q) &&
          !linkedName.includes(q)
        ) return false;
      }
      if (selectedLocationId !== 'all' && p.location?.id !== selectedLocationId) return false;
      return true;
    });
  }, [viewMode, playerRecordMap, searchQuery, selectedLocationId]);

  const filteredUserList = useMemo<User[]>(() => {
    if (isPlayerView(viewMode)) return [];
    const users = userMap[viewMode] ?? [];

    return users.filter((user) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const fullName = `${user.first_name || ''} ${user.last_name || ''}`.toLowerCase();
        const email = (user.email || '').toLowerCase();
        const mobile = (user.mobile_number || '').toLowerCase();
        if (!fullName.includes(q) && !email.includes(q) && !mobile.includes(q)) return false;
      }
      return true;
    });
  }, [viewMode, userMap, searchQuery]);

  // Select whichever filtered list is active
  const filteredList = isPlayerView(viewMode) ? filteredPlayerRecords : filteredUserList;
  const totalRecords = filteredList.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedList = filteredList.slice(startIndex, startIndex + pageSize);

  // ── Pending user helpers (user-based) ─────────────────────────────────────

  const handleRemovePending = (id: string) => {
    dispatch({ type: 'REMOVE_PENDING_USER', id });
  };

  const handleConflictResolved = (id: string) => {
    dispatch({ type: 'REMOVE_PENDING_USER', id });
    dispatch({ type: 'CLEAR_PLAYER_CACHE' });
  };

  // ── Player record deactivation / reactivation ─────────────────────────────

  const handleConfirmDeactivate = async () => {
    if (!playerToDeactivate) return;
    dispatch({ type: 'SET_SUBMITTING_ACTION', payload: true });
    try {
      const res = await deactivatePlayerById(playerToDeactivate.id);
      if (res.success) {
        dispatch({ type: 'DEACTIVATE_PLAYER_SUCCESS', player: playerToDeactivate });
      } else {
        showSnackbar({ message: res.error || 'Failed to deactivate player', type: 'error' });
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error deactivating player';
      showSnackbar({ message, type: 'error' });
    } finally {
      dispatch({ type: 'SET_SUBMITTING_ACTION', payload: false });
    }
  };

  const handleConfirmReactivate = async () => {
    if (!playerToReactivate) return;
    dispatch({ type: 'SET_SUBMITTING_ACTION', payload: true });
    try {
      const res = await reactivatePlayerById(playerToReactivate.id);
      if (res.success) {
        dispatch({ type: 'REACTIVATE_PLAYER_SUCCESS', player: playerToReactivate });
      } else {
        showSnackbar({ message: res.error || 'Failed to reactivate player', type: 'error' });
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error reactivating player';
      showSnackbar({ message, type: 'error' });
    } finally {
      dispatch({ type: 'SET_SUBMITTING_ACTION', payload: false });
    }
  };

  // ── Header text ───────────────────────────────────────────────────────────

  const getHeaderTitle = () => {
    if (viewMode === 'players') return `ACTIVE PLAYERS (${filteredList.length})`;
    if (viewMode === 'coaches') return `ACTIVE COACHES (${filteredList.length})`;
    if (viewMode === 'inactive') return `INACTIVE PLAYERS (${filteredList.length})`;
    return `PENDING USERS (${filteredList.length})`;
  };

  const getEmptyMessage = () => {
    if (selectedLocationId !== 'all') {
      const locName = filterLocations.find((l) => l.id === selectedLocationId)?.name || 'this location';
      return `No ${viewMode === 'players' ? 'active players' : 'inactive players'} found at ${locName}.`;
    }
    if (viewMode === 'players') return 'No active players found.';
    if (viewMode === 'inactive') return 'No inactive players found.';
    if (viewMode === 'coaches') return 'No active coaches found.';
    return 'No pending users found.';
  };

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="flex flex-col gap-6 w-full relative">
      {/* Header */}
      <section className="flex flex-col gap-1">
        <h2 className="text-[20px] leading-[28px] font-bold text-slate-900">User Management</h2>
        <p className="text-[14px] leading-[20px] text-slate-500">
          Manage access and roles for all academy members.
        </p>
      </section>

      {/* Controls */}
      <div className="flex flex-col gap-3">
        <SearchInput
          value={searchQuery}
          onChange={(val) => dispatch({ type: 'SET_SEARCH_QUERY', payload: val })}
        />
        <FilterDropdown
          value={viewMode}
          onChange={(mode) => dispatch({ type: 'SET_VIEW_MODE', payload: mode })}
          disabled={isLoading}
        />

        {/* Location filter for player views */}
        {isPlayerView(viewMode) && filterLocations.length > 0 && (
          <div className="relative w-full">
            <label className="sr-only" htmlFor="admin-location-filter">Filter by Location</label>
            <select
              id="admin-location-filter"
              value={selectedLocationId}
              onChange={(e) => dispatch({ type: 'SET_LOCATION_ID', payload: e.target.value })}
              className="w-full h-[42px] pl-3 pr-8 appearance-none bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus-visible:ring-2 focus-visible:ring-slate-900 outline-none cursor-pointer truncate shadow-sm"
            >
              <option value="all">All Locations ({filterLocations.length})</option>
              {filterLocations.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[18px]" aria-hidden="true">
              expand_more
            </span>
          </div>
        )}
      </div>

      {/* List */}
      <div className="flex flex-col gap-3 min-h-[40vh]">
        <h3 className="text-[12px] font-semibold text-slate-500 px-1 uppercase tracking-wider">
          {getHeaderTitle()}
        </h3>

        {isLoading ? (
          <ListSkeleton count={4} />
        ) : filteredList.length === 0 ? (
          <div className="text-center text-sm text-slate-500 py-8 bg-white rounded-2xl border border-slate-200 shadow-sm">
            {getEmptyMessage()}
          </div>
        ) : isPlayerView(viewMode) ? (
          // ── Player record cards ──
          (paginatedList as PlayerRecord[]).map((player) => (
            <PlayerRecordCard
              key={player.id}
              player={player}
              isInactive={viewMode === 'inactive'}
              onDeactivate={
                viewMode === 'players'
                  ? (p) => dispatch({ type: 'SET_PLAYER_TO_DEACTIVATE', payload: p })
                  : undefined
              }
              onReactivate={
                viewMode === 'inactive'
                  ? (p) => dispatch({ type: 'SET_PLAYER_TO_REACTIVATE', payload: p })
                  : undefined
              }
            />
          ))
        ) : (
          // ── User cards (coaches / pending) ──
          (paginatedList as User[]).map((user) => {
            if (viewMode === 'pending') {
              return (
                <PendingUserCard
                  key={user.id}
                  user={user}
                  onApprove={handleRemovePending}
                  onConflict={(data) => dispatch({ type: 'SET_CONFLICT_DATA', payload: data })}
                />
              );
            }
            return (
              <ActiveUserCard
                key={user.id}
                user={user}
                isAdmin={getPermissionsStr(user).includes('admin')}
                onDeactivate={undefined}
                onReactivate={undefined}
                isInactive={false}
              />
            );
          })
        )}

        {/* Pagination */}
        {!isLoading && totalRecords > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalRecords}
            pageSize={pageSize}
            pageSizeOptions={[5, 10, 20]}
            onPageChange={(page) => dispatch({ type: 'SET_PAGE', payload: page })}
            onPageSizeChange={(size) => dispatch({ type: 'SET_PAGE_SIZE', payload: size })}
            showPageSizeSelector={true}
          />
        )}
      </div>

      {/* Confirmation modals — work for PlayerRecord via NamedEntity */}
      <DeactivateConfirmModal
        user={playerToDeactivate}
        isOpen={Boolean(playerToDeactivate)}
        onClose={() => dispatch({ type: 'SET_PLAYER_TO_DEACTIVATE', payload: null })}
        onConfirm={handleConfirmDeactivate}
        isSubmitting={isSubmittingAction}
      />

      <ReactivateConfirmModal
        user={playerToReactivate}
        isOpen={Boolean(playerToReactivate)}
        onClose={() => dispatch({ type: 'SET_PLAYER_TO_REACTIVATE', payload: null })}
        onConfirm={handleConfirmReactivate}
        isSubmitting={isSubmittingAction}
      />

      {conflictData && (
        <PlayerConflictModal
          conflictData={conflictData}
          locations={filterLocations}
          onClose={() => dispatch({ type: 'SET_CONFLICT_DATA', payload: null })}
          onResolved={handleConflictResolved}
        />
      )}
    </div>
  );
}
