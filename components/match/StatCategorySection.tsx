import { memo } from 'react';
import { StatCategory } from '@/lib/data/stat-definitions';
import { StatTableCard } from './StatTableCard';

interface StatCategorySectionProps {
  category: StatCategory;
}

export const StatCategorySection = memo(function StatCategorySection({ category }: StatCategorySectionProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className={`h-8 w-1 rounded-full ${category.accent}`}></div>
        <h2 className="text-2xl font-bold text-slate-900">{category.title}</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {category.tables.map((table) => (
          <StatTableCard key={table.id} table={table} />
        ))}
      </div>
    </section>
  );
});
