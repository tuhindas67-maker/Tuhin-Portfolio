import { ChapterPager } from '../components/ChapterPager';
import { EmptyArchiveNotice } from '../components/EmptyArchiveNotice';
import { ScrollReveal } from '../components/ScrollReveal';
import { PHILOSOPHY_ESSAYS, PSYCHOLOGY_PHILOSOPHY } from '../content/psychology';
import { BENGALI_FRAGMENTS, ENGLISH_QUOTATIONS } from '../content/quotations';

interface MindMeaningPageProps {
  onNavigate?: (path: string) => void;
}

export function MindMeaningPage({ onNavigate }: MindMeaningPageProps) {
  const camus = ENGLISH_QUOTATIONS[0];
  const diaryFragment = BENGALI_FRAGMENTS[1];

  return (
    <div>
      {/* Monumental Epigraph Broadsheet Opening */}
      <section className="border-b border-rule bg-surface">
        <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-18 lg:px-14">
          <div className="exhibit-rise flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-muted">
            <span className="flex items-center gap-3">
              <span className="text-accent">06</span>
              <span aria-hidden="true" className="inline-block h-px w-6 bg-accent-rose" />
              <span>The Inner Index · Reflection</span>
            </span>
            <span>{PSYCHOLOGY_PHILOSOPHY.note}</span>
          </div>

          <h1 className="exhibit-rise-2 mt-6 max-w-4xl font-display text-4xl font-normal leading-[1.06] tracking-tight text-fg sm:text-5xl lg:text-[4.25rem]">
            {PSYCHOLOGY_PHILOSOPHY.title}
          </h1>

          <p className="exhibit-rise-3 mt-5 max-w-2xl font-reading text-xl leading-relaxed text-fg-soft md:text-[1.375rem]">
            {PSYCHOLOGY_PHILOSOPHY.subtitle}
          </p>

          <figure className="mt-14 border-t border-rule pt-10">
            <blockquote className="font-display text-3xl italic leading-snug text-fg sm:text-4xl lg:text-5xl">
              “{camus.text}”
            </blockquote>
            <figcaption className="mt-4 font-mono text-xs tracking-[0.12em] text-muted">
              — {camus.attribution}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Quiet Opening Prose */}
      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 md:py-24">
        <div className="space-y-6">
          {PSYCHOLOGY_PHILOSOPHY.intro.map((paragraph, idx) => (
            <p
              key={paragraph}
              className={
                idx === 0 ? 'literary-prose literary-dropcap' : 'literary-prose-soft'
              }
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* 3-Column Unboxed Typographic Triad */}
      <ScrollReveal>
        <section className="border-y border-rule bg-surface-alt py-16 md:py-20">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <p className="mb-10 font-mono text-xs tracking-[0.14em] text-muted">
              Personal Orientation
            </p>
            <div className="grid divide-y divide-rule md:grid-cols-3 md:divide-x md:divide-y-0">
              {PSYCHOLOGY_PHILOSOPHY.coordinates.map((coord, idx) => (
                <div
                  key={coord.label}
                  className={`py-8 md:py-2 ${
                    idx === 0 ? 'md:pr-10' : idx === 1 ? 'md:px-10' : 'md:pl-10'
                  }`}
                >
                  <span className="font-mono text-[10.5px] tabular-nums text-accent">
                    0{idx + 1}
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-normal text-fg">
                    {coord.label}
                  </h2>
                  <p className="mt-3 font-reading text-lg leading-relaxed text-fg-soft">
                    {coord.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Opposing-Column Psychology & Philosophy Ledger */}
      <ScrollReveal>
        <section className="border-b border-rule bg-bg py-16 md:py-24">
          <div className="mx-auto grid max-w-[1440px] divide-y divide-rule px-5 sm:px-8 md:grid-cols-2 md:divide-x md:divide-y-0 lg:px-14">
            <div className="pb-12 md:pb-0 md:pr-12">
              <p className="font-mono text-xs text-accent">Psychology</p>
              <h2 className="mt-2 font-display text-3xl text-fg">
                Mind &amp; Experience
              </h2>
              <ul className="mt-6 space-y-2.5 border-t border-rule pt-6 text-sm text-fg-soft">
                {PSYCHOLOGY_PHILOSOPHY.themes.psychology.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="font-mono text-xs text-muted">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-12 md:pl-12 md:pt-0">
              <p className="font-mono text-xs text-accent">Philosophy</p>
              <h2 className="mt-2 font-display text-3xl text-fg">
                Meaning &amp; Inquiry
              </h2>
              <ul className="mt-6 space-y-2.5 border-t border-rule pt-6 text-sm text-fg-soft">
                {PSYCHOLOGY_PHILOSOPHY.themes.philosophy.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="font-mono text-xs text-muted">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Isolated Centered Bengali Diary Fragment */}
      <ScrollReveal>
        <section className="border-b border-rule bg-surface py-20 md:py-28">
          <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
            <blockquote className="bengali-quote">“{diaryFragment.text}”</blockquote>
            <p className="mt-6 font-bengali text-sm text-muted">
              — {diaryFragment.source}
              {diaryFragment.context && (
                <span className="ml-2 font-sans text-xs">
                  ({diaryFragment.context})
                </span>
              )}
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* Distraction-Free Centered Essay Reading Room */}
      <section className="bg-bg py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <p className="mb-12 text-center font-mono text-xs tracking-[0.16em] text-muted">
            Essays &amp; Reflections
          </p>

          {PHILOSOPHY_ESSAYS.length > 0 ? (
            <div className="space-y-20">
              {PHILOSOPHY_ESSAYS.map((essay) => (
                <article
                  key={essay.slug}
                  id={essay.slug}
                  className="mx-auto max-w-[65ch] scroll-mt-24"
                >
                  <header className="border-b border-rule pb-10 text-center">
                    <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-muted">
                      <span>{essay.date}</span>
                      {essay.language && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{essay.language}</span>
                        </>
                      )}
                      {essay.subtitle && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{essay.subtitle}</span>
                        </>
                      )}
                    </div>
                    <h2 className="mt-5 font-display text-3xl font-normal leading-tight text-fg sm:text-4xl md:text-5xl">
                      {essay.title}
                    </h2>
                    <div
                      aria-hidden="true"
                      className="mx-auto mt-7 h-px w-12 bg-accent-rose"
                    />
                  </header>

                  <div className="mt-12 space-y-6">
                    {essay.body.map((paragraph, idx) => (
                      <p
                        key={`${essay.slug}-${idx}`}
                        className="font-reading text-[1.1875rem] leading-[1.82] text-fg-soft"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {essay.signature && (
                      <p className="pt-6 text-right font-bengali text-sm text-muted">
                        {essay.signature}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyArchiveNotice
              message="Notes will appear here as they are written."
              guidance="Add reflections under PHILOSOPHY_ESSAYS in src/content/psychology.ts."
            />
          )}
        </div>
      </section>

      <ChapterPager currentId="mind-meaning-absurd" onNavigate={onNavigate} />
    </div>
  );
}
