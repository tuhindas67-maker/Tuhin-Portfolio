import { ChapterPager } from '../components/ChapterPager';
import { ScrollReveal } from '../components/ScrollReveal';
import { INTERESTS } from '../content/interests';
import { JOURNAL_ENTRIES } from '../content/journal';

interface InterestsJournalPageProps {
  onNavigate?: (path: string) => void;
}

export function InterestsJournalPage({ onNavigate }: InterestsJournalPageProps) {
  return (
    <div>
      {/* Field Notes Masthead */}
      <section className="border-b border-rule bg-bg">
        <div className="mx-auto max-w-[1440px] px-5 pb-14 pt-12 sm:px-8 md:pb-20 md:pt-18 lg:px-14">
          <div className="exhibit-rise flex items-center gap-3 font-mono text-xs text-muted">
            <span className="text-accent">07</span>
            <span aria-hidden="true" className="inline-block h-px w-6 bg-accent-rose" />
            <span>The Field Notes · Observation</span>
          </div>

          <h1 className="exhibit-rise-2 mt-6 font-display text-4xl font-normal leading-[1.06] tracking-tight text-fg sm:text-5xl lg:text-[4.25rem]">
            Interests &amp; Journal
          </h1>

          <p className="exhibit-rise-3 mt-6 max-w-2xl font-reading text-xl leading-relaxed text-fg-soft md:text-[1.375rem]">
            Things that hold my attention alongside selected journal notes.
          </p>
        </div>
      </section>

      {/* 2×3 Hairline Contact Matrix */}
      <section className="border-b border-rule bg-surface">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14">
          <p className="mb-8 font-mono text-xs tracking-[0.14em] text-muted">
            Things That Hold My Attention
          </p>

          <div className="grid border-y border-rule sm:grid-cols-2 lg:grid-cols-3">
            {INTERESTS.map((topic, idx) => {
              const crossRef =
                topic.title === 'Literature'
                  ? { label: 'Literature & Personal Influences', href: '/mind-meaning-absurd#collection-literature' }
                  : topic.title === 'Psychology'
                    ? { label: 'Psychology & Cognitive Science', href: '/mind-meaning-absurd#collection-psychology' }
                    : topic.title === 'Philosophy'
                      ? { label: 'Philosophy & Epistemology', href: '/mind-meaning-absurd#collection-philosophy' }
                      : null;

              return (
                <article
                  key={topic.index}
                  className={`flex flex-col justify-between p-7 transition-colors hover:bg-bg/70 sm:p-9 ${
                    idx % 2 === 0 ? 'sm:border-r sm:border-rule' : ''
                  } ${idx % 3 !== 2 ? 'lg:border-r lg:border-rule' : 'lg:border-r-0'} border-b border-rule`}
                >
                  <span className="font-mono text-xs tabular-nums text-accent">
                    {topic.index}
                  </span>
                  <div className="mt-8">
                    <h2 className="font-display text-3xl font-normal text-fg">
                      {topic.title}
                    </h2>
                    <p className="mt-3 font-reading text-lg leading-relaxed text-fg-soft">
                      {topic.description}
                    </p>
                    {crossRef && (
                      <a
                        href={crossRef.href}
                        onClick={(event) => {
                          if (!onNavigate) return;
                          event.preventDefault();
                          onNavigate(crossRef.href);
                        }}
                        className="mt-4 inline-flex min-h-[32px] items-center font-mono text-[10.5px] text-accent underline decoration-rule underline-offset-4 transition-colors hover:decoration-accent"
                      >
                        Archive: {crossRef.label} →
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journal — Pinned Loose-Leaf Folio on Tonal Desk */}
      {JOURNAL_ENTRIES.length > 0 && (
        <ScrollReveal>
          <section className="bg-surface-alt py-16 md:py-24">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
              <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-accent">Journal</p>
                  <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                    Short notes &amp; observations
                  </h2>
                </div>
                <p className="font-mono text-[11px] text-muted">
                  Chronological loose-leaf archive
                </p>
              </div>

              <div className="space-y-12">
                {JOURNAL_ENTRIES.map((entry) => (
                  <article
                    key={entry.id}
                    id={entry.id}
                    className="grid scroll-mt-24 gap-8 lg:grid-cols-12 lg:items-start"
                  >
                    <div className="lg:sticky lg:top-24 lg:col-span-3">
                      <p className="font-mono text-xs text-muted">{entry.date}</p>
                      {entry.category && (
                        <p className="mt-2 text-xs text-accent">{entry.category}</p>
                      )}
                      <div aria-hidden="true" className="mt-5 h-px w-10 bg-accent-rose" />
                    </div>

                    <div className="border border-rule bg-surface p-7 sm:p-12 lg:col-span-9">
                      <h3 className="font-display text-3xl font-normal text-fg sm:text-4xl">
                        {entry.title}
                      </h3>
                      <div className="mt-8 max-w-[62ch] space-y-5">
                        {entry.paragraphs ? (
                          entry.paragraphs.map((paragraph, idx) => (
                            <p
                              key={`${entry.id}-${idx}`}
                              className="font-reading text-[1.1875rem] leading-[1.82] text-fg-soft"
                            >
                              {paragraph}
                            </p>
                          ))
                        ) : (
                          <p className="font-reading text-lg leading-relaxed text-fg-soft">
                            {entry.body}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>
      )}

      <ChapterPager currentId="interests-journal" onNavigate={onNavigate} />
    </div>
  );
}
