const mockGroups = [
  {
    id: 'm19',
    name: 'M-19',
    defaultPeriod: 35,
    teams: ['M19-A', 'M19-B', 'M19-C', 'M19-D']
  },
  {
    id: 'm17',
    name: 'M-17',
    defaultPeriod: 30,
    teams: ['M17-A', 'M17-B']
  }
];

export default function TeamsPage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm uppercase text-slate-500">Grupos</p>
        <h1 className="text-3xl font-bold text-slate-900">Equipos</h1>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {mockGroups.map((group) => (
          <div key={group.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Grupo</p>
                <p className="text-xl font-semibold text-slate-900">{group.name}</p>
              </div>
              <p className="text-sm text-slate-500">Periodo: {group.defaultPeriod} min</p>
            </div>
            <ul className="mt-4 space-y-2">
              {group.teams.map((team) => (
                <li key={team} className="rounded border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                  {team}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
