'use client';

import { useEffect, useState } from 'react';
import { useMatchStore } from '@/lib/stores/match-store';
import { formatMs } from '@/lib/utils/time';

type MatchTimerProps = {
  periodLengthMs: number;
};

export function MatchTimer({ periodLengthMs }: MatchTimerProps) {
  const { startedAt, elapsedBeforePause, isRunning, currentPeriod, start, pause, resume, togglePeriod } =
    useMatchStore();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = (startedAt ? Date.now() - startedAt : 0) + elapsedBeforePause;
      setDisplay(elapsed);
    }, 500);
    return () => clearInterval(interval);
  }, [startedAt, elapsedBeforePause]);

  const overTime = display > periodLengthMs;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase text-slate-500">Periodo actual</p>
          <p className="text-3xl font-semibold text-slate-900">{currentPeriod}</p>
        </div>
        <div>
          <p className="text-sm uppercase text-slate-500">Tiempo</p>
          <p className={`text-4xl font-mono ${overTime ? 'text-red-500' : 'text-slate-900'}`}>
            {formatMs(display)}
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={start}
          className="rounded bg-emerald-500 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
          disabled={isRunning}
        >
          Start
        </button>
        <button
          type="button"
          onClick={isRunning ? pause : resume}
          className="rounded bg-amber-400 px-4 py-2 text-sm font-semibold text-amber-900"
        >
          {isRunning ? 'Pause' : 'Resume'}
        </button>
        <button
          type="button"
          onClick={togglePeriod}
          className="rounded border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
        >
          Cambiar periodo
        </button>
      </div>
      {overTime && (
        <p className="mt-2 text-xs text-red-500">
          El reloj supera el tiempo configurado. Confirma el final del periodo cuando corresponda.
        </p>
      )}
    </div>
  );
}
