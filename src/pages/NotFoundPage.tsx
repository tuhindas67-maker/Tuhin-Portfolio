import { ArrowLeft } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[1440px] flex-col justify-center px-5 py-20 sm:px-8 lg:px-14">
      <p className="font-mono text-xs tabular-nums text-accent">404</p>
      <h1 className="mt-4 max-w-xl font-display text-4xl font-normal text-fg sm:text-5xl">
        This chapter does not exist.
      </h1>
      <p className="mt-4 max-w-md font-reading text-xl text-fg-soft">
        The address you followed may have moved or has not been written yet.
      </p>
      <div className="mt-8">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex min-h-[44px] items-center gap-2 bg-fg px-6 py-2.5 text-sm text-bg transition-opacity hover:opacity-85"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return home</span>
        </a>
      </div>
    </div>
  );
}
