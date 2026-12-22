import { ArrowLeft } from 'lucide-react';
import { KIKI_MEMORIAL } from '../content/kiki';

interface KikiMemorialPageProps {
  onNavigate: (path: string) => void;
}

export function KikiMemorialPage({ onNavigate }: KikiMemorialPageProps) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8 md:py-24">
      <p className="text-center font-mono text-[11px] tracking-[0.18em] text-muted">
        {KIKI_MEMORIAL.label}
      </p>

      {/* 1. Quiet optional photographic area (strictly reserved for Kiki's real photo) */}
      <div className="mt-12 hero-reveal">
        {KIKI_MEMORIAL.photoUrl ? (
          <figure className="mx-auto max-w-sm border border-rule bg-surface p-3">
            <img
              src={KIKI_MEMORIAL.photoUrl}
              alt={KIKI_MEMORIAL.photoAlt}
              referrerPolicy="no-referrer"
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>
        ) : (
          <div
            aria-label="Reserved space for a photograph of Kiki"
            className="mx-auto max-w-[17.5rem] border border-rule bg-surface p-3"
          >
            <div className="flex aspect-[4/5] items-center justify-center border border-accent-rose/50 px-6 text-center">
              <p className="font-reading text-sm italic text-muted">
                A space reserved for Kiki’s photograph.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 2. Title & 3. Date line */}
      <header className="mt-14 border-b border-rule pb-12 text-center hero-reveal-delay">
        <h1 className="font-display text-4xl font-normal leading-tight text-fg sm:text-5xl">
          {KIKI_MEMORIAL.title}
        </h1>
        <p className="mt-4 font-mono text-xs tracking-[0.14em] text-muted">
          {KIKI_MEMORIAL.dates}
        </p>
      </header>

      {/* 4. Complete chronological account */}
      <article className="mx-auto mt-14 max-w-[58ch] space-y-6 hero-reveal-late">
        {KIKI_MEMORIAL.openingParagraphs.map((paragraph, idx) => (
          <p
            key={`kiki-open-${idx}`}
            className="font-reading text-[1.1875rem] leading-[1.85] text-fg-soft"
          >
            {paragraph}
          </p>
        ))}

        <p className="font-reading text-[1.1875rem] leading-[1.85] text-fg-soft">
          {KIKI_MEMORIAL.songLeadIn}
        </p>

        {/* 5. Quiet pause around the Kabir Suman lyric */}
        <blockquote className="my-14 border-y border-rule py-12 text-center font-bengali text-xl leading-[2] text-fg sm:text-2xl">
          “{KIKI_MEMORIAL.songLyric}”
        </blockquote>

        <p className="font-reading text-[1.1875rem] leading-[1.85] text-fg-soft">
          {KIKI_MEMORIAL.songFollowUp}
        </p>

        {KIKI_MEMORIAL.closingParagraphs.map((paragraph, idx) => (
          <p
            key={`kiki-close-${idx}`}
            className="font-reading text-[1.1875rem] leading-[1.85] text-fg-soft"
          >
            {paragraph}
          </p>
        ))}

        {/* 6. Closing quote */}
        <blockquote className="mt-16 pt-12 text-center">
          <div
            aria-hidden="true"
            className="mx-auto mb-10 h-px w-12 bg-accent-rose"
          />
          <p className="font-display text-2xl italic leading-relaxed text-fg sm:text-3xl">
            “{KIKI_MEMORIAL.closingQuote}”
          </p>
        </blockquote>
      </article>

      <div className="mt-24 flex justify-center border-t border-rule pt-8">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('/');
          }}
          className="group inline-flex min-h-[40px] items-center gap-2 text-xs text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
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
