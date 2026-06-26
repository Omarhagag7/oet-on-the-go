import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';
import { ArrowLeftIcon, ArrowRightIcon } from '../components/icons';

const PRESETS = [5, 10, 20, 50];

export default function PracticeSetup() {
  const navigate = useNavigate();
  const { totalWords } = useApp();
  const [selected, setSelected] = useState<number>(10);
  const [custom, setCustom] = useState<string>('');
  const [useCustom, setUseCustom] = useState(false);

  const customNum = Math.max(
    1,
    Math.min(totalWords, parseInt(custom || '0', 10) || 0),
  );
  const count = useCustom ? customNum : selected;
  const valid = count >= 1;

  function start() {
    if (!valid) return;
    navigate('/listening/practice', { state: { mode: 'new', count } });
  }

  return (
    <Layout>
      <button
        onClick={() => navigate('/listening')}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800"
      >
        <ArrowLeftIcon className="h-4 w-4" /> Listening
      </button>

      <h1 className="text-2xl font-bold tracking-tight text-slate-900">
        How many words?
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Practise common OET listening words exactly as you may need to spell them
        in the exam.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {PRESETS.map((n) => {
          const active = !useCustom && selected === n;
          return (
            <button
              key={n}
              onClick={() => {
                setSelected(n);
                setUseCustom(false);
              }}
              className={`rounded-xl border p-4 text-center text-lg font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                active
                  ? 'border-brand-500 bg-brand-50 text-brand-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300'
              }`}
            >
              {n}
              <span className="mt-0.5 block text-xs font-normal text-slate-400">
                words
              </span>
            </button>
          );
        })}
      </div>

      <div
        className={`mt-3 rounded-xl border p-4 transition ${
          useCustom ? 'border-brand-500 bg-brand-50' : 'border-slate-200 bg-white'
        }`}
      >
        <label className="text-sm font-medium text-slate-700">
          Custom number
        </label>
        <input
          type="number"
          min={1}
          max={totalWords}
          value={custom}
          onFocus={() => setUseCustom(true)}
          onChange={(e) => {
            setCustom(e.target.value);
            setUseCustom(true);
          }}
          placeholder={`1 – ${totalWords}`}
          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
        />
      </div>

      <button
        onClick={start}
        disabled={!valid}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Start practice ({count} {count === 1 ? 'word' : 'words'})
        <ArrowRightIcon className="h-5 w-5" />
      </button>
    </Layout>
  );
}
