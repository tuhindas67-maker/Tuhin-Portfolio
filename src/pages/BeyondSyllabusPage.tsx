import { ChapterPager } from '../components/ChapterPager';
import { OrbitalDiagram } from '../components/FlowMotif';
import { ScrollReveal } from '../components/ScrollReveal';
import { BEYOND_SYLLABUS } from '../content/science';

interface BeyondSyllabusPageProps {
  onNavigate?: (path: string) => void;
}

export function BeyondSyllabusPage({ onNavigate }: BeyondSyllabusPageProps) {
  const { astronomy, quantum, complexQuestions } = BEYOND_SYLLABUS;

  return (
    <div>
      {/* Inverted Observatory Masthead & Spatial Orbital Plate */}
      <section className="polarity-inverted border-b border-rule bg-fg text-bg">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 pb-16 pt-12 sm:px-8 md:pb-24 md:pt-18 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-14">
          <div className="lg:col-span-6">
            <div className="exhibit-rise flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-bg/70">
              <span>05</span>
              <span aria-hidden="true" className="inline-block h-px w-6 bg-bg/40" />
              <span>The Observatory · Independent Interest Archive</span>
            </div>

            <h1 className="exhibit-rise-2 mt-6 font-display text-4xl font-normal leading-[1.06] tracking-tight sm:text-5xl lg:text-[4.25rem]">
              Beyond the Syllabus
            </h1>

            <p className="exhibit-rise-3 mt-6 max-w-xl font-reading text-xl leading-relaxed text-bg/82 md:text-[1.375rem]">
              {BEYOND_SYLLABUS.intro}
            </p>
          </div>

          <div className="flex items-center justify-center border border-bg/18 bg-bg/5 p-8 sm:p-12 lg:col-span-6">
            <OrbitalDiagram inverted />
          </div>
        </div>
      </section>

      {/* I. Astronomy & Astrophysics — Asymmetric Planetary Margin Layout */}
      <ScrollReveal>
        <section className="border-b border-rule bg-bg py-16 md:py-24">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs text-accent">{astronomy.code}</span>
              <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                {astronomy.title}
              </h2>
              <p className="mt-3 font-reading text-lg italic text-muted">
                {astronomy.context}
              </p>
            </div>

            <div className="lg:col-span-8 lg:pl-8">
              <p className="max-w-2xl font-reading text-xl leading-relaxed text-fg-soft">
                {astronomy.description}
              </p>
              <ul className="mt-10 grid divide-y divide-rule border-y border-rule text-sm text-fg sm:grid-cols-2 sm:gap-x-10 sm:divide-y-0">
                {astronomy.areas.map((area) => (
                  <li
                    key={area}
                    className="flex gap-3 border-b border-rule/80 py-3.5 sm:last:border-b-0"
                  >
                    <span className="font-mono text-xs text-accent">—</span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* II. Quantum Mechanics — 2-Column Glossary Matrix on Tonal Ground */}
      <ScrollReveal>
        <section className="border-b border-rule bg-surface-alt py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="grid gap-10 border-b border-rule pb-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="font-mono text-xs text-accent">{quantum.code}</span>
                <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                  {quantum.title}
                </h2>
                <p className="mt-4 font-reading text-xl leading-relaxed text-fg-soft">
                  {quantum.description}
                </p>
              </div>
              <div className="lg:col-span-7 lg:pl-10">
                <p className="mb-4 font-mono text-[10.5px] tracking-[0.14em] text-muted">
                  Topics of Inquiry
                </p>
                <ul className="grid gap-x-8 gap-y-3 text-sm text-fg sm:grid-cols-2">
                  {quantum.topics.map((topic) => (
                    <li key={topic} className="flex gap-2.5">
                      <span className="font-mono text-xs text-muted">—</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-12">
              <p className="font-mono text-xs text-muted">
                Scientific Accuracy &amp; Framing
              </p>
              <h3 className="mt-2 font-display text-2xl text-fg md:text-3xl">
                {quantum.accuracyNote.heading}
              </h3>

              <dl className="mt-8 grid border-y border-rule bg-surface sm:grid-cols-2">
                {quantum.accuracyNote.points.map((point, idx) => (
                  <div
                    key={point.term}
                    className={`p-7 sm:p-9 ${
                      idx % 2 === 0 ? 'sm:border-r sm:border-rule' : ''
                    } ${idx < quantum.accuracyNote.points.length - (quantum.accuracyNote.points.length % 2 === 0 ? 2 : 1) ? 'border-b border-rule' : ''}`}
                  >
                    <dt className="font-display text-2xl text-fg">{point.term}</dt>
                    <dd className="mt-3 text-sm leading-relaxed text-fg-soft">
                      {point.explanation}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* III. Paradoxes & Complex Questions — Open Ledger Wall */}
      <ScrollReveal>
        <section className="bg-bg py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="mb-12 max-w-2xl">
              <span className="font-mono text-xs text-accent">
                {complexQuestions.code}
              </span>
              <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                {complexQuestions.title}
              </h2>
              <p className="mt-4 font-reading text-xl leading-relaxed text-fg-soft">
                {complexQuestions.description}
              </p>
            </div>

            <div className="divide-y divide-rule border-y border-rule">
              {complexQuestions.items.map((item, idx) => (
                <article
                  key={item.id}
                  className="grid gap-6 py-10 lg:grid-cols-12 lg:items-baseline"
                >
                  <span className="font-mono text-xs tabular-nums text-muted lg:col-span-1">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-2xl text-fg sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[11px] text-accent">
                      {item.classification}
                    </p>
                  </div>
                  <div className="lg:col-span-7 lg:pl-6">
                    <p className="max-w-2xl font-reading text-xl leading-relaxed text-fg-soft">
                      {item.summary}
                    </p>
                    <p className="mt-2 text-xs text-muted">{item.note}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 flex flex-col justify-between gap-4 border border-rule bg-surface p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[10.5px] text-muted">
                  Related Collection · Mind, Meaning &amp; the Absurd
                </p>
                <p className="mt-1 font-display text-2xl text-fg">
                  Physics, Cosmology &amp; the Nature of Time
                </p>
                <p className="mt-1 text-xs text-fg-soft">
                  The Big Bounce, thermodynamic arrow of time, entropy, and physical vs. cosmological vs. psychological time.
                </p>
              </div>
              <a
                href="/mind-meaning-absurd#collection-physics-time"
                onClick={(event) => {
                  if (!onNavigate) return;
                  event.preventDefault();
                  onNavigate('/mind-meaning-absurd#collection-physics-time');
                }}
                className="shrink-0 font-mono text-xs text-accent underline decoration-accent underline-offset-4"
              >
                Explore Collection D →
              </a>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ChapterPager currentId="beyond-the-syllabus" onNavigate={onNavigate} />
    </div>
  );
}
