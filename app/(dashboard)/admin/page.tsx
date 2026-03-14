'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/providers/AuthProvider';
import { subscribeToUsers, UserWithId } from '@/lib/services/users';
import { createGroup, createTeam, subscribeToGroups, subscribeToTeams } from '@/lib/services/groups';
import type { GroupRecord, TeamRecord } from '@/lib/types/group';

const defaultGroupForm = {
  name: '',
  defaultPeriodMinutes: 35,
  coaches: [] as string[],
  managers: [] as string[]
};

const defaultTeamForm = {
  name: '',
  groupId: '',
  coaches: [] as string[],
  managers: [] as string[]
};

export default function AdminPage() {
  const { profile, loading } = useAuth();
  const router = useRouter();

  const [users, setUsers] = useState<UserWithId[]>([]);
  const [groups, setGroups] = useState<GroupRecord[]>([]);
  const [teams, setTeams] = useState<TeamRecord[]>([]);
  const [groupForm, setGroupForm] = useState(defaultGroupForm);
  const [teamForm, setTeamForm] = useState(defaultTeamForm);
  const [submittingGroup, setSubmittingGroup] = useState(false);
  const [submittingTeam, setSubmittingTeam] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && profile && profile.role !== 'SUPER_ADMIN') {
      router.replace('/matches');
    }
  }, [loading, profile, router]);

  useEffect(() => {
    if (profile?.role !== 'SUPER_ADMIN') return;
    const unsubscribe = subscribeToUsers(setUsers);
    return unsubscribe;
  }, [profile]);

  useEffect(() => {
    if (profile?.role !== 'SUPER_ADMIN') return;
    const unsubscribe = subscribeToGroups(setGroups);
    return unsubscribe;
  }, [profile]);

  useEffect(() => {
    if (profile?.role !== 'SUPER_ADMIN') return;
    const unsubscribe = subscribeToTeams(setTeams);
    return unsubscribe;
  }, [profile]);

  const teamsByGroup = useMemo(() => {
    return teams.reduce<Record<string, TeamRecord[]>>((acc, team) => {
      if (!acc[team.groupId]) acc[team.groupId] = [];
      acc[team.groupId].push(team);
      return acc;
    }, {});
  }, [teams]);

  const handleGroupSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!groupForm.name.trim()) {
      setError('Ingresá un nombre de grupo.');
      return;
    }
    setError(null);
    setSubmittingGroup(true);
    try {
      await createGroup(groupForm);
      setGroupForm(defaultGroupForm);
    } catch (err) {
      console.error(err);
      setError('No se pudo crear el grupo.');
    } finally {
      setSubmittingGroup(false);
    }
  };

  const handleTeamSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!teamForm.groupId || !teamForm.name.trim()) {
      setError('Seleccioná un grupo y un nombre para el equipo.');
      return;
    }
    setError(null);
    setSubmittingTeam(true);
    try {
      await createTeam(teamForm);
      setTeamForm(defaultTeamForm);
    } catch (err) {
      console.error(err);
      setError('No se pudo crear el equipo.');
    } finally {
      setSubmittingTeam(false);
    }
  };

  if (loading || profile?.role !== 'SUPER_ADMIN') {
    return <p className="text-sm text-slate-500">Verificando permisos...</p>;
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="text-sm uppercase text-slate-500">Administración</p>
        <h1 className="text-3xl font-bold text-slate-900">Grupos y equipos</h1>
        <p className="text-sm text-slate-500">Creá grupos, equipos y asigná coaches/managers.</p>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Nuevo grupo</h2>
        <form className="mt-4 space-y-4" onSubmit={handleGroupSubmit}>
          <label className="block text-sm">
            <span className="text-slate-600">Nombre</span>
            <input
              type="text"
              value={groupForm.name}
              onChange={(e) => setGroupForm((prev) => ({ ...prev, name: e.target.value }))}
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-600">Duración por periodo (min)</span>
            <input
              type="number"
              min={10}
              max={45}
              value={groupForm.defaultPeriodMinutes}
              onChange={(e) => setGroupForm((prev) => ({ ...prev, defaultPeriodMinutes: Number(e.target.value) }))}
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
            />
          </label>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm">
              <span className="text-slate-600">Coaches</span>
              <select
                multiple
                value={groupForm.coaches}
                onChange={(e) =>
                  setGroupForm((prev) => ({
                    ...prev,
                    coaches: Array.from(e.target.selectedOptions, (option) => option.value)
                  }))
                }
                className="mt-1 h-28 w-full rounded border border-slate-300 px-3 py-2"
              >
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.email ?? user.id}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm">
              <span className="text-slate-600">Managers</span>
              <select
                multiple
                value={groupForm.managers}
                onChange={(e) =>
                  setGroupForm((prev) => ({
                    ...prev,
                    managers: Array.from(e.target.selectedOptions, (option) => option.value)
                  }))
                }
                className="mt-1 h-28 w-full rounded border border-slate-300 px-3 py-2"
              >
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.email ?? user.id}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            disabled={submittingGroup}
            className="rounded bg-emerald-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {submittingGroup ? 'Guardando...' : 'Crear grupo'}
          </button>
        </form>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Nuevo equipo</h2>
        <form className="mt-4 space-y-4" onSubmit={handleTeamSubmit}>
          <label className="block text-sm">
            <span className="text-slate-600">Grupo</span>
            <select
              value={teamForm.groupId}
              onChange={(e) => setTeamForm((prev) => ({ ...prev, groupId: e.target.value }))}
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
            >
              <option value="">Seleccioná un grupo</option>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-slate-600">Nombre del equipo</span>
            <input
              type="text"
              value={teamForm.name}
              onChange={(e) => setTeamForm((prev) => ({ ...prev, name: e.target.value }))}
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
            />
          </label>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm">
              <span className="text-slate-600">Coaches</span>
              <select
                multiple
                value={teamForm.coaches}
                onChange={(e) =>
                  setTeamForm((prev) => ({
                    ...prev,
                    coaches: Array.from(e.target.selectedOptions, (option) => option.value)
                  }))
                }
                className="mt-1 h-28 w-full rounded border border-slate-300 px-3 py-2"
              >
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.email ?? user.id}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm">
              <span className="text-slate-600">Managers</span>
              <select
                multiple
                value={teamForm.managers}
                onChange={(e) =>
                  setTeamForm((prev) => ({
                    ...prev,
                    managers: Array.from(e.target.selectedOptions, (option) => option.value)
                  }))
                }
                className="mt-1 h-28 w-full rounded border border-slate-300 px-3 py-2"
              >
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.email ?? user.id}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            disabled={submittingTeam}
            className="rounded bg-emerald-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {submittingTeam ? 'Guardando...' : 'Crear equipo'}
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Listado</h2>
        <div className="space-y-4">
          {groups.map((group) => (
            <div key={group.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-slate-500">Grupo</p>
                  <p className="text-lg font-semibold text-slate-900">{group.name}</p>
                  <p className="text-xs text-slate-500">Periodo: {group.defaultPeriodMinutes} min</p>
                </div>
                <div className="text-xs text-slate-500">
                  <p>Coaches: {group.coaches.length}</p>
                  <p>Managers: {group.managers.length}</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <p className="text-sm font-semibold text-slate-700">Equipos</p>
                <ul className="space-y-2">
                  {(teamsByGroup[group.id] ?? []).map((team) => (
                    <li key={team.id} className="rounded border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900">{team.name}</span>
                        <span className="text-xs text-slate-500">
                          Coaches: {team.coaches.length} · Managers: {team.managers.length}
                        </span>
                      </div>
                    </li>
                  ))}
                  {!teamsByGroup[group.id]?.length && (
                    <li className="text-sm text-slate-500">Sin equipos asignados.</li>
                  )}
                </ul>
              </div>
            </div>
          ))}
          {!groups.length && <p className="text-sm text-slate-500">Todavía no hay grupos creados.</p>}
        </div>
      </section>
    </div>
  );
}
