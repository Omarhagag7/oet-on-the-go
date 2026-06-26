import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { HeadphonesIcon } from './icons';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-full max-w-3xl flex-col px-4 pb-16 pt-6 sm:px-6">
      <header className="mb-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
            <HeadphonesIcon className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            OET on the Go
          </span>
        </Link>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
