# OET on the Go — Design Spec

**Date:** 2026-06-26
**Status:** Approved (sections 1–5)

## 1. Purpose

A mobile-first, exam-focused mini training website that helps OET candidates
practise spelling common Listening-section vocabulary as dictation. Only the
**Listening** section is functional; Reading / Writing / Speaking appear as
locked "Coming soon" cards.

## 2. Tech Stack

| Concern | Choice |
|---------|--------|
| Framework | React 19 + TypeScript + Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router v6 |
| State | React Context + `useLocalStorage` hook (Option A — no extra state lib) |
| Speech | Web Speech API (`speechSynthesis`), prefer `en-GB` |
| Persistence | `localStorage` only, key `oet-on-the-go` |
| Deploy | GitHub → Vercel |

## 3. Routes

| Route | Page | Purpose |
|-------|------|---------|
| `/` | HomePage | 4 section cards (Listening active; others locked) |
| `/listening` | ListeningDashboard | Intro + 3 mode cards + 4 stat cards |
| `/listening/setup` | PracticeSetup | Choose word count (5/10/20/50/custom) |
| `/listening/practice` | PracticeSession | Dictation training screen |
| `/listening/summary` | PracticeSummary | End-of-session results |

Mode (`new | wrong | flagged`) is passed via router state.

## 4. Data Layer

### Vocabulary (`src/data/vocabulary.ts`)
Cleaned, deduplicated, hand-categorized array baked at build time from
`oet_extracted_vocabulary.txt`.

Cleaning rules:
- Strip `PAGE N` headers and bullet markers
- Trim + collapse double spaces; strip stray OCR punctuation
- Drop glosses/annotations (`= grand mal`, `(bit fat)`), keep clean term
- De-duplicate case-insensitively
- Keep multi-word medical phrases intact
- Prefer British/OET spelling (anaemia, gynaecologist, orthopaedic, haemorrhage, foetus, coeliac)

Entry shape:
```ts
type Category = 'medical' | 'medication' | 'symptom' | 'procedure'
              | 'occupation' | 'lifestyle' | 'anatomy' | 'general';
type Difficulty = 'easy' | 'medium' | 'hard';
interface VocabWord { id: string; term: string; category: Category; difficulty: Difficulty; }
```

### Persisted state (`localStorage` key `oet-on-the-go`)
```ts
interface PersistedState {
  sessions: SessionRecord[];
  wrongWordIds: string[];
  flaggedWordIds: string[];
  revealedWordIds: string[];
  attempts: Record<string, number>;
}
interface SessionRecord {
  id: string; mode: Mode; date: string;
  total: number; correct: number; wrong: number; flagged: number;
}
```

## 5. Core Behaviour

### Validation (`normalizeAnswer.ts`)
`normalize(s) = s.trim().toLowerCase().replace(/\s+/g, ' ')`. Compare normalized
input to normalized term; otherwise exact. Wrong answers do NOT reveal the term.

### Wrong / Flag / Reveal
- Wrong answer → auto-add id to `wrongWordIds`, increment `attempts[id]`,
  show "Not quite. Try again, or reveal the correct spelling when you're ready."
- Flag → toggle id in `flaggedWordIds`.
- Reveal only on explicit "Show correct spelling" → add id to `revealedWordIds`.
- Correct → show "Correct — well done.", remove from `wrongWordIds` is NOT done
  (history of wrong is kept; wrong list is a practice pool).

### Speech (`speech.ts`)
`speak(term, rate)` using `speechSynthesis`. Prefer `en-GB` voice, fallback to
any English. Normal `rate = 0.9`, slow `rate = 0.65`. Speaks word/phrase only.

### Modes
- **New Practice**: N random words from full bank.
- **Wrong Answers**: words whose ids are in `wrongWordIds`.
- **Flagged Words**: words whose ids are in `flaggedWordIds`.
- Empty pool → EmptyState: "No words here yet. Words will appear here after you practise."

## 6. Components

Pages: HomePage, ListeningDashboard, PracticeSetup, PracticeSession, PracticeSummary.
Shared: SectionCard, ModeCard, StatCard, ProgressBar, FlagButton, EmptyState, Feedback.
Context: AppProvider (`recordAnswer`, `toggleFlag`, `markRevealed`, `saveSession`, `getWordsForMode`).

## 7. Visual Direction

Light background, soft blue/teal accent, rounded cards, large clear buttons,
generous spacing, mobile-first, polished on desktop. No clutter.

## 8. Out of Scope (for now)

Backend, auth, PDF/URL import, Reading/Writing/Speaking functionality.
Structure must allow adding those sections later without redesign.
