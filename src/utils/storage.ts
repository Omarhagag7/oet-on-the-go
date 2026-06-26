import { EMPTY_STATE, type PersistedState } from '../types';

const KEY = 'oet-on-the-go';

export function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...EMPTY_STATE };
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    // Merge with defaults so older/partial payloads stay valid.
    return {
      sessions: parsed.sessions ?? [],
      wrongWordIds: parsed.wrongWordIds ?? [],
      flaggedWordIds: parsed.flaggedWordIds ?? [],
      revealedWordIds: parsed.revealedWordIds ?? [],
      attempts: parsed.attempts ?? {},
    };
  } catch {
    return { ...EMPTY_STATE };
  }
}

export function saveState(state: PersistedState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Ignore quota / privacy-mode errors — practice still works in-memory.
  }
}
