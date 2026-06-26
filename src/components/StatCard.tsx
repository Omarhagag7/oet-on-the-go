interface StatCardProps {
  label: string;
  value: number | string;
  accent?: 'brand' | 'amber' | 'slate';
}

const accents: Record<NonNullable<StatCardProps['accent']>, string> = {
  brand: 'text-brand-700',
  amber: 'text-amber-600',
  slate: 'text-slate-900',
};

export default function StatCard({ label, value, accent = 'slate' }: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className={`text-2xl font-bold ${accents[accent]}`}>{value}</div>
      <div className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </div>
    </div>
  );
}
