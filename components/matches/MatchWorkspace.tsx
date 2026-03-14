'use client';

import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase/firestore';
import type { MatchRecord } from '@/lib/types/match';
import { MatchTimer } from '@/components/match/MatchTimer';
import { STAT_STRUCTURE } from '@/lib/data/stat-definitions';
import { StatCategorySection } from '@/components/match/StatCategorySection';
import { defaultPeriodMinutes } from '@/lib/env';
import { useMatchStore } from '@/lib/stores/match-store';

export function MatchWorkspace({ matchId }: { matchId: string }) {
  const [match, setMatch] = useState<MatchRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const setMatchContext = useMatchStore((state) => state.setMatchContext);

  useEffect(() => {
    const ref = doc(db, 'matches', matchId);
    const unsubscribe = onSnapshot(ref, (snapshot) => {
      setMatch(snapshot.exists() ? ({ id: snapshot.id, ...(snapshot.data() as Omit<MatchRecord, 'id'>) }) : null);
      setLoading(false);
    });
    return unsubscribe;
  }, [matchId]);

  useEffect(() => {
    setMatchContext(matchId);
    return () => setMatchContext(null);
  }, [matchId, setMatchContext]);

  if (loading) {
    return <p className="text-sm text-slate-500">Cargando partido...</p>;
  }

  if (!match) {
    return <p className="text-sm text-red-500">No encontramos este partido.</p>;
  }

  const periodLengthMs = (match.periodLengthMinutes ?? defaultPeriodMinutes) * 60 * 1000;

  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm uppercase text-slate-500">Partido</p>
        <h1 className="text-3xl font-bold text-slate-900">
          {match.teamName} vs {match.rivalName}
        </h1>
        <p className="text-sm text-slate-500">
          {new Date(match.scheduledAt).toLocaleString()} · Periodo {match.periodLengthMinutes} min
        </p>
      </header>
      <MatchTimer periodLengthMs={periodLengthMs} />
      <div className="space-y-12">
        {STAT_STRUCTURE.map((category) => (
          <StatCategorySection key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
