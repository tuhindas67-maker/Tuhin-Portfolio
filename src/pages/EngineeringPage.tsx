import { ArrowUpRight } from 'lucide-react';
import { EmptyArchiveNotice } from '../components/EmptyArchiveNotice';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';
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

export function EngineeringPage({ onNavigate }: EngineeringPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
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

      {/* Academic Projects → Final-Year Project (Featured Technical Monograph Plate) */}
      <ScrollReveal>
        <section className="border-b border-rule py-16 md:py-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-accent">
                Academic Projects · Final-Year Project
              </span>
              <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                Academic Research &amp; Coursework
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-muted">
              Documented separately from secondary industrial employment.
            </p>
          </div>

          <div className="space-y-10">
            {ENGINEERING_PROJECTS.map((project) => {
              const previewFigure = project.figures.find(
                (fig) => fig.id === project.featuredFigureId,
              );
              return (
                <article
                  key={project.slug}
                  className="grid gap-10 border border-rule bg-surface p-7 sm:p-10 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="font-mono text-accent">{project.subCategory}</span>
                      <span aria-hidden="true" className="text-muted">·</span>
                      <span className="font-mono text-muted">{project.status}</span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-normal leading-tight text-fg md:text-[2.25rem]">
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
                    </h3>

                    <p className="mt-4 max-w-2xl font-reading text-lg leading-relaxed text-fg-soft">
                      {project.tagline}
                    </p>

                    <dl className="mt-7 grid gap-x-6 gap-y-4 border-t border-rule pt-6 text-xs sm:grid-cols-3">
                      <div>
                        <dt className="font-mono text-[10px] tracking-[0.06em] text-muted">
                          Workpiece / Tool
                        </dt>
                        <dd className="mt-1 text-fg">AISI 52100 (60 HRC) · CBN</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] tracking-[0.06em] text-muted">
                          Institution
                        </dt>
                        <dd className="mt-1 text-fg">RERF (Affiliated to MAKAUT)</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[10px] tracking-[0.06em] text-muted">
                          Core Framework
                        </dt>
                        <dd className="mt-1 text-fg">Coupled FEM · Archard Wear</dd>
                      </div>
                    </dl>

                    <div className="mt-8">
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

                  {previewFigure && (
                    <div className="lg:col-span-5">
                      <a
                        href={`/engineering/projects/${project.slug}`}
                        onClick={(event) => {
                          event.preventDefault();
                          onNavigate(`/engineering/projects/${project.slug}`);
                        }}
                        className="group block border border-rule bg-[#FAF8F4] p-3 transition-colors hover:border-accent"
                      >
                        <img
                          src={previewFigure.src}
                          alt={previewFigure.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="mx-auto max-h-64 w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]"
                        />
                        <p className="mt-2 font-mono text-[10px] text-[#77716A]">
                          {previewFigure.figureNumber} — {previewFigure.classification}
                        </p>
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      {/* Disciplines A–D */}
      <section className="divide-y divide-rule">
        {ENGINEERING_DISCIPLINES.map((discipline) => (
          <ScrollReveal key={discipline.id}>
            <article className="grid gap-10 py-14 lg:grid-cols-12 md:py-16">
              <div className="lg:col-span-4">
                <span className="font-mono text-xs text-accent">
                  Section {discipline.code}
                </span>
                <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                  {discipline.title}
                </h2>
                <div className="mt-6 border border-rule bg-surface p-5">
                  <p className="font-mono text-[10px] text-muted">
                    {discipline.equationLabel}
                  </p>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-fg sm:text-[13px]">
                    {discipline.equation}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 lg:pl-8">
                <p className="max-w-2xl font-reading text-xl leading-relaxed text-fg-soft">
                  {discipline.note}
                </p>

                <ul className="mt-8 grid gap-x-8 gap-y-3 border-t border-rule pt-6 text-sm text-fg sm:grid-cols-2">
                  {discipline.topics.map((topic) => (
                    <li key={topic} className="flex gap-3">
                      <span className="font-mono text-xs text-muted">—</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                {discipline.highlightedGroup && (
                  <div className="mt-8 border border-rule bg-surface p-6">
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
        <section className="grid gap-10 border-t border-rule py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs text-muted">Section E · Secondary</span>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg">
              Industrial Application Engineering
            </h2>
          </div>

          <div className="lg:col-span-8 lg:pl-8">
            {EMPLOYMENT.map((role) => (
              <div key={role.index} className="border border-rule bg-surface p-7 sm:p-8">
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
        </section>
      </ScrollReveal>

      {/* Future Technical Notes */}
      <section className="border-t border-rule py-16">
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
