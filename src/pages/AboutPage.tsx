import { useState } from 'react';
import { ChapterPager } from '../components/ChapterPager';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  BIOGRAPHY_BENGALI,
  BIOGRAPHY_ENGLISH,
  EDUCATION,
  EMPLOYMENT,
} from '../content/biography';
import { IDENTITY } from '../content/identity';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [langView, setLangView] = useState<'en' | 'bn' | 'both'>('en');

  return (
    <div>
      {/* Inverted Split Monograph Masthead */}
      <section className="grid border-b border-rule lg:grid-cols-12">
        <div className="polarity-inverted flex flex-col justify-between bg-fg px-5 py-14 text-bg sm:px-8 md:py-20 lg:col-span-7 lg:pl-14 lg:pr-12">
          <div className="exhibit-rise flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-bg/70">
            <span>01</span>
            <span aria-hidden="true" className="inline-block h-px w-6 bg-bg/40" />
            <span>The Person</span>
          </div>

          <div className="exhibit-rise-2 my-10">
            <h1 className="font-display text-4xl font-normal leading-[1.06] tracking-tight sm:text-5xl lg:text-[4.25rem]">
              About
            </h1>
            <p className="mt-6 max-w-xl font-reading text-xl leading-relaxed text-bg/82 sm:text-2xl">
              {IDENTITY.primaryLine} — {IDENTITY.secondaryLine}
            </p>
          </div>

          <p className="exhibit-rise-3 font-mono text-[11px] tracking-[0.14em] text-bg/65">
            {IDENTITY.name} · {IDENTITY.personalSignature}
          </p>
        </div>

        <div className="flex flex-col justify-between bg-surface-alt px-5 py-12 sm:px-8 lg:col-span-5 lg:border-l lg:border-rule lg:px-12 lg:py-20">
          <dl className="divide-y divide-rule border-y border-rule">
            <div className="py-5">
              <dt className="font-mono text-[10.5px] tracking-[0.14em] text-muted">
                Personal identity
              </dt>
              <dd className="mt-2 font-reading text-lg leading-relaxed text-fg">
                Mechanical Engineer · Writer · Teacher · Perfumer · Psychology and Philosophy Enthusiast · Independent Thinker
              </dd>
            </div>
            <div className="py-5">
              <dt className="font-mono text-[10.5px] tracking-[0.14em] text-muted">
                Intellectual coordinates
              </dt>
              <dd className="mt-2 font-reading text-lg italic leading-relaxed text-fg">
                {IDENTITY.intellectualCoordinates.join(' · ')}
              </dd>
              <p className="mt-2 text-[11px] leading-relaxed text-muted">
                Personal self-descriptions — not affiliations or credentials.
              </p>
            </div>
            <div className="py-5">
              <dt className="font-mono text-[10.5px] tracking-[0.14em] text-muted">
                Epigraph
              </dt>
              <dd className="mt-2 font-reading text-lg italic text-fg-soft">
                “{IDENTITY.epigraph.quote}” — {IDENTITY.epigraph.author}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Sticky Language Control Ribbon */}
      <div className="sticky top-[60px] z-30 border-b border-rule bg-bg/95 backdrop-blur-sm lg:top-16">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-14">
          <span className="font-mono text-[10.5px] tracking-[0.16em] text-muted">
            Biography Edition
          </span>

          <div
            role="group"
            aria-label="Biography language"
            className="inline-flex border border-rule bg-surface p-0.5"
          >
            <button
              type="button"
              onClick={() => setLangView('en')}
              className={`min-h-[38px] whitespace-nowrap px-4 text-xs transition-colors ${
                langView === 'en' ? 'bg-fg text-bg' : 'text-muted hover:text-fg'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLangView('bn')}
              className={`font-bengali-sans min-h-[38px] whitespace-nowrap px-4 text-xs transition-colors ${
                langView === 'bn' ? 'bg-fg text-bg' : 'text-muted hover:text-fg'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => setLangView('both')}
              className={`min-h-[38px] whitespace-nowrap px-4 text-xs transition-colors ${
                langView === 'both' ? 'bg-fg text-bg' : 'text-muted hover:text-fg'
              }`}
            >
              Both
            </button>
          </div>
        </div>
      </div>

      {/* Serene Centered / Dual-Column Monograph Reading Room */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-24 lg:px-14">
        {langView === 'both' ? (
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
            <div className="max-w-[62ch] space-y-6">
              <p className="flex items-center gap-2 font-mono text-xs text-accent">
                <span aria-hidden="true" className="inline-block h-px w-5 bg-accent-rose" />
                <span>English</span>
              </p>
              {BIOGRAPHY_ENGLISH.map((paragraph, idx) => (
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

            <div className="max-w-[62ch] space-y-6 border-t border-rule pt-12 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
              <p className="flex items-center gap-2 font-mono text-xs text-accent">
                <span aria-hidden="true" className="inline-block h-px w-5 bg-accent-rose" />
                <span>বাংলা</span>
              </p>
              {BIOGRAPHY_BENGALI.map((paragraph) => (
                <p key={paragraph} className="bengali-prose">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-[65ch] space-y-7">
            {langView === 'en'
              ? BIOGRAPHY_ENGLISH.map((paragraph, idx) => (
                  <p
                    key={paragraph}
                    className={
                      idx === 0 ? 'literary-prose literary-dropcap' : 'literary-prose-soft'
                    }
                  >
                    {paragraph}
                  </p>
                ))
              : BIOGRAPHY_BENGALI.map((paragraph) => (
                  <p key={paragraph} className="bengali-prose">
                    {paragraph}
                  </p>
                ))}
          </div>
        )}
      </section>

      {/* Horizontal Archival Record Strip: Education & PPS */}
      <ScrollReveal>
        <section className="border-t border-rule bg-surface py-16 md:py-20">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="grid divide-y divide-rule border-y border-rule lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              <div className="py-8 lg:col-span-5 lg:pr-10">
                <p className="font-mono text-[10.5px] tracking-[0.16em] text-accent">
                  Academic Foundation
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal text-fg">
                  Education
                </h2>
                <div className="mt-6 space-y-5">
                  {EDUCATION.map((item) => (
                    <div key={item.index}>
                      <p className="font-display text-2xl text-fg">
                        {item.degree} in {item.field}
                      </p>
                      <p className="mt-1.5 font-mono text-xs tabular-nums text-muted">
                        Graduated {item.graduationYear}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="py-8 lg:col-span-7 lg:pl-12">
                <p className="font-mono text-[10.5px] tracking-[0.16em] text-muted">
                  Secondary Record
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal text-fg">
                  Industrial Experience
                </h2>
                <div className="mt-6 space-y-6">
                  {EMPLOYMENT.map((role) => (
                    <div key={role.index}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-display text-2xl text-fg">
                          {role.heading} · {role.organization}
                        </p>
                        <span className="font-mono text-xs tabular-nums text-muted">
                          {role.period}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-fg-soft">
                        {role.scope.join(' · ')}
                      </p>
                      <p className="mt-3 text-xs text-muted">{role.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ChapterPager currentId="about" onNavigate={onNavigate} />
    </div>
  );
}
