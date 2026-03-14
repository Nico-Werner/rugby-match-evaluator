'use client';

import { create } from 'zustand';
import type { MatchRecord } from '@/lib/types/match';
import { subscribeToMatches } from '@/lib/services/matches';

interface MatchesState {
  matches: MatchRecord[];
  loading: boolean;
  initialized: boolean;
}

const useMatchesCache = create<MatchesState>(() => ({ matches: [], loading: true, initialized: false }));

let unsubscribe: (() => void) | null = null;

function ensureMatchesSubscription() {
  if (unsubscribe) return;
  unsubscribe = subscribeToMatches((records) => {
    useMatchesCache.setState({ matches: records, loading: false, initialized: true });
  });
}

export function useCachedMatches() {
  const matches = useMatchesCache((state) => state.matches);
  const loading = useMatchesCache((state) => state.loading);

  ensureMatchesSubscription();

  return { matches, loading };
}
