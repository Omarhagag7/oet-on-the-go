import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ProgressBar from '../components/ProgressBar';
import Feedback, { type FeedbackKind } from '../components/Feedback';
import FlagButton from '../components/FlagButton';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { isAnswerCorrect } from '../utils/normalizeAnswer';
import {
  speak,
  stopSpeaking,
  RATE_NORMAL,
  RATE_SLOW,
  isSpeechSupported,
} from '../utils/speech';
import type { VocabWord } from '../data/vocabulary';
import type { Mode } from '../types';
import {
  VolumeIcon,
  PlayIcon,
  CheckIcon,
  EyeIcon,
  ArrowRightIcon,
  RefreshIcon,
  ArrowLeftIcon,
} from '../components/icons';

interface NavState {
  mode?: Mode;
  count?: number;
}

export default function PracticeSession() {
  const navigate = useNavigate();
  const location = useLocation();
  const navState = (location.state as NavState) ?? {};
  const mode: Mode = navState.mode ?? 'new';

  const {
    getWordsForMode,
    recordCorrect,
    recordWrong,
    toggleFlag,
    isFlagged,
    markRevealed,
    saveSession,
  } = useApp();

  // Build the session word list ONCE on mount.
  const words = useMemo<VocabWord[]>(
    () => getWordsForMode(mode, navState.count),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<FeedbackKind>(null);
  const [revealed, setRevealed] = useState(false);
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false);
  const [stats, setStats] = useState({ correct: 0, wrong: 0 });
  // Track which words were counted as wrong already, so retries don't double-count.
  const wrongCounted = useRef<Set<string>>(new Set());
  const correctCounted = useRef<Set<string>>(new Set());
  const inputRef = useRef<HTMLInputElement>(null);

  const current = words[index];
  const total = words.length;

  // Auto-play the word when a new question appears.
  useEffect(() => {
    if (current) {
      const t = setTimeout(() => speak(current.term, RATE_NORMAL), 250);
      inputRef.current?.focus();
      return () => clearTimeout(t);
    }
  }, [current]);

  useEffect(() => () => stopSpeaking(), []);

  if (total === 0) {
    return (
      <Layout>
        <button
          onClick={() => navigate('/listening')}
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800"
        >
          <ArrowLeftIcon className="h-4 w-4" /> Listening
        </button>
        <EmptyState />
      </Layout>
    );
  }

  function check() {
    if (!current || !input.trim()) return;
    if (isAnswerCorrect(input, current.term)) {
      setFeedback('correct');
      setAnsweredCorrectly(true);
      if (!correctCounted.current.has(current.id) && !wrongCounted.current.has(current.id)) {
        correctCounted.current.add(current.id);
        recordCorrect(current.id);
        setStats((s) => ({ ...s, correct: s.correct + 1 }));
      }
    } else {
      setFeedback('incorrect');
      if (!wrongCounted.current.has(current.id)) {
        wrongCounted.current.add(current.id);
        recordWrong(current.id);
        setStats((s) => ({ ...s, wrong: s.wrong + 1 }));
      }
    }
  }

  function tryAgain() {
    setInput('');
    setFeedback(null);
    inputRef.current?.focus();
    if (current) speak(current.term, RATE_NORMAL);
  }

  function reveal() {
    if (!current) return;
    setRevealed(true);
    markRevealed(current.id);
  }

  function next() {
    stopSpeaking();
    if (index + 1 >= total) {
      finish();
      return;
    }
    setIndex((i) => i + 1);
    setInput('');
    setFeedback(null);
    setRevealed(false);
    setAnsweredCorrectly(false);
  }

  function finish() {
    const flaggedInSession = words.filter((w) => isFlagged(w.id)).length;
    saveSession({
      mode,
      total,
      correct: stats.correct,
      wrong: stats.wrong,
      flagged: flaggedInSession,
    });
    navigate('/listening/summary', {
      state: {
        mode,
        total,
        correct: stats.correct,
        wrong: stats.wrong,
        flagged: flaggedInSession,
      },
    });
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== 'Enter') return;
    if (answeredCorrectly) next();
    else check();
  }

  const modeLabel =
    mode === 'wrong'
      ? 'Wrong answers'
      : mode === 'flagged'
        ? 'Flagged words'
        : 'New practice';

  return (
    <Layout>
      <div className="mb-5 flex items-center justify-between">
        <button
          onClick={() => navigate('/listening')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800"
        >
          <ArrowLeftIcon className="h-4 w-4" /> Exit
        </button>
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
          {modeLabel}
        </span>
      </div>

      <ProgressBar current={index + 1} total={total} />
      <p className="mt-2 text-sm font-medium text-slate-500">
        Word {index + 1} of {total}
      </p>

      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        {!isSpeechSupported() && (
          <p className="mb-4 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
            Your browser does not support speech. Use the reveal button to see the
            word.
          </p>
        )}

        {/* Listen controls */}
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            onClick={() => speak(current.term, RATE_NORMAL)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <VolumeIcon className="h-5 w-5" /> Listen to word
          </button>
          <button
            onClick={() => speak(current.term, RATE_SLOW)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm font-medium text-slate-600 transition hover:border-brand-300 hover:text-brand-700"
          >
            <PlayIcon className="h-4 w-4" /> Repeat slowly
          </button>
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          disabled={answeredCorrectly}
          placeholder="Type what you hear"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          className="mt-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-lg outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200 disabled:bg-slate-50 disabled:text-slate-500"
        />

        {/* Feedback */}
        <div className="mt-4">
          <Feedback kind={feedback} />
        </div>

        {/* Revealed answer */}
        {revealed && (
          <div className="animate-pop-in mt-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Correct spelling
            </span>
            <p className="text-lg font-semibold text-slate-900">{current.term}</p>
          </div>
        )}

        {/* Actions */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {!answeredCorrectly && (
            <button
              onClick={check}
              disabled={!input.trim()}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <CheckIcon className="h-4 w-4" /> Check answer
            </button>
          )}

          {feedback === 'incorrect' && (
            <button
              onClick={tryAgain}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:border-brand-300 hover:text-brand-700"
            >
              <RefreshIcon className="h-4 w-4" /> Try again
            </button>
          )}

          {!revealed && (
            <button
              onClick={reveal}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:border-slate-300"
            >
              <EyeIcon className="h-4 w-4" /> Show correct spelling
            </button>
          )}

          <FlagButton
            flagged={isFlagged(current.id)}
            onToggle={() => toggleFlag(current.id)}
          />

          <button
            onClick={next}
            className="ml-auto inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            {index + 1 >= total ? 'Finish' : 'Next'}
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Layout>
  );
}
