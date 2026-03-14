'use client';

import { StatField } from '@/lib/data/stat-definitions';
import { useMatchStore } from '@/lib/stores/match-store';

const toneStyles: Record<string, string> = {
  positive: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  negative: 'border-red-200 bg-red-50 text-red-900'
};

export function StatFieldControl({ field }: { field: StatField }) {
  const value = useMatchStore((state) => state.fields[field.id]?.value ?? 0);
  const applyDelta = useMatchStore((state) => state.applyDelta);
  const toggleBoolean = useMatchStore((state) => state.toggleBoolean);

  if (field.kind === 'boolean') {
    const active = value > 0;
    return (
      <button
        type="button"
        onClick={() => toggleBoolean(field)}
        className={`rounded border px-3 py-2 text-left text-sm font-semibold transition ${
          active ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : 'border-slate-200 text-slate-600 hover:border-slate-400'
        }`}
      >
        {field.label}
      </button>
    );
  }

  const palette =
    field.tone && toneStyles[field.tone]
      ? toneStyles[field.tone]
      : 'border-slate-200 bg-white text-slate-900';
  const valueColor =
    field.tone === 'positive'
      ? 'text-emerald-900'
      : field.tone === 'negative'
      ? 'text-red-900'
      : 'text-slate-900';

  return (
    <div
      className={`flex items-center justify-between rounded border px-3 py-2 text-sm shadow-sm ${palette}`}
    >
      <div>
        <p className="font-medium">{field.label}</p>
        {field.description && <p className="text-xs text-slate-600">{field.description}</p>}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => applyDelta(field, -1)}
          className="rounded border border-slate-300 px-2 py-1 text-lg leading-none"
        >
          –
        </button>
        <span className={`min-w-[2ch] text-center font-mono text-xl ${valueColor}`}>{value}</span>
        <button
          type="button"
          onClick={() => applyDelta(field, 1)}
          className="rounded border border-slate-300 px-2 py-1 text-lg leading-none"
        >
          +
        </button>
      </div>
    </div>
  );
}
