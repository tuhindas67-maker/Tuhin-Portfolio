import { OlfactoryDiagram } from '../components/FlowMotif';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';
import { ATELIER } from '../content/atelier';

export function AtelierPage() {
  const { hush, origin } = ATELIER;

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <SectionHeader
        index="04"
        label={`Independent Perfumery · Founder: ${ATELIER.founder}`}
        title={ATELIER.name}
        subtitle={ATELIER.intro}
      />

      {/* Core Credo Strip */}
      <section className="border-b border-rule bg-accent-soft/50 px-6 py-12 md:px-12 md:py-14">
        <div className="grid gap-8 sm:grid-cols-3">
          {ATELIER.credo.map((line, idx) => (
            <div key={line} className="flex items-baseline gap-4">
              <span className="font-mono text-xs tabular-nums text-accent">
                0{idx + 1}
              </span>
              <p className="font-display text-2xl tracking-tight text-fg sm:text-3xl">
                {line}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* HUSH — First Brand Release */}
      <section className="border-b border-rule py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Typographic / Olfactory Diagram Plate */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="flex flex-col items-center justify-between border border-rule bg-accent-soft/40 px-8 py-12 text-center md:py-14">
              <p className="font-mono text-[10px] tracking-[0.22em] text-muted">
                O⁶ ATELIER · {hush.edition.toUpperCase()}
              </p>

              <div className="my-10">
                <h2 className="font-display text-6xl font-normal tracking-[0.06em] text-fg sm:text-7xl">
                  {hush.name}
                </h2>
                <p className="mt-3 font-reading text-lg italic text-fg-soft">
                  {hush.variant}
                </p>
              </div>

              <OlfactoryDiagram />

              <p className="mt-8 font-mono text-[11px] text-muted">
                {hush.concentration} · {hush.volume}
              </p>
            </div>

            <p className="mt-4 text-xs text-muted">
              Availability: {hush.availabilityStatus}
            </p>
          </div>

          {/* Specification, Notes Pyramid & Founder Narrative */}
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

            {/* Olfactory Composition */}
            <div className="mt-12">
              <p className="mb-4 font-mono text-xs text-muted">
                Olfactory Composition
              </p>
              <div className="divide-y divide-rule border-y border-rule">
                {hush.pyramid.map((tier) => (
                  <div
                    key={tier.tier}
                    className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline"
                  >
                    <div className="sm:col-span-4">
                      <span className="block font-display text-xl text-fg">
                        {tier.tier}
                      </span>
                      <span className="font-mono text-[10px] text-muted">
                        {tier.phase}
                      </span>
                    </div>
                    <p className="font-reading text-xl text-fg-soft sm:col-span-8">
                      {tier.notes.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Founder Narrative */}
            <div className="mt-12 max-w-[54ch] space-y-2.5 border border-rule bg-surface p-7 sm:p-9">
              <p className="mb-4 font-mono text-[11px] text-muted">
                Founder Narrative
              </p>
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
      </section>

      {/* Origin Story */}
      <ScrollReveal>
        <section className="grid gap-12 border-b border-rule py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-muted">Origin</p>
            <h2 className="mt-3 font-display text-3xl font-normal leading-tight text-fg md:text-4xl">
              {origin.heading}
            </h2>
          </div>

          <div className="max-w-[62ch] space-y-4 lg:col-span-8 lg:pl-8">
            {origin.paragraphs.map((line) => {
              const isQuote = line.startsWith("'");
              if (isQuote) {
                return (
                  <blockquote
                    key={line}
                    className="my-8 border-y border-rule py-7 font-reading text-2xl italic leading-relaxed text-fg"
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
        </section>
      </ScrollReveal>

      {/* Craft Disciplines */}
      <section className="py-16">
        <p className="mb-4 font-mono text-xs text-muted">Areas of Practice</p>
        <p className="max-w-3xl font-reading text-xl leading-relaxed text-fg-soft">
          {ATELIER.disciplines.join(' · ')}
        </p>
      </section>
    </div>
  );
}
