import { FlagIcon, FlagFilledIcon } from './icons';

interface FlagButtonProps {
  flagged: boolean;
  onToggle: () => void;
}

export default function FlagButton({ flagged, onToggle }: FlagButtonProps) {
  return (
    <button
      onClick={onToggle}
      title="Save this word to practise later."
      aria-pressed={flagged}
      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
        flagged
          ? 'border-amber-300 bg-amber-50 text-amber-700'
          : 'border-slate-200 bg-white text-slate-500 hover:border-amber-300 hover:text-amber-600'
      }`}
    >
      {flagged ? (
        <FlagFilledIcon className="h-4 w-4" />
      ) : (
        <FlagIcon className="h-4 w-4" />
      )}
      {flagged ? 'Flagged' : 'Flag'}
    </button>
  );
}
