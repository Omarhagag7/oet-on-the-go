export type Mode = 'new' | 'wrong' | 'flagged';

export interface SessionRecord {
  id: string;
  mode: Mode;
  date: string; // ISO
  total: number;
  correct: number;
  wrong: number;
  flagged: number;
}

export interface PersistedState {
  sessions: SessionRecord[];
  wrongWordIds: string[];
  flaggedWordIds: string[];
  revealedWordIds: string[];
  attempts: Record<string, number>;
}

export const EMPTY_STATE: PersistedState = {
  sessions: [],
  wrongWordIds: [],
  flaggedWordIds: [],
  revealedWordIds: [],
  attempts: {},
};
