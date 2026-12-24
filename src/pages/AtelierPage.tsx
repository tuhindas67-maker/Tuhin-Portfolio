import { useState } from 'react';
import { ChapterPager } from '../components/ChapterPager';
import { OlfactoryDiagram } from '../components/FlowMotif';
import { ScrollReveal } from '../components/ScrollReveal';
import { ATELIER } from '../content/atelier';

interface AtelierPageProps {
  onNavigate?: (path: string) => void;
}

export function AtelierPage({ onNavigate }: AtelierPageProps) {
  const { hush, origin } = ATELIER;
  const [activeTier, setActiveTier] = useState<number>(1);

  return (
    <div>
      {/* Full-Bleed Blush Sensory Room Opening */}
      <section className="border-b border-rule bg-accent-soft">
        <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-14 text-center sm:px-8 md:pb-24 md:pt-20 lg:px-14">
          <p className="exhibit-rise font-mono text-xs tracking-[0.18em] text-accent">
            04 · The Scent Archive · Founder: {ATELIER.founder}
          </p>
          {ATELIER.logoUrl && (
            <div className="exhibit-rise-2 mx-auto mt-8 w-full max-w-[15rem] border border-rule bg-[#1B1B1B] p-1.5 shadow-[0_18px_40px_-28px_rgba(0,0,0,0.4)] sm:max-w-[18rem]">
              <img
                src={ATELIER.logoUrl}
                alt={ATELIER.logoAlt}
                width={1280}
                height={868}
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="block aspect-[1280/868] h-auto w-full object-contain"
              />
            </div>
          )}
          <h1 className="exhibit-rise-2 mx-auto mt-6 font-display text-5xl font-normal leading-none tracking-tight text-fg sm:text-6xl lg:text-[5rem]">
            {ATELIER.name}
          </h1>
          <div aria-hidden="true" className="mx-auto my-8 h-px w-16 bg-accent/70" />
          <p className="exhibit-rise-3 mx-auto max-w-2xl font-reading text-xl leading-relaxed text-fg-soft md:text-[1.375rem]">
            {ATELIER.intro}
          </p>
        </div>

        {/* 3-Column Credo Ribbon */}
        <div className="border-t border-rule bg-bg/55">
          <div className="mx-auto grid max-w-[1440px] divide-y divide-rule px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-14">
            {ATELIER.credo.map((line, idx) => (
              <div
                key={line}
                className="flex items-baseline justify-center gap-3.5 py-7 sm:px-6"
              >
                <span className="font-mono text-xs tabular-nums text-accent">
                  0{idx + 1}
                </span>
                <p className="font-display text-2xl tracking-tight text-fg">
                  {line}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HUSH — Interactive Olfactory Exhibit */}
      <section className="border-b border-rule bg-bg py-16 md:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-16 lg:px-14">
          {/* Left: Live Highlighting Diagram floating on blush wash */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="flex flex-col items-center bg-accent-soft/55 px-8 py-12 text-center md:py-16">
              <p className="font-mono text-[10px] tracking-[0.22em] text-muted">
                O⁶ ATELIER · {hush.edition.toUpperCase()}
              </p>

              <div className="my-8">
                <h2 className="font-display text-6xl font-normal tracking-[0.06em] text-fg sm:text-7xl">
                  {hush.name}
                </h2>
                <p className="mt-2 font-reading text-lg italic text-fg-soft">
                  {hush.variant}
                </p>
              </div>

              <OlfactoryDiagram activeTier={activeTier} />

              <p className="mt-8 font-mono text-[11px] text-muted">
                {hush.concentration} · {hush.volume}
              </p>
            </div>

            <p className="mt-4 text-center text-xs text-muted">
              Availability: {hush.availabilityStatus}
            </p>
          </div>

          {/* Right: Specification Ledger, Interactive Pyramid & Founder Narrative */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-accent">{hush.releaseLabel}</p>
            <h3 className="mt-2 font-display text-4xl font-normal text-fg sm:text-5xl">
              {hush.name}
            </h3>

            <dl className="mt-8 grid gap-x-8 gap-y-5 border-y border-rule py-6 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[11px] text-muted">Concentration</dt>
                <dd className="mt-1 text-sm text-fg">{hush.concentration}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-muted">Volume</dt>
                <dd className="mt-1 text-sm text-fg">{hush.volume}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-muted">Variant</dt>
                <dd className="mt-1 text-sm text-fg">{hush.variant}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-muted">Edition</dt>
                <dd className="mt-1 text-sm text-fg">{hush.edition}</dd>
              </div>
            </dl>

            {/* Interactive Olfactory Composition */}
            <div className="mt-12">
              <p className="mb-4 font-mono text-xs text-muted">
                Olfactory Composition · Select a phase to highlight diagram
              </p>
              <div className="divide-y divide-rule border-y border-rule">
                {hush.pyramid.map((tier, idx) => {
                  const active = activeTier === idx;
                  return (
                    <button
                      key={tier.tier}
                      type="button"
                      onMouseEnter={() => setActiveTier(idx)}
                      onFocus={() => setActiveTier(idx)}
                      onClick={() => setActiveTier(idx)}
                      className={`grid w-full gap-2 px-3 py-5 text-left transition-colors sm:grid-cols-12 sm:items-baseline ${
                        active ? 'bg-accent-soft/50' : 'hover:bg-surface'
                      }`}
                    >
                      <div className="sm:col-span-4">
                        <span
                          className={`block font-display text-xl ${
                            active ? 'text-accent' : 'text-fg'
                          }`}
                        >
                          {tier.tier}
                        </span>
                        <span className="font-mono text-[10px] text-muted">
                          {tier.phase}
                        </span>
                      </div>
                      <p className="font-reading text-xl text-fg-soft sm:col-span-8">
                        {tier.notes.join(' · ')}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Founder Narrative — Crisp Floating Sheet */}
            <div className="mt-14 border border-rule bg-surface p-8 sm:p-10">
              <p className="mb-5 font-mono text-[11px] tracking-[0.14em] text-muted">
                Founder Narrative
              </p>
              <div className="max-w-[54ch] space-y-2.5">
                {hush.founderNarrative.map((line) => (
                  <p
                    key={line}
                    className="font-reading text-xl leading-relaxed text-fg"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Origin Story — Centered Monograph */}
      <ScrollReveal>
        <section className="border-b border-rule bg-surface py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <div className="text-center">
              <p className="font-mono text-xs tracking-[0.16em] text-muted">
                Origin
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal leading-tight text-fg md:text-4xl">
                {origin.heading}
              </h2>
            </div>

            <div className="mt-12 space-y-5">
              {origin.paragraphs.map((line) => {
                const isQuote = line.startsWith("'");
                if (isQuote) {
                  return (
                    <blockquote
                      key={line}
                      className="my-10 border-y border-rule py-8 text-center font-reading text-2xl italic leading-relaxed text-fg"
                    >
                      {line}
                    </blockquote>
                  );
                }
                return (
                  <p
                    key={line}
                    className="font-reading text-xl leading-relaxed text-fg-soft"
                  >
                    {line}
                  </p>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Craft Disciplines */}
      <section className="bg-bg py-14">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-baseline justify-between gap-4 px-5 sm:px-8 lg:px-14">
          <p className="font-mono text-xs text-muted">Areas of Practice</p>
          <p className="max-w-3xl font-reading text-xl leading-relaxed text-fg-soft lg:text-right">
            {ATELIER.disciplines.join(' · ')}
          </p>
        </div>
      </section>

      <ChapterPager currentId="atelier" onNavigate={onNavigate} />
    </div>
  );
}
