import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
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
    <div className="mx-auto max-w-6xl px-6 md:px-10">
      <SectionHeader
        index="01"
        label="The Person"
        title="About"
        subtitle={`${IDENTITY.primaryLine} — ${IDENTITY.secondaryLine}`}
      />

      {/* Language Toggle & Biography */}
      <section className="grid gap-10 border-b border-rule py-14 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <p className="font-mono text-xs text-muted">Biography</p>
          <div
            role="group"
            aria-label="Biography language"
            className="mt-4 flex flex-wrap gap-1"
          >
            <button
              type="button"
              onClick={() => setLangView('en')}
              className={`px-3 py-1.5 text-xs transition-colors ${
                langView === 'en'
                  ? 'bg-fg text-bg'
                  : 'text-muted hover:bg-surface-alt hover:text-fg'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLangView('bn')}
              className={`font-bengali-sans px-3 py-1.5 text-xs transition-colors ${
                langView === 'bn'
                  ? 'bg-fg text-bg'
                  : 'text-muted hover:bg-surface-alt hover:text-fg'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => setLangView('both')}
              className={`px-3 py-1.5 text-xs transition-colors ${
                langView === 'both'
                  ? 'bg-fg text-bg'
                  : 'text-muted hover:bg-surface-alt hover:text-fg'
              }`}
            >
              Both
            </button>
          </div>

          <div className="mt-10 space-y-5 border-t border-rule pt-5">
            <div>
              <p className="text-xs text-muted">Personal identity</p>
              <p className="mt-2 font-reading text-base leading-relaxed text-fg-soft">
                Mechanical Engineer · Writer · Teacher · Perfumer · Psychology and Philosophy Enthusiast · Independent Thinker
              </p>
            </div>
            <div>
              <p className="text-xs text-muted">Intellectual coordinates</p>
              <p className="mt-2 font-reading text-base italic leading-relaxed text-fg-soft">
                {IDENTITY.intellectualCoordinates.join(' · ')}
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-muted">
                Personal self-descriptions — not affiliations or credentials.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-12 lg:col-span-9 lg:pl-6">
          {(langView === 'en' || langView === 'both') && (
            <div className="max-w-[65ch] space-y-5">
              {langView === 'both' && (
                <p className="font-mono text-xs text-muted">English</p>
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
              className={`max-w-[62ch] space-y-5 ${
                langView === 'both' ? 'border-t border-rule pt-10' : ''
              }`}
            >
              {langView === 'both' && (
                <p className="font-mono text-xs text-muted">বাংলা</p>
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
      <section className="grid gap-12 border-b border-rule py-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-muted">Academic Foundation</p>
          <h2 className="mt-2 font-display text-3xl font-normal text-fg">
            Education
          </h2>
          <div className="mt-6 divide-y divide-rule border-y border-rule">
            {EDUCATION.map((item) => (
              <div key={item.index} className="py-5">
                <p className="font-display text-2xl text-fg">
                  {item.degree} in {item.field}
                </p>
                <p className="mt-1 font-mono text-xs text-muted">
                  Graduated {item.graduationYear}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-6">
          <p className="font-mono text-xs text-muted">Secondary Record</p>
          <h2 className="mt-2 font-display text-3xl font-normal text-fg">
            Industrial Experience
          </h2>
          <div className="mt-6 divide-y divide-rule border-y border-rule">
            {EMPLOYMENT.map((role) => (
              <div key={role.index} className="py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display text-2xl text-fg">
                    {role.heading} · {role.organization}
                  </p>
                  <span className="font-mono text-xs text-muted">{role.period}</span>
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

      {/* Signatures */}
      <section className="flex flex-col justify-between gap-8 py-14 sm:flex-row sm:items-end">
        <div>
          <p className="font-reading text-2xl italic text-fg">
            “{IDENTITY.epigraph.quote}”
          </p>
          <p className="mt-1.5 text-xs text-muted">— {IDENTITY.epigraph.author}</p>
          <p className="mt-5 text-sm text-fg-soft">{IDENTITY.personalSignature}</p>
        </div>

        <div className="flex flex-wrap gap-6">
          <a
            href="/engineering"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('/engineering');
            }}
            className="inline-flex items-center gap-1.5 text-sm text-fg underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            <span>Engineering</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="/writing"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('/writing');
            }}
            className="inline-flex items-center gap-1.5 text-sm text-fg underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            <span>Writing &amp; Publications</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
