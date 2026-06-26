import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { type PersistedState, type SessionRecord, type Mode } from '../types';
import { loadState, saveState } from '../utils/storage';
import { VOCABULARY, VOCAB_BY_ID, type VocabWord } from '../data/vocabulary';

interface AppContextValue {
  state: PersistedState;
  totalWords: number;
  practisedCount: number;
  recordCorrect: (wordId: string) => void;
  recordWrong: (wordId: string) => void;
  toggleFlag: (wordId: string) => void;
  isFlagged: (wordId: string) => boolean;
  markRevealed: (wordId: string) => void;
  saveSession: (record: Omit<SessionRecord, 'id' | 'date'>) => void;
  getWordsForMode: (mode: Mode, count?: number) => VocabWord[];
  poolSize: (mode: Mode) => number;
}

const AppContext = createContext<AppContextValue | null>(null);

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const recordCorrect = useCallback((wordId: string) => {
    setState((s) => ({
      ...s,
      attempts: { ...s.attempts, [wordId]: (s.attempts[wordId] ?? 0) + 1 },
    }));
  }, []);

  const recordWrong = useCallback((wordId: string) => {
    setState((s) => ({
      ...s,
      attempts: { ...s.attempts, [wordId]: (s.attempts[wordId] ?? 0) + 1 },
      wrongWordIds: s.wrongWordIds.includes(wordId)
        ? s.wrongWordIds
        : [...s.wrongWordIds, wordId],
    }));
  }, []);

  const toggleFlag = useCallback((wordId: string) => {
    setState((s) => ({
      ...s,
      flaggedWordIds: s.flaggedWordIds.includes(wordId)
        ? s.flaggedWordIds.filter((id) => id !== wordId)
        : [...s.flaggedWordIds, wordId],
    }));
  }, []);

  const markRevealed = useCallback((wordId: string) => {
    setState((s) => ({
      ...s,
      revealedWordIds: s.revealedWordIds.includes(wordId)
        ? s.revealedWordIds
        : [...s.revealedWordIds, wordId],
    }));
  }, []);

  const saveSession = useCallback(
    (record: Omit<SessionRecord, 'id' | 'date'>) => {
      const full: SessionRecord = {
        ...record,
        id: `s-${Date.now()}`,
        date: new Date().toISOString(),
      };
      setState((s) => ({ ...s, sessions: [full, ...s.sessions].slice(0, 100) }));
    },
    [],
  );

  const idsForMode = useCallback(
    (mode: Mode): string[] => {
      if (mode === 'wrong') return state.wrongWordIds;
      if (mode === 'flagged') return state.flaggedWordIds;
      return VOCABULARY.map((w) => w.id);
    },
    [state.wrongWordIds, state.flaggedWordIds],
  );

  const getWordsForMode = useCallback(
    (mode: Mode, count?: number): VocabWord[] => {
      const ids = idsForMode(mode);
      const words = ids
        .map((id) => VOCAB_BY_ID[id])
        .filter((w): w is VocabWord => Boolean(w));
      const shuffled = shuffle(words);
      return count ? shuffled.slice(0, count) : shuffled;
    },
    [idsForMode],
  );

  const poolSize = useCallback(
    (mode: Mode) => idsForMode(mode).filter((id) => VOCAB_BY_ID[id]).length,
    [idsForMode],
  );

  const isFlagged = useCallback(
    (wordId: string) => state.flaggedWordIds.includes(wordId),
    [state.flaggedWordIds],
  );

  const practisedCount = useMemo(
    () => Object.keys(state.attempts).length,
    [state.attempts],
  );

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      totalWords: VOCABULARY.length,
      practisedCount,
      recordCorrect,
      recordWrong,
      toggleFlag,
      isFlagged,
      markRevealed,
      saveSession,
      getWordsForMode,
      poolSize,
    }),
    [
      state,
      practisedCount,
      recordCorrect,
      recordWrong,
      toggleFlag,
      isFlagged,
      markRevealed,
      saveSession,
      getWordsForMode,
      poolSize,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
