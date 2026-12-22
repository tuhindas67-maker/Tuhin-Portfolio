import { OrbitalDiagram } from '../components/FlowMotif';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';
import { BEYOND_SYLLABUS } from '../content/science';

export function BeyondSyllabusPage() {
  const { astronomy, quantum, complexQuestions } = BEYOND_SYLLABUS;

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <SectionHeader
        index="05"
        label="Independent Interest Archive"
        title="Beyond the Syllabus"
        subtitle={BEYOND_SYLLABUS.intro}
      />

      {/* I. Astronomy & Astrophysics */}
      <section className="grid gap-12 border-b border-rule py-16 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-6">
          <span className="font-mono text-xs text-accent">{astronomy.code}</span>
          <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
            {astronomy.title}
          </h2>
          <p className="mt-3 font-reading text-lg italic text-muted">
            {astronomy.context}
          </p>
          <p className="mt-5 max-w-xl font-reading text-xl leading-relaxed text-fg-soft">
            {astronomy.description}
          </p>
          <ul className="mt-8 grid gap-x-6 gap-y-2.5 border-t border-rule pt-6 text-sm text-fg sm:grid-cols-2">
            {astronomy.areas.map((area) => (
              <li key={area} className="flex gap-2.5">
                <span className="font-mono text-xs text-muted">—</span>
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-center border border-rule bg-surface p-8 sm:p-12 lg:col-span-6">
          <OrbitalDiagram />
        </div>
      </section>

      {/* II. Quantum Mechanics & Scientific Distinctions */}
      <ScrollReveal>
        <section className="border-b border-rule py-16 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
              <span className="font-mono text-xs text-accent">{quantum.code}</span>
              <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                {quantum.title}
              </h2>
              <p className="mt-4 font-reading text-lg leading-relaxed text-fg-soft">
                {quantum.description}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-rule pt-5 text-sm text-fg">
                {quantum.topics.map((topic) => (
                  <li key={topic} className="flex gap-2.5">
                    <span className="font-mono text-xs text-muted">—</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-rule bg-surface p-7 sm:p-10 lg:col-span-8">
              <p className="font-mono text-xs text-muted">
                Scientific Accuracy &amp; Framing
              </p>
              <h3 className="mt-2 font-display text-2xl text-fg md:text-3xl">
                {quantum.accuracyNote.heading}
              </h3>

              <dl className="mt-8 divide-y divide-rule border-t border-rule">
                {quantum.accuracyNote.points.map((point) => (
                  <div key={point.term} className="py-6">
                    <dt className="font-display text-xl text-fg">{point.term}</dt>
                    <dd className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-soft">
                      {point.explanation}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* III. Paradoxes & Complex Questions */}
      <ScrollReveal>
        <section className="py-16 md:py-20">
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
            {complexQuestions.items.map((item) => (
              <article
                key={item.id}
                className="grid gap-6 py-10 lg:grid-cols-12 lg:items-baseline"
              >
                <div className="lg:col-span-4">
                  <h3 className="font-display text-2xl text-fg">{item.title}</h3>
                  <p className="mt-1.5 font-mono text-[11px] text-accent">
                    {item.classification}
                  </p>
                </div>
                <div className="lg:col-span-8 lg:pl-8">
                  <p className="max-w-2xl font-reading text-xl leading-relaxed text-fg-soft">
                    {item.summary}
                  </p>
                  <p className="mt-2 text-xs text-muted">{item.note}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
