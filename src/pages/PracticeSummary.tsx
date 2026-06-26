import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import { useApp } from '../context/AppContext';
import type { Mode } from '../types';
import {
  TrophyIcon,
  XIcon,
  FlagIcon,
  PlayIcon,
} from '../components/icons';

interface SummaryState {
  mode: Mode;
  total: number;
  correct: number;
  wrong: number;
  flagged: number;
}

export default function PracticeSummary() {
  const navigate = useNavigate();
  const location = useLocation();
  const data = location.state as SummaryState | null;
  const { poolSize } = useApp();

  if (!data) return <Navigate to="/listening" replace />;

  const accuracy =
    data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;

  const wrongPool = poolSize('wrong');
  const flaggedPool = poolSize('flagged');

  return (
    <Layout>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          <TrophyIcon className="h-7 w-7" />
        </div>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
          Session complete
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          You practised {data.total} {data.total === 1 ? 'word' : 'words'}.
        </p>

        <div className="mt-6 flex items-center justify-center">
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-brand-50">
            <span className="text-3xl font-bold text-brand-700">{accuracy}%</span>
            <span className="absolute bottom-4 text-[10px] font-medium uppercase tracking-wide text-brand-500">
              accuracy
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Practised" value={data.total} />
        <StatCard label="Correct" value={data.correct} accent="brand" />
        <StatCard label="Wrong" value={data.wrong} accent="amber" />
        <StatCard label="Flagged" value={data.flagged} />
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <button
          onClick={() =>
            navigate('/listening/practice', { state: { mode: 'wrong' } })
          }
          disabled={wrongPool === 0}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <XIcon className="h-4 w-4" /> Practise wrong answers ({wrongPool})
        </button>
        <button
          onClick={() =>
            navigate('/listening/practice', { state: { mode: 'flagged' } })
          }
          disabled={flaggedPool === 0}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FlagIcon className="h-4 w-4" /> Practise flagged words ({flaggedPool})
        </button>
        <button
          onClick={() => navigate('/listening/setup')}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          <PlayIcon className="h-4 w-4" /> Start new practice
        </button>
      </div>
    </Layout>
  );
}
