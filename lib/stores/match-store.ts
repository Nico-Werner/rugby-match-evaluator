'use client';

import { create } from 'zustand';
import type { StatField } from '../data/stat-definitions';
import { recordMatchLog } from '@/lib/services/match-logs';

type LogEntry = {
  id: string;
  fieldId: string;
  delta: number;
  resultingValue: number;
  timestampMs: number;
  period: 1 | 2;
};

type FieldState = Record<string, { value: number; lastUpdated: number | null }>;

type MatchState = {
  matchId: string | null;
  startedAt: number | null;
  elapsedBeforePause: number;
  isRunning: boolean;
  currentPeriod: 1 | 2;
  fields: FieldState;
  logs: LogEntry[];
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  togglePeriod: () => void;
  applyDelta: (field: StatField, delta: number) => void;
  toggleBoolean: (field: StatField) => void;
  setMatchContext: (matchId: string | null) => void;
};

const now = () => Date.now();

export const useMatchStore = create<MatchState>((set, get) => ({
  matchId: null,
  startedAt: null,
  elapsedBeforePause: 0,
  isRunning: false,
  currentPeriod: 1,
  fields: {},
  logs: [],
  setMatchContext: (matchId) => {
    set({
      matchId,
      startedAt: null,
      elapsedBeforePause: 0,
      isRunning: false,
      currentPeriod: 1,
      fields: {},
      logs: []
    });
  },
  start: () => {
    const { startedAt, isRunning } = get();
    if (startedAt || isRunning) return;
    set({ startedAt: now(), isRunning: true, elapsedBeforePause: 0, logs: [] });
  },
  pause: () => {
    const { isRunning, startedAt, elapsedBeforePause } = get();
    if (!isRunning || !startedAt) return;
    set({
      isRunning: false,
      elapsedBeforePause: elapsedBeforePause + (now() - startedAt),
      startedAt: null
    });
  },
  resume: () => {
    if (get().isRunning) return;
    set({ startedAt: now(), isRunning: true });
  },
  reset: () =>
    set({
      startedAt: null,
      elapsedBeforePause: 0,
      isRunning: false,
      currentPeriod: 1,
      fields: {},
      logs: []
    }),
  togglePeriod: () => set({ currentPeriod: get().currentPeriod === 1 ? 2 : 1 }),
  applyDelta: (field, delta) => {
    const { fields, startedAt, elapsedBeforePause, currentPeriod, logs, matchId } = get();
    const current = fields[field.id]?.value ?? 0;
    const newValue = current + delta;
    const timestampMs = (startedAt ? now() - startedAt : 0) + elapsedBeforePause;

    set({
      fields: {
        ...fields,
        [field.id]: {
          value: newValue,
          lastUpdated: timestampMs
        }
      },
      logs: [
        ...logs,
        {
          id: `${field.id}-${logs.length + 1}`,
          fieldId: field.id,
          delta,
          resultingValue: newValue,
          timestampMs,
          period: currentPeriod
        }
      ]
    });

    if (matchId) {
      recordMatchLog(matchId, {
        fieldId: field.id,
        fieldLabel: field.label,
        delta,
        resultingValue: newValue,
        timestampMs,
        period: currentPeriod
      });
    }
  },
  toggleBoolean: (field) => {
    const { fields } = get();
    const currentValue = fields[field.id]?.value ?? 0;
    const newValue = currentValue === 1 ? 0 : 1;
    get().applyDelta(field, newValue - currentValue);
  }
}));
