import { memo } from 'react';
import { StatTable } from '@/lib/data/stat-definitions';
import { StatFieldControl } from './StatFieldControl';
import { PairedStatRow } from './PairedStatRow';

interface StatTableCardProps {
  table: StatTable;
}

export const StatTableCard = memo(function StatTableCard({ table }: StatTableCardProps) {
  return (
    <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <header>
        <h3 className="text-lg font-semibold text-slate-900">{table.title}</h3>
      </header>
      {table.pairedRows && (
        <div className="space-y-3">
          {table.pairedRows.map((row) => (
            <PairedStatRow key={row.label} row={row} />
          ))}
        </div>
      )}
      {table.fields && (
        <div className="grid gap-3">
          {table.fields.map((field) => (
            <StatFieldControl key={field.id} field={field} />
          ))}
        </div>
      )}
    </section>
  );
});
