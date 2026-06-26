import { useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { LockIcon } from './icons';

interface SectionCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  to?: string;
  locked?: boolean;
}

export default function SectionCard({
  title,
  description,
  icon,
  to,
  locked = false,
}: SectionCardProps) {
  const navigate = useNavigate();

  if (locked) {
    return (
      <div className="relative flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/60 p-5 opacity-70">
        <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
          <LockIcon className="h-3.5 w-3.5" />
          Coming soon
        </span>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-slate-500">{title}</h3>
        <p className="text-sm text-slate-400">{description}</p>
      </div>
    );
  }

  return (
    <button
      onClick={() => to && navigate(to)}
      className="group relative flex flex-col gap-3 rounded-2xl border border-brand-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
    >
      <span className="absolute right-4 top-4 inline-flex items-center rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
        Active
      </span>
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white transition group-hover:scale-105">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-500">{description}</p>
    </button>
  );
}
