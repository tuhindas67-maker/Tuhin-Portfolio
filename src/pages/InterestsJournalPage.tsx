import { EmptyArchiveNotice } from '../components/EmptyArchiveNotice';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';
import { INTERESTS } from '../content/interests';
import { EMPTY_JOURNAL_MESSAGE, JOURNAL_ENTRIES } from '../content/journal';

export function InterestsJournalPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <SectionHeader
        index="07"
        label="Observation"
        title="Interests & Journal"
        subtitle="Things that hold my attention alongside a quiet space reserved for future notes."
      />

      {/* Curated Editorial Index */}
      <section className="border-b border-rule py-16">
        <p className="mb-8 font-mono text-xs text-muted">
          Things That Hold My Attention
        </p>

        <div className="divide-y divide-rule border-y border-rule">
          {INTERESTS.map((topic) => (
            <article
              key={topic.index}
              className="grid gap-4 py-9 md:grid-cols-12 md:items-baseline"
            >
              <span className="font-mono text-xs tabular-nums text-accent md:col-span-1">
                {topic.index}
              </span>
              <h2 className="font-display text-3xl font-normal text-fg md:col-span-4">
                {topic.title}
              </h2>
              <p className="max-w-2xl font-reading text-xl leading-relaxed text-fg-soft md:col-span-7">
                {topic.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Journal */}
      <ScrollReveal>
        <section className="py-16 md:py-20">
          <div className="mb-10">
            <p className="font-mono text-xs text-accent">Journal</p>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
              Short notes &amp; observations
            </h2>
          </div>

          {JOURNAL_ENTRIES.length > 0 ? (
            <div className="divide-y divide-rule border-y border-rule">
              {JOURNAL_ENTRIES.map((entry) => (
                <article
                  key={entry.id}
                  id={entry.id}
                  className="grid scroll-mt-24 gap-8 py-12 md:grid-cols-12 md:py-16"
                >
                  <div className="md:sticky md:top-24 md:col-span-4 md:self-start">
                    <p className="font-mono text-xs text-muted">{entry.date}</p>
                    {entry.category && (
                      <p className="mt-2 text-xs text-accent">{entry.category}</p>
                    )}
                    <div aria-hidden="true" className="mt-5 h-px w-10 bg-accent-rose" />
                  </div>
                  <div className="max-w-[62ch] border border-rule bg-surface p-7 sm:p-10 md:col-span-8">
                    <h3 className="font-display text-3xl font-normal text-fg">
                      {entry.title}
                    </h3>
                    <div className="mt-6 space-y-4">
                      {entry.paragraphs ? (
                        entry.paragraphs.map((paragraph, idx) => (
                          <p
                            key={`${entry.id}-${idx}`}
                            className="font-reading text-[1.1875rem] leading-[1.8] text-fg-soft"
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
          ) : (
            <EmptyArchiveNotice
              message={EMPTY_JOURNAL_MESSAGE}
              guidance="Add future journal entries under JOURNAL_ENTRIES in src/content/journal.ts."
            />
          )}
        </section>
      </ScrollReveal>
    </div>
  );
}
