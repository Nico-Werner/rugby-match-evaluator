'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createMatch } from '@/lib/services/matches';

const groupOptions = [
  { id: 'm19', name: 'M-19', teams: ['M19-A', 'M19-B', 'M19-C', 'M19-D'], defaultPeriod: 35 },
  { id: 'm17', name: 'M-17', teams: ['M17-A', 'M17-B'], defaultPeriod: 30 }
];

export default function NewMatchPage() {
  const [selectedGroup, setSelectedGroup] = useState(groupOptions[0]);
  const [team, setTeam] = useState(groupOptions[0].teams[0]);
  const [rival, setRival] = useState('');
  const [periodLength, setPeriodLength] = useState(groupOptions[0].defaultPeriod);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!team || !rival) {
      setError('Completá el equipo y rival.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const matchId = await createMatch({
        groupId: selectedGroup.id,
        teamId: team.toLowerCase(),
        teamName: team,
        rivalName: rival,
        periodLengthMinutes: periodLength,
        scheduledAt: new Date()
      });
      router.push(`/matches/${matchId}`);
    } catch (err) {
      setError('No pudimos crear el partido. Revisá tu conexión y credenciales Firebase.');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <header>
        <p className="text-sm uppercase text-slate-500">Configurar</p>
        <h1 className="text-3xl font-bold text-slate-900">Nuevo partido</h1>
        <p className="text-sm text-slate-500">Elegí el equipo del grupo, confirmá el rival y la duración de cada periodo.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm">
          <span className="text-slate-600">Grupo</span>
          <select
            className="w-full rounded border border-slate-300 bg-white px-3 py-2"
            value={selectedGroup.id}
            onChange={(event) => {
              const next = groupOptions.find((g) => g.id === event.target.value)!;
              setSelectedGroup(next);
              setTeam(next.teams[0]);
              setPeriodLength(next.defaultPeriod);
            }}
          >
            {groupOptions.map((group) => (
              <option key={group.id} value={group.id} className="bg-zinc-900">
                {group.name}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm">
          <span className="text-slate-600">Equipo</span>
          <select
            className="w-full rounded border border-slate-300 bg-white px-3 py-2"
            value={team}
            onChange={(event) => setTeam(event.target.value)}
          >
            {selectedGroup.teams.map((teamOption) => (
              <option key={teamOption} value={teamOption} className="bg-zinc-900">
                {teamOption}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm">
          <span className="text-slate-600">Rival</span>
          <input
            type="text"
            placeholder="Nombre del rival"
            className="w-full rounded border border-slate-300 bg-white px-3 py-2"
            value={rival}
            onChange={(event) => setRival(event.target.value)}
          />
        </label>
        <label className="space-y-2 text-sm">
          <span className="text-slate-600">Duración de cada periodo (min)</span>
          <input
            type="number"
            min={10}
            max={45}
            className="w-full rounded border border-slate-300 bg-white px-3 py-2"
            value={periodLength}
            onChange={(event) => setPeriodLength(Number(event.target.value))}
          />
        </label>
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="rounded bg-emerald-500 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
      >
        {submitting ? 'Creando...' : 'Crear partido'}
      </button>
    </form>
  );
}
