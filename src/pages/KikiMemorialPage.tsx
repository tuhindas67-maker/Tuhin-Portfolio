import { ArrowLeft } from 'lucide-react';
import { KIKI_MEMORIAL } from '../content/kiki';

interface KikiMemorialPageProps {
  onNavigate: (path: string) => void;
}

export function KikiMemorialPage({ onNavigate }: KikiMemorialPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:px-10 md:py-24">
      <p className="font-mono text-[11px] tracking-[0.18em] text-muted">
        {KIKI_MEMORIAL.label}
      </p>

      {/* 1. Quiet optional photographic area (no stock or AI image) */}
      <div className="mt-10">
        {KIKI_MEMORIAL.photoUrl ? (
          <figure className="mx-auto max-w-sm border border-rule bg-surface p-2">
            <img
              src={KIKI_MEMORIAL.photoUrl}
              alt={KIKI_MEMORIAL.photoAlt}
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>
        ) : (
          <div
            aria-label="Reserved space for a photograph of Kiki"
            className="mx-auto flex aspect-[4/5] max-w-[16rem] items-center justify-center border border-rule bg-surface px-6 text-center"
          >
            <p className="font-reading text-sm italic text-muted">
              A space reserved for Kiki’s photograph.
            </p>
          </div>
        )}
      </div>

      {/* 2. Title & 3. Date line */}
      <header className="mt-12 border-b border-rule pb-10 text-center">
        <h1 className="font-display text-4xl font-normal leading-tight text-fg sm:text-5xl">
          {KIKI_MEMORIAL.title}
        </h1>
        <p className="mt-4 font-mono text-xs tracking-[0.12em] text-muted">
          {KIKI_MEMORIAL.dates}
        </p>
      </header>

      {/* 4. Complete chronological account */}
      <article className="mx-auto mt-12 max-w-[60ch] space-y-6">
        {KIKI_MEMORIAL.openingParagraphs.map((paragraph, idx) => (
          <p
            key={`kiki-open-${idx}`}
            className="font-reading text-[1.1875rem] leading-[1.82] text-fg-soft"
          >
            {paragraph}
          </p>
        ))}

        <p className="font-reading text-[1.1875rem] leading-[1.82] text-fg-soft">
          {KIKI_MEMORIAL.songLeadIn}
        </p>

        {/* 5. Quiet pause around the Kabir Suman lyric */}
        <blockquote className="my-12 border-y border-rule py-10 text-center font-bengali text-xl leading-[2] text-fg sm:text-2xl">
          “{KIKI_MEMORIAL.songLyric}”
        </blockquote>

        <p className="font-reading text-[1.1875rem] leading-[1.82] text-fg-soft">
          {KIKI_MEMORIAL.songFollowUp}
        </p>

        {KIKI_MEMORIAL.closingParagraphs.map((paragraph, idx) => (
          <p
            key={`kiki-close-${idx}`}
            className="font-reading text-[1.1875rem] leading-[1.82] text-fg-soft"
          >
            {paragraph}
          </p>
        ))}

        {/* 6. Closing quote */}
        <blockquote className="mt-14 pt-10 text-center">
          <div
            aria-hidden="true"
            className="mx-auto mb-10 h-px w-12 bg-accent-rose"
          />
          <p className="font-display text-2xl italic leading-relaxed text-fg sm:text-3xl">
            “{KIKI_MEMORIAL.closingQuote}”
          </p>
        </blockquote>
      </article>

      <div className="mt-20 border-t border-rule pt-8">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('/');
          }}
          className="group inline-flex items-center gap-2 text-xs text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          <span>Return to archive</span>
        </a>
      </div>
    </div>
  );
}
