# OET on the Go

Quick exam-style practice for busy OET candidates. A mobile-first study tool for
practising **OET Listening** vocabulary as dictation — listen to a word, type
what you hear, and check your spelling exactly as you'd need to in the exam.

Only the **Listening** section is active. Reading, Writing and Speaking are
shown as "Coming soon".

## Features

- 🎧 Browser text-to-speech dictation (prefers an `en-GB` voice)
- 🐢 Repeat normally (`rate 0.9`) or slowly (`rate 0.65`)
- ✍️ Exact-spelling check (case / extra-space tolerant)
- 🚩 Flag words to practise later
- ❌ Wrong answers saved automatically for focused review
- 📊 Session summary with accuracy
- 💾 Everything stored in `localStorage` — no account, no backend

## Training modes

1. **New Practice** — random words from the full bank (5 / 10 / 20 / 50 / custom)
2. **Wrong Answers** — words you previously got wrong
3. **Flagged Words** — words you saved

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router · Web Speech API

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Deploy

Configured for Vercel (`vercel.json` adds the SPA rewrite). Push to GitHub and
import the repo into Vercel, or run `vercel`.
