import { ArrowUpRight } from 'lucide-react';
import { ChapterPager } from '../components/ChapterPager';
import { ScrollReveal } from '../components/ScrollReveal';
import { EMPLOYMENT } from '../content/biography';
import {
  ENGINEERING_DISCIPLINES,
  ENGINEERING_IDENTITY,
  TECHNICAL_NOTES,
} from '../content/engineering';
import { ENGINEERING_PROJECTS } from '../data/projects';

interface EngineeringPageProps {
  onNavigate: (path: string) => void;
}

const CONTACT_PLATE_IDS = [
  'fig-3-2-fem-formulation',
  'fig-3-3-thermo-mechanical',
  'fig-3-4-archard-wear',
  'fig-3-5-stress-strain',
];

export function EngineeringPage({ onNavigate }: EngineeringPageProps) {
  const project = ENGINEERING_PROJECTS[0];
  const contactPlates = project
    ? CONTACT_PLATE_IDS.map((id) => project.figures.find((fig) => fig.id === id)).filter(
        (fig): fig is NonNullable<typeof fig> => Boolean(fig),
      )
    : [];

  return (
    <div>
      {/* Drafting-Grid Technical Masthead */}
      <section className="drafting-grid border-b border-rule bg-bg">
        <div className="mx-auto max-w-[1440px] px-5 pb-14 pt-12 sm:px-8 md:pb-20 md:pt-18 lg:px-14">
          <div className="exhibit-rise flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-muted">
            <span className="flex items-center gap-3">
              <span className="text-accent">02</span>
              <span aria-hidden="true" className="inline-block h-px w-6 bg-accent-rose" />
              <span>The Workshop · Precision</span>
            </span>
            <span>{ENGINEERING_IDENTITY.graduationYear} · B.Tech Mechanical</span>
          </div>

          <h1 className="exhibit-rise-2 mt-6 max-w-4xl font-display text-4xl font-normal leading-[1.06] tracking-tight text-fg sm:text-5xl lg:text-[4.25rem]">
            Engineering
          </h1>

          <p className="exhibit-rise-3 mt-6 max-w-2xl font-reading text-xl leading-relaxed text-fg-soft md:text-[1.375rem]">
            {ENGINEERING_IDENTITY.intro}
          </p>

          <dl className="mt-12 grid divide-y divide-rule border-y border-rule sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="py-5 sm:pr-6">
              <dt className="font-mono text-[10.5px] tracking-[0.12em] text-muted">
                Primary Identity
              </dt>
              <dd className="mt-1.5 font-display text-2xl text-fg">
                {ENGINEERING_IDENTITY.designation}
              </dd>
            </div>
            <div className="py-5 sm:px-6">
              <dt className="font-mono text-[10.5px] tracking-[0.12em] text-muted">
                Degree
              </dt>
              <dd className="mt-1.5 font-display text-2xl text-fg">
                {ENGINEERING_IDENTITY.degree}
              </dd>
            </div>
            <div className="py-5 sm:pl-6">
              <dt className="font-mono text-[10.5px] tracking-[0.12em] text-muted">
                Graduation
              </dt>
              <dd className="mt-1.5 font-mono text-lg tabular-nums text-fg">
                {ENGINEERING_IDENTITY.graduationYear}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Final-Year Project — Full-Bleed Technical Contact Sheet */}
      {project && (
        <ScrollReveal>
          <section className="border-b border-rule bg-surface py-16 md:py-24">
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
              <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="text-accent">{project.subCategory}</span>
                    <span aria-hidden="true" className="text-muted">·</span>
                    <span className="text-muted">{project.status}</span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-normal leading-tight text-fg md:text-5xl">
                    <a
                      href={`/engineering/projects/${project.slug}`}
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate(`/engineering/projects/${project.slug}`);
                      }}
                      className="transition-colors hover:text-accent"
                    >
                      {project.title}
                    </a>
                  </h2>
                  <p className="mt-5 max-w-2xl font-reading text-xl leading-relaxed text-fg-soft">
                    {project.tagline}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
                  <p className="text-xs leading-relaxed text-muted lg:text-right">
                    AISI 52100 (60 HRC) · CBN · RERF (Affiliated to MAKAUT)
                    <br />
                    Documented separately from secondary industrial employment.
                  </p>
                  <a
                    href={`/engineering/projects/${project.slug}`}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(`/engineering/projects/${project.slug}`);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 bg-fg px-6 py-2.5 text-sm text-bg transition-opacity hover:opacity-85"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* 4-Plate Authentic Thesis Figure Strip (Scrollable on Mobile) */}
              <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4">
                {contactPlates.map((fig) => (
                  <a
                    key={fig.id}
                    href={`/engineering/projects/${project.slug}#figures`}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(`/engineering/projects/${project.slug}#figures`);
                    }}
                    className="plate-hover group w-[74vw] max-w-[19rem] shrink-0 snap-center border border-rule bg-[#FAF8F4] p-3.5 md:w-auto md:max-w-none"
                  >
                    <div className="flex h-44 items-center justify-center">
                      <img
                        src={fig.src}
                        alt={fig.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="max-h-full w-full object-contain"
                      />
                    </div>
                    <p className="mt-3 border-t border-[#DED7CC] pt-2.5 font-mono text-[10px] text-[#77716A] transition-colors group-hover:text-[#843D46]">
                      {fig.figureNumber} · {fig.classification}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>
      )}

      {/* Disciplines A–D — 2×2 Hairline Crosshair Blueprint Matrix */}
      <ScrollReveal>
        <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-24 lg:px-14">
          <p className="mb-8 font-mono text-xs tracking-[0.14em] text-muted">
            Core Disciplines · Sections A–D
          </p>

          <div className="grid border-y border-rule lg:grid-cols-2">
            {ENGINEERING_DISCIPLINES.map((discipline, idx) => (
              <article
                key={discipline.id}
                id={discipline.id}
                className={`flex scroll-mt-24 flex-col justify-between py-10 lg:p-10 xl:p-12 ${
                  idx % 2 === 0 ? 'lg:border-r lg:border-rule' : ''
                } ${idx < 2 ? 'border-b border-rule' : idx === 2 ? 'border-b border-rule lg:border-b-0' : ''}`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs text-accent">
                      Section {discipline.code}
                    </span>
                    <span className="font-mono text-[10px] text-muted">
                      {discipline.equationLabel}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-3xl font-normal text-fg md:text-4xl">
                    {discipline.title}
                  </h2>

                  <div className="mt-6 overflow-x-auto bg-surface-alt px-5 py-4">
                    <p className="font-mono text-xs leading-relaxed text-fg sm:text-[13px]">
                      {discipline.equation}
                    </p>
                  </div>

                  {discipline.secondaryEquation && (
                    <div className="mt-3 overflow-x-auto border border-rule bg-surface px-5 py-4">
                      <p className="font-mono text-[10px] text-muted">
                        {discipline.secondaryEquation.label}
                      </p>
                      <p className="mt-1.5 font-mono text-xs leading-relaxed text-fg sm:text-[13px]">
                        {discipline.secondaryEquation.equation}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-fg-soft">
                        {discipline.secondaryEquation.note}
                      </p>
                      {discipline.secondaryEquation.crossRef && (
                        <a
                          href={discipline.secondaryEquation.crossRef.href}
                          onClick={(event) => {
                            event.preventDefault();
                            onNavigate(discipline.secondaryEquation!.crossRef!.href);
                          }}
                          className="mt-2.5 inline-flex min-h-[32px] items-center gap-1 font-mono text-[10.5px] text-accent underline decoration-rule underline-offset-4 transition-colors hover:decoration-accent"
                        >
                          <span>{discipline.secondaryEquation.crossRef.label}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}

                  <p className="mt-6 font-reading text-xl leading-relaxed text-fg-soft">
                    {discipline.note}
                  </p>

                  <ul className="mt-6 grid gap-x-6 gap-y-2 border-t border-rule pt-5 text-sm text-fg sm:grid-cols-2">
                    {discipline.topics.map((topic) => (
                      <li key={topic} className="flex gap-2.5">
                        <span className="font-mono text-xs text-muted">—</span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {discipline.highlightedGroup && (
                  <div className="mt-8 border border-rule bg-surface p-5">
                    <p className="font-mono text-[10.5px] text-muted">
                      {discipline.highlightedGroup.title}
                    </p>
                    <p className="mt-2 font-display text-2xl text-fg">
                      {discipline.highlightedGroup.items.join(' · ')}
                    </p>
                    {discipline.highlightedGroup.caption && (
                      <p className="mt-1.5 text-xs text-muted">
                        {discipline.highlightedGroup.caption}
                      </p>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Section E: Confidential Secondary Industrial Record */}
      <ScrollReveal>
        <section className="border-t border-rule bg-surface-alt/55 py-16 md:py-20">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs text-muted">Section E · Secondary</span>
              <h2 className="mt-2 font-display text-3xl font-normal text-fg">
                Industrial Application Engineering
              </h2>
            </div>

            <div className="lg:col-span-8">
              {EMPLOYMENT.map((role) => (
                <div key={role.index} className="border border-rule bg-surface p-7 sm:p-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-4">
                    <h3 className="font-display text-2xl text-fg">
                      {role.organization}
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-muted">
                      {role.period}
                    </span>
                  </div>

                  <ul className="mt-6 grid gap-x-8 gap-y-2.5 text-sm text-fg-soft sm:grid-cols-2">
                    {role.scope.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="font-mono text-xs text-muted">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 border-t border-rule pt-4 text-xs leading-relaxed text-muted">
                    Confidentiality notice: employer is identified exclusively as PPS. No client details, enquiries, commercial values, or identifiable projects are published.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {TECHNICAL_NOTES.length > 0 && (
        <section className="border-t border-rule py-16">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <p className="mb-6 font-mono text-xs text-muted">Technical Notes</p>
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
          </div>
        </section>
      )}

      <ChapterPager currentId="engineering" onNavigate={onNavigate} />
    </div>
  );
}
