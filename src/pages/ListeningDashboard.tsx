import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import { useApp } from '../context/AppContext';
import {
  PlayIcon,
  XIcon,
  FlagIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
} from '../components/icons';
import type { Mode } from '../types';

interface ModeOption {
  mode: Mode;
  title: string;
  description: string;
  icon: React.ReactNode;
  to: string;
}

export default function ListeningDashboard() {
  const navigate = useNavigate();
  const { totalWords, practisedCount, state, poolSize } = useApp();

  const modes: ModeOption[] = [
    {
      mode: 'new',
      title: 'New Practice',
      description: 'Pick how many random words you want to practise.',
      icon: <PlayIcon className="h-5 w-5" />,
      to: '/listening/setup',
    },
    {
      mode: 'wrong',
      title: 'Wrong Answers',
      description: 'Revisit the words you previously got wrong.',
      icon: <XIcon className="h-5 w-5" />,
      to: '/listening/practice',
    },
    {
      mode: 'flagged',
      title: 'Flagged Words',
      description: 'Practise the words you saved for later.',
      icon: <FlagIcon className="h-5 w-5" />,
      to: '/listening/practice',
    },
  ];

  function startMode(opt: ModeOption) {
    if (opt.mode === 'new') {
      navigate('/listening/setup');
      return;
    }
    navigate('/listening/practice', { state: { mode: opt.mode } });
  }

  return (
    <Layout>
      <button
        onClick={() => navigate('/')}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800"
      >
        <ArrowLeftIcon className="h-4 w-4" /> Home
      </button>

      <div className="mb-6">
        <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
          Listening
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
          Listening practice
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Train your ear for common OET words and practise spelling them exactly.
        </p>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Words available" value={totalWords} accent="brand" />
        <StatCard label="Words practised" value={practisedCount} />
        <StatCard
          label="Wrong saved"
          value={state.wrongWordIds.length}
          accent="amber"
        />
        <StatCard label="Flagged saved" value={state.flaggedWordIds.length} />
      </div>

      <div className="grid grid-cols-1 gap-4">
        {modes.map((opt) => {
          const count = poolSize(opt.mode);
          const disabled = opt.mode !== 'new' && count === 0;
          return (
            <button
              key={opt.mode}
              disabled={disabled}
              onClick={() => startMode(opt)}
              className={`group flex items-center gap-4 rounded-2xl border p-5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                disabled
                  ? 'cursor-not-allowed border-slate-200 bg-white/50 opacity-60'
                  : 'border-slate-200 bg-white shadow-sm hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-md'
              }`}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
                {opt.icon}
              </span>
              <span className="flex-1">
                <span className="flex items-center gap-2">
                  <span className="text-base font-semibold text-slate-900">
                    {opt.title}
                  </span>
                  {opt.mode !== 'new' && (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">
                      {count}
                    </span>
                  )}
                </span>
                <span className="mt-0.5 block text-sm text-slate-500">
                  {disabled
                    ? 'No words here yet. Words will appear here after you practise.'
                    : opt.description}
                </span>
              </span>
              {!disabled && (
                <ArrowRightIcon className="h-5 w-5 shrink-0 text-slate-300 transition group-hover:text-brand-500" />
              )}
            </button>
          );
        })}
      </div>
    </Layout>
  );
}
