import Link from 'next/link';
import { MatchesList } from '@/components/matches/MatchesList';

export default function MatchesPage() {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase text-slate-500">Calendario</p>
          <h1 className="text-3xl font-bold text-slate-900">Partidos</h1>
        </div>
        <Link className="rounded bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow" href="/matches/new">
          Nuevo partido
        </Link>
      </header>
      <MatchesList />
    </div>
  );
}
