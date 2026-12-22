import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';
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
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <SectionHeader
        index="01"
        label="The Person"
        title="About"
        subtitle={`${IDENTITY.primaryLine} — ${IDENTITY.secondaryLine}`}
      />

      {/* Language Toggle & Biography Reading Monograph */}
      <section className="grid gap-12 border-b border-rule py-14 lg:grid-cols-12 lg:py-20">
        <aside className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
          <p className="font-mono text-[11px] tracking-[0.14em] text-muted">
            Biography Edition
          </p>
          <div
            role="group"
            aria-label="Biography language"
            className="mt-4 inline-flex border border-rule bg-surface p-1"
          >
            <button
              type="button"
              onClick={() => setLangView('en')}
              className={`min-h-[38px] whitespace-nowrap px-4 py-1.5 text-xs transition-colors ${
                langView === 'en'
                  ? 'bg-fg text-bg'
                  : 'text-muted hover:text-fg'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLangView('bn')}
              className={`font-bengali-sans min-h-[38px] whitespace-nowrap px-4 py-1.5 text-xs transition-colors ${
                langView === 'bn'
                  ? 'bg-fg text-bg'
                  : 'text-muted hover:text-fg'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => setLangView('both')}
              className={`min-h-[38px] whitespace-nowrap px-4 py-1.5 text-xs transition-colors ${
                langView === 'both'
                  ? 'bg-fg text-bg'
                  : 'text-muted hover:text-fg'
              }`}
            >
              Both
            </button>
          </div>

          <dl className="mt-10 divide-y divide-rule border-y border-rule">
            <div className="py-5">
              <dt className="font-mono text-[10.5px] tracking-[0.14em] text-muted">
                Personal identity
              </dt>
              <dd className="mt-2 font-reading text-base leading-relaxed text-fg-soft">
                Mechanical Engineer · Writer · Teacher · Perfumer · Psychology and Philosophy Enthusiast · Independent Thinker
              </dd>
            </div>
            <div className="py-5">
              <dt className="font-mono text-[10.5px] tracking-[0.14em] text-muted">
                Intellectual coordinates
              </dt>
              <dd className="mt-2 font-reading text-base italic leading-relaxed text-fg-soft">
                {IDENTITY.intellectualCoordinates.join(' · ')}
              </dd>
              <p className="mt-2 text-[11px] leading-relaxed text-muted">
                Personal self-descriptions — not affiliations or credentials.
              </p>
            </div>
          </dl>
        </aside>

        <div className="space-y-14 lg:col-span-8 lg:pl-10">
          {(langView === 'en' || langView === 'both') && (
            <div className="max-w-[65ch] space-y-6">
              {langView === 'both' && (
                <p className="flex items-center gap-2 font-mono text-xs text-accent">
                  <span aria-hidden="true" className="inline-block h-px w-4 bg-accent-rose" />
                  <span>English</span>
                </p>
              )}
              {BIOGRAPHY_ENGLISH.map((paragraph, idx) => (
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
          )}

          {(langView === 'bn' || langView === 'both') && (
            <div
              className={`max-w-[62ch] space-y-6 ${
                langView === 'both' ? 'border-t border-rule pt-12' : ''
              }`}
            >
              {langView === 'both' && (
                <p className="flex items-center gap-2 font-mono text-xs text-accent">
                  <span aria-hidden="true" className="inline-block h-px w-4 bg-accent-rose" />
                  <span>বাংলা</span>
                </p>
              )}
              {BIOGRAPHY_BENGALI.map((paragraph) => (
                <p key={paragraph} className="bengali-prose">
                  {paragraph}
                </p>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Education & Secondary Employment Record */}
      <ScrollReveal>
        <section className="grid gap-12 border-b border-rule py-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-muted">Academic Foundation</p>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg">
              Education
            </h2>
            <div className="mt-6 divide-y divide-rule border-y border-rule">
              {EDUCATION.map((item) => (
                <div key={item.index} className="py-6">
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

          <div className="lg:col-span-7 lg:pl-8">
            <p className="font-mono text-xs text-muted">Secondary Record</p>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg">
              Industrial Experience
            </h2>
            <div className="mt-6 divide-y divide-rule border-y border-rule">
              {EMPLOYMENT.map((role) => (
                <div key={role.index} className="py-6">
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
        </section>
      </ScrollReveal>

      {/* Signatures & Next Chapters */}
      <ScrollReveal>
        <section className="flex flex-col justify-between gap-8 py-16 sm:flex-row sm:items-end">
          <div>
            <p className="font-reading text-2xl italic text-fg">
              “{IDENTITY.epigraph.quote}”
            </p>
            <p className="mt-1.5 text-xs text-muted">— {IDENTITY.epigraph.author}</p>
            <p className="mt-5 text-sm text-fg-soft">{IDENTITY.personalSignature}</p>
          </div>

          <div className="flex flex-wrap gap-7">
            <a
              href="/engineering"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('/engineering');
              }}
              className="group inline-flex min-h-[40px] items-center gap-1.5 text-sm text-fg underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              <span>Engineering</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="/writing"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('/writing');
              }}
              className="group inline-flex min-h-[40px] items-center gap-1.5 text-sm text-fg underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              <span>Writing &amp; Publications</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
