'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { MatchRecord } from '@/lib/types/match';
import { subscribeToMatches } from '@/lib/services/matches';

export function MatchesList() {
  const [matches, setMatches] = useState<MatchRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToMatches((records) => {
      setMatches(records);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return <p className="text-sm text-slate-500">Cargando partidos...</p>;
  }

  if (!matches.length) {
    return <p className="text-sm text-slate-500">No hay partidos configurados aún.</p>;
  }

  return (
    <div className="grid gap-4">
      {matches.map((match) => (
        <Link
          key={match.id}
          href={`/matches/${match.id}`}
          className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-500">{new Date(match.scheduledAt).toLocaleString()}</p>
              <p className="text-xl font-semibold text-slate-900">
                {match.teamName} vs {match.rivalName}
              </p>
              <p className="text-xs text-slate-500">Periodo: {match.periodLengthMinutes} min</p>
            </div>
            <span className="rounded-full border border-slate-200 px-3 py-1 text-xs uppercase tracking-wide text-slate-600">
              {match.status}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
