import { EmptyArchiveNotice } from '../components/EmptyArchiveNotice';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';
import { PHILOSOPHY_ESSAYS, PSYCHOLOGY_PHILOSOPHY } from '../content/psychology';
import { BENGALI_FRAGMENTS, ENGLISH_QUOTATIONS } from '../content/quotations';

export function MindMeaningPage() {
  const camus = ENGLISH_QUOTATIONS[0];
  const diaryFragment = BENGALI_FRAGMENTS[1];

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <SectionHeader
        index="06"
        label="Reflection"
        title={PSYCHOLOGY_PHILOSOPHY.title}
        subtitle={PSYCHOLOGY_PHILOSOPHY.subtitle}
      />

      {/* Essay-driven Opening */}
      <section className="grid gap-12 border-b border-rule py-16 lg:grid-cols-12">
        <div className="border border-rule bg-surface p-7 sm:p-8 lg:col-span-4 lg:self-start">
          <blockquote className="font-display text-3xl italic leading-snug text-fg">
            “{camus.text}”
          </blockquote>
          <p className="mt-3 text-xs text-muted">— {camus.attribution}</p>

          <p className="mt-8 border-t border-rule pt-5 text-xs leading-relaxed text-muted">
            {PSYCHOLOGY_PHILOSOPHY.note}
          </p>
        </div>

        <div className="max-w-[65ch] space-y-6 lg:col-span-8 lg:pl-10">
          {PSYCHOLOGY_PHILOSOPHY.intro.map((paragraph, idx) => (
            <p
              key={paragraph}
              className={
                idx === 0
                  ? 'literary-prose literary-dropcap'
                  : 'literary-prose-soft'
              }
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* Intellectual Orientation */}
      <ScrollReveal>
        <section className="border-b border-rule py-16 md:py-20">
          <p className="mb-8 font-mono text-xs text-muted">
            Personal Orientation
          </p>
          <div className="grid gap-10 md:grid-cols-3">
            {PSYCHOLOGY_PHILOSOPHY.coordinates.map((coord) => (
              <div key={coord.label} className="border-t border-rule pt-6">
                <h2 className="font-display text-3xl font-normal text-fg">
                  {coord.label}
                </h2>
                <p className="mt-3 font-reading text-lg leading-relaxed text-fg-soft">
                  {coord.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Recurring Questions in Psychology & Philosophy */}
      <ScrollReveal>
        <section className="grid gap-14 border-b border-rule py-16 md:grid-cols-2 md:py-20">
          <div>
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

          <div>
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
        </section>
      </ScrollReveal>

      {/* Literary Fragment */}
      <ScrollReveal>
        <section className="border-b border-rule py-16 md:py-20">
          <blockquote className="bengali-quote max-w-[42ch]">
            “{diaryFragment.text}”
          </blockquote>
          <p className="mt-5 font-bengali text-sm text-muted">
            — {diaryFragment.source}
            {diaryFragment.context && (
              <span className="ml-2 font-sans text-xs">
                ({diaryFragment.context})
              </span>
            )}
          </p>
        </section>
      </ScrollReveal>

      {/* Essays & Personal Reflections — Distraction-Free Monograph Reading */}
      <section className="py-16 md:py-20">
        <p className="mb-10 font-mono text-xs text-muted">Essays &amp; Reflections</p>
        {PHILOSOPHY_ESSAYS.length > 0 ? (
          <div className="divide-y divide-rule border-y border-rule">
            {PHILOSOPHY_ESSAYS.map((essay) => (
              <article
                key={essay.slug}
                id={essay.slug}
                className="scroll-mt-24 py-14 md:py-20"
              >
                <div className="grid gap-12 lg:grid-cols-12">
                  <header className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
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
                    <h2 className="mt-4 font-display text-3xl font-normal leading-tight text-fg md:text-4xl">
                      {essay.title}
                    </h2>
                    <div
                      aria-hidden="true"
                      className="mt-6 h-px w-12 bg-accent-rose"
                    />
                  </header>

                  <div className="max-w-[64ch] space-y-5 lg:col-span-8 lg:pl-10">
                    {essay.body.map((paragraph, idx) => (
                      <p
                        key={`${essay.slug}-${idx}`}
                        className="font-reading text-[1.1875rem] leading-[1.82] text-fg-soft"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {essay.signature && (
                      <p className="pt-5 font-bengali text-sm text-muted">
                        {essay.signature}
                      </p>
                    )}
                  </div>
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
      </section>
    </div>
  );
}
