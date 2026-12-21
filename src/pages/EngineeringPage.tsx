import { EmptyArchiveNotice } from '../components/EmptyArchiveNotice';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';
import { EMPLOYMENT } from '../content/biography';
import {
  ENGINEERING_DISCIPLINES,
  ENGINEERING_IDENTITY,
  TECHNICAL_NOTES,
} from '../content/engineering';

export function EngineeringPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 md:px-10">
      <SectionHeader
        index="02"
        label="Precision"
        title="Engineering"
        subtitle={ENGINEERING_IDENTITY.intro}
      />

      {/* Academic Identity Band */}
      <section className="grid gap-8 border-b border-rule py-10 sm:grid-cols-3">
        <div>
          <p className="font-mono text-[11px] text-muted">Primary Identity</p>
          <p className="mt-1.5 font-display text-2xl text-fg">
            {ENGINEERING_IDENTITY.designation}
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] text-muted">Degree</p>
          <p className="mt-1.5 font-display text-2xl text-fg">
            {ENGINEERING_IDENTITY.degree}
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] text-muted">Graduation</p>
          <p className="mt-1.5 font-mono text-lg tabular-nums text-fg">
            {ENGINEERING_IDENTITY.graduationYear}
          </p>
        </div>
      </section>

      {/* Disciplines A–D */}
      <section className="divide-y divide-rule">
        {ENGINEERING_DISCIPLINES.map((discipline) => (
          <ScrollReveal key={discipline.id}>
            <article className="grid gap-8 py-14 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="font-mono text-xs text-accent">
                  Section {discipline.code}
                </span>
                <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                  {discipline.title}
                </h2>
                <div className="mt-6 border-t border-rule pt-4">
                  <p className="font-mono text-[10px] text-muted">
                    {discipline.equationLabel}
                  </p>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-fg sm:text-[13px]">
                    {discipline.equation}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 lg:pl-6">
                <p className="max-w-2xl font-reading text-xl leading-relaxed text-fg-soft">
                  {discipline.note}
                </p>

                <ul className="mt-8 grid gap-x-8 gap-y-2.5 border-t border-rule pt-6 text-sm text-fg sm:grid-cols-2">
                  {discipline.topics.map((topic) => (
                    <li key={topic} className="flex gap-3">
                      <span className="font-mono text-xs text-muted">—</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                {discipline.highlightedGroup && (
                  <div className="mt-8 bg-surface-alt/70 p-6">
                    <p className="font-mono text-[11px] text-muted">
                      {discipline.highlightedGroup.title}
                    </p>
                    <p className="mt-3 font-display text-2xl text-fg">
                      {discipline.highlightedGroup.items.join(' · ')}
                    </p>
                    {discipline.highlightedGroup.caption && (
                      <p className="mt-2 text-xs text-muted">
                        {discipline.highlightedGroup.caption}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </article>
          </ScrollReveal>
        ))}
      </section>

      {/* Section E: Industrial Application Engineering (PPS — Secondary Record) */}
      <ScrollReveal>
        <section className="grid gap-8 border-t border-rule py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs text-muted">Section E · Secondary</span>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg">
              Industrial Application Engineering
            </h2>
          </div>

          <div className="lg:col-span-8 lg:pl-6">
            {EMPLOYMENT.map((role) => (
              <div key={role.index}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-4">
                  <h3 className="font-display text-2xl text-fg">
                    {role.organization}
                  </h3>
                  <span className="font-mono text-xs text-muted">{role.period}</span>
                </div>

                <ul className="mt-6 grid gap-x-8 gap-y-2.5 text-sm text-fg-soft sm:grid-cols-2">
                  {role.scope.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="font-mono text-xs text-muted">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-xs leading-relaxed text-muted">
                  Confidentiality notice: employer is identified exclusively as PPS. No client details, enquiries, commercial values, or identifiable projects are published.
                </p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Future Technical Notes */}
      <section className="border-t border-rule py-14">
        <p className="mb-6 font-mono text-xs text-muted">Technical Notes</p>
        {TECHNICAL_NOTES.length > 0 ? (
          <div className="divide-y divide-rule border-y border-rule">
            {TECHNICAL_NOTES.map((note) => (
              <article key={note.index} className="py-6">
                <p className="text-xs text-muted">
                  {note.area} · {note.date}
                </p>
                <h3 className="mt-1.5 font-display text-2xl text-fg">{note.title}</h3>
                <p className="mt-2 text-sm text-fg-soft">{note.summary}</p>
              </article>
            ))}
          </div>
        ) : (
          <EmptyArchiveNotice
            message="Notes will appear here as they are written."
            guidance="Add future technical notes under TECHNICAL_NOTES in src/content/engineering.ts."
          />
        )}
      </section>
    </div>
  );
}
