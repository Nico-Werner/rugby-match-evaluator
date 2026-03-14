'use client';

import { memo } from 'react';
import { StatFieldPair } from '@/lib/data/stat-definitions';
import { StatFieldControl } from './StatFieldControl';

interface PairedStatRowProps {
  row: StatFieldPair;
}

export const PairedStatRow = memo(function PairedStatRow({ row }: PairedStatRowProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-sm font-semibold text-slate-700">{row.label}</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {row.fields.map((field) => (
          <StatFieldControl key={field.id} field={field} />
        ))}
      </div>
    </div>
  );
});
