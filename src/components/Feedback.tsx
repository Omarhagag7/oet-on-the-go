import { CheckIcon, XIcon } from './icons';

export type FeedbackKind = 'correct' | 'incorrect' | null;

interface FeedbackProps {
  kind: FeedbackKind;
}

export default function Feedback({ kind }: FeedbackProps) {
  if (!kind) return null;

  if (kind === 'correct') {
    return (
      <div className="animate-pop-in flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
        <CheckIcon className="h-5 w-5" />
        Correct — well done.
      </div>
    );
  }

  return (
    <div className="animate-pop-in flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
      <XIcon className="h-5 w-5" />
      Not quite. Try again, or reveal the correct spelling when you're ready.
    </div>
  );
}
