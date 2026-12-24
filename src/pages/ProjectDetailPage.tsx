import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronDown, ChevronUp, Maximize2, X } from 'lucide-react';
import { ChapterPager } from '../components/ChapterPager';
import { ReadingProgress } from '../components/ReadingProgress';
import { ScrollReveal } from '../components/ScrollReveal';
import type { EngineeringProject, ProjectFigure } from '../data/projects';

interface ProjectDetailPageProps {
  project: EngineeringProject;
  onNavigate: (path: string) => void;
}

const SECTION_NAV = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem & Scope' },
  { id: 'materials', label: 'Materials' },
  { id: 'methodology', label: 'FEM Methodology' },
  { id: 'validation', label: 'Proposed Setup' },
  { id: 'results', label: 'Reported Results' },
  { id: 'figures', label: 'Report Figures' },
  { id: 'insights', label: 'Insights' },
  { id: 'limitations', label: 'Limits & Future' },
  { id: 'references', label: 'References' },
];

export function ProjectDetailPage({ project, onNavigate }: ProjectDetailPageProps) {
  const [referencesOpen, setReferencesOpen] = useState(false);
  const [lightboxFigure, setLightboxFigure] = useState<ProjectFigure | null>(null);

  useEffect(() => {
    if (!lightboxFigure) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxFigure(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxFigure]);

  return (
    <div>
      <ReadingProgress />

      {/* Drafting-Grid Research Cover Sheet */}
      <header className="drafting-grid border-b border-rule bg-surface">
        <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-10 sm:px-8 md:pb-16 md:pt-12 lg:px-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href="/engineering"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('/engineering');
              }}
              className="inline-flex min-h-[40px] items-center gap-2 text-xs text-muted transition-colors hover:text-fg"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Engineering</span>
            </a>
            <p className="font-mono text-[11px] text-muted">
              {project.category} · {project.subCategory}
            </p>
          </div>

          <div className="pt-8 hero-reveal md:pt-12">
            <p className="font-mono text-xs text-accent">{project.status}</p>
            <h1 className="mt-4 max-w-4xl font-display text-3xl font-normal leading-[1.12] tracking-tight text-fg sm:text-5xl lg:text-[3.4rem]">
              {project.title}
            </h1>
        <p className="mt-6 max-w-3xl font-reading text-xl leading-relaxed text-fg-soft md:text-[1.35rem]">
          {project.tagline}
        </p>

        {/* Academic Metadata Ledger */}
        <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-rule pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {project.academicMetadata.map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                {item.label}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-fg">{item.value}</dd>
            </div>
          ))}
        </dl>

        {/* In-page section index */}
        <nav
          aria-label="Project report sections"
          className="no-scrollbar mt-10 flex gap-x-6 gap-y-2 overflow-x-auto border-t border-rule pt-5 sm:flex-wrap"
        >
          {SECTION_NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="shrink-0 whitespace-nowrap font-mono text-[11px] text-muted transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
          </nav>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
      {/* 01 — Overview & Abstract */}
      <section id="overview" className="grid gap-8 border-b border-rule py-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="font-mono text-xs text-accent">01</span>
          <h2 className="mt-2 font-display text-3xl font-normal text-fg">Overview</h2>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            {project.acknowledgementNote}
          </p>
        </div>

        <div className="space-y-6 lg:col-span-8 lg:pl-6">
          <div className="border border-rule bg-surface p-6 md:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
              Abstract Summary
            </p>
            <p className="mt-3 font-reading text-xl leading-relaxed text-fg">
              {project.abstract}
            </p>
          </div>

          <div className="space-y-4">
            {project.editorialOverview.map((paragraph, idx) => (
              <p
                key={idx}
                className="max-w-2xl font-reading text-[1.15rem] leading-[1.72] text-fg-soft"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 02 — Problem Statement, Objectives & Scope */}
      <ScrollReveal>
        <section id="problem" className="grid gap-8 border-b border-rule py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs text-accent">02</span>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg">
              Research Problem &amp; Scope
            </h2>
          </div>

          <div className="lg:col-span-8 lg:pl-6">
            <p className="max-w-2xl font-reading text-xl leading-relaxed text-fg">
              {project.problemStatement.summary}
            </p>

            <div className="mt-10 grid gap-10 border-t border-rule pt-8 md:grid-cols-2">
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                  Stated Objectives (Ch. 1, §1.12)
                </h3>
                <ol className="mt-4 space-y-3 text-sm leading-relaxed text-fg-soft">
                  {project.problemStatement.objectives.map((objective, idx) => (
                    <li key={objective} className="flex gap-3">
                      <span className="font-mono text-[11px] tabular-nums text-muted">
                        0{idx + 1}
                      </span>
                      <span>{objective}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                  Study Boundaries &amp; Scope (Ch. 1, §1.13)
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-fg-soft">
                  {project.problemStatement.scope.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="font-mono text-xs text-muted">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 03 — Materials & Properties */}
      <ScrollReveal>
        <section id="materials" className="grid gap-8 border-b border-rule py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs text-accent">03</span>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg">
              Workpiece &amp; Tool Materials
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Values reproduced directly from Chapter 3 (§3.2, report pp. 29–30), with background cross-references noted where relevant.
            </p>
          </div>

          <div className="space-y-10 lg:col-span-8 lg:pl-6">
            {/* Workpiece */}
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
                <h3 className="font-display text-2xl text-fg">
                  {project.materials.workpiece.name}
                </h3>
                <span className="font-mono text-xs text-muted">
                  {project.materials.workpiece.designation}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-fg-soft">
                {project.materials.workpiece.rationale}
              </p>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-rule font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                      <th className="py-2.5 pr-4 font-normal">Property</th>
                      <th className="py-2.5 pr-4 font-normal">Value</th>
                      <th className="py-2.5 font-normal">Unit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule/70">
                    {project.materials.workpiece.properties.map((row) => (
                      <tr key={row.property}>
                        <td className="py-3 pr-4 align-top text-fg">
                          <div>{row.property}</div>
                          {row.note && (
                            <p className="mt-1 text-xs leading-relaxed text-muted">
                              {row.note}
                            </p>
                          )}
                        </td>
                        <td className="py-3 pr-4 align-top font-mono text-[13px] tabular-nums text-fg">
                          {row.value}
                        </td>
                        <td className="py-3 align-top font-mono text-xs text-muted">
                          {row.unit ?? '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Tool */}
            <div className="pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
                <h3 className="font-display text-2xl text-fg">
                  {project.materials.tool.name}
                </h3>
                <span className="font-mono text-xs text-muted">
                  {project.materials.tool.designation}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-fg-soft">
                {project.materials.tool.gradesNote}
              </p>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-rule font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                      <th className="py-2.5 pr-4 font-normal">Property</th>
                      <th className="py-2.5 pr-4 font-normal">Value</th>
                      <th className="py-2.5 font-normal">Unit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule/70">
                    {project.materials.tool.properties.map((row) => (
                      <tr key={row.property}>
                        <td className="py-3 pr-4 align-top text-fg">
                          <div>{row.property}</div>
                          {row.note && (
                            <p className="mt-1 text-xs leading-relaxed text-muted">
                              {row.note}
                            </p>
                          )}
                        </td>
                        <td className="py-3 pr-4 align-top font-mono text-[13px] tabular-nums text-fg">
                          {row.value}
                        </td>
                        <td className="py-3 align-top font-mono text-xs text-muted">
                          {row.unit ?? '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 04 — FEM Methodology & Governing Equations */}
      <ScrollReveal>
        <section id="methodology" className="grid gap-8 border-b border-rule py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs text-accent">04</span>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg">
              FEM Methodology
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              Selected formulation: <span className="text-fg">{project.methodology.formulationChoice}</span>
            </p>
          </div>

          <div className="space-y-10 lg:col-span-8 lg:pl-6">
            {/* Linear Workflow Strip */}
            <div className="border-y border-rule py-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                Chapter 3 Workflow (§3.1)
              </p>
              <ol className="mt-4 grid gap-3 sm:grid-cols-5">
                {project.methodology.workflowSteps.map((step, idx) => (
                  <li key={step} className="flex flex-col gap-1">
                    <span className="font-mono text-[10px] text-accent">0{idx + 1}</span>
                    <span className="text-xs leading-snug text-fg">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Modelling notes */}
            <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {project.methodology.modellingNotes.map((item) => (
                <div key={item.heading} className="border-t border-rule/70 pt-4">
                  <h3 className="font-display text-xl text-fg">{item.heading}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-soft">{item.detail}</p>
                </div>
              ))}
            </div>

            {/* Thermo-mechanical coupling */}
            <div className="border-t border-rule pt-8">
              <h3 className="font-display text-2xl text-fg">
                Coupled Thermo-Mechanical Analysis (§3.5.2)
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-soft">
                {project.methodology.thermoMechanical.summary}
              </p>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                    Heat Generation Sources
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm text-fg-soft">
                    {project.methodology.thermoMechanical.heatSources.map((source) => (
                      <li key={source} className="flex gap-2.5">
                        <span className="font-mono text-xs text-muted">—</span>
                        <span>{source}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                    Thermal Boundary Conditions
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm text-fg-soft">
                    {project.methodology.thermoMechanical.thermalBoundaries.map((boundary) => (
                      <li key={boundary} className="flex gap-2.5">
                        <span className="font-mono text-xs text-muted">—</span>
                        <span>{boundary}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Archard Wear Equation */}
            <div className="border border-rule bg-surface p-6 md:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                {project.methodology.wearModel.title}
              </p>
              <p className="mt-4 overflow-x-auto font-mono text-2xl tracking-wide text-fg sm:text-3xl">
                {project.methodology.wearModel.equation}
              </p>
              <p className="mt-1.5 text-xs text-muted">
                {project.methodology.wearModel.equationLabel}
              </p>
              <dl className="mt-6 grid gap-3 border-t border-rule pt-5 sm:grid-cols-2">
                {project.methodology.wearModel.variables.map((variable) => (
                  <div key={variable.symbol} className="flex gap-3 text-sm">
                    <dt className="w-8 shrink-0 font-mono text-accent">{variable.symbol}</dt>
                    <dd className="text-fg-soft">{variable.meaning}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-xs leading-relaxed text-muted">
                {project.methodology.wearModel.note}
              </p>
            </div>

            {/* Machining Parameter Ranges */}
            <div className="border-t border-rule pt-8">
              <h3 className="font-display text-2xl text-fg">
                Machining Parameter Ranges (§3.4)
              </h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-rule font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                      <th className="py-2.5 pr-4 font-normal">Parameter</th>
                      <th className="py-2.5 pr-4 font-normal">Symbol</th>
                      <th className="py-2.5 pr-4 font-normal">Study Range</th>
                      <th className="py-2.5 font-normal">Context</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule/70">
                    {project.machiningParameters.rows.map((row) => (
                      <tr key={row.parameter}>
                        <td className="py-3 pr-4 text-fg">{row.parameter}</td>
                        <td className="py-3 pr-4 font-mono text-xs text-muted">{row.symbol}</td>
                        <td className="py-3 pr-4 font-mono text-[13px] tabular-nums text-fg">
                          {row.range}
                        </td>
                        <td className="py-3 text-fg-soft">{row.context}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                {project.machiningParameters.note}
              </p>
            </div>

            {/* Post-Processing & Iteration */}
            <div className="grid gap-8 border-t border-rule pt-8 sm:grid-cols-2">
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                  Post-Processing Outputs (§3.6)
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-fg-soft">
                  {project.methodology.postProcessing.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="font-mono text-xs text-muted">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                  Model Refinement Loop (§3.8)
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-soft">
                  {project.methodology.iterationProtocol}
                </p>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 05 — Proposed Experimental Validation Setup & Software Identified */}
      <ScrollReveal>
        <section id="validation" className="grid gap-8 border-b border-rule py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs text-accent">05</span>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg">
              Proposed Validation Setup &amp; Software
            </h2>
          </div>

          <div className="space-y-10 lg:col-span-8 lg:pl-6">
            <div>
              <h3 className="font-display text-2xl text-fg">
                {project.validationSetupProposed.heading}
              </h3>
              <p className="mt-4 border border-rule bg-surface p-4 text-xs leading-relaxed text-fg-soft">
                {project.validationSetupProposed.framingNote}
              </p>

              <dl className="mt-6 divide-y divide-rule/70 border-y border-rule">
                {project.validationSetupProposed.items.map((item) => (
                  <div key={item.label} className="grid gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-mono text-xs text-muted">{item.label}</dt>
                    <dd className="text-sm text-fg sm:col-span-2">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="font-display text-2xl text-fg">
                Software Identified in Methodology (§3.9)
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {project.softwareIdentified.note}
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-rule font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                      <th className="py-2.5 pr-4 font-normal">Software Package</th>
                      <th className="py-2.5 font-normal">Purpose Listed in Report</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule/70">
                    {project.softwareIdentified.rows.map((row) => (
                      <tr key={row.software}>
                        <td className="py-3 pr-4 font-mono text-[13px] text-fg">{row.software}</td>
                        <td className="py-3 text-fg-soft">{row.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 06 — Reported Results & Methodological Transparency */}
      <ScrollReveal>
        <section id="results" className="grid gap-8 border-b border-rule py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs text-accent">06</span>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg">
              {project.reportedResults.heading}
            </h2>
            <p className="mt-5 border border-rule bg-surface p-4 text-xs leading-relaxed text-fg-soft">
              {project.reportedResults.methodologicalNote}
            </p>
          </div>

          <div className="space-y-10 lg:col-span-8 lg:pl-6">
            {/* Stress & Temperature */}
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-2xl text-fg">Stress Distribution (§4.1.1)</h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-fg-soft">
                  {project.reportedResults.stressSummary.map((line) => (
                    <li key={line} className="flex gap-2.5">
                      <span className="font-mono text-xs text-muted">—</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-2xl text-fg">Temperature &amp; Heat Partition (§4.1.2)</h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-fg-soft">
                  {project.reportedResults.temperatureSummary.map((line) => (
                    <li key={line} className="flex gap-2.5">
                      <span className="font-mono text-xs text-muted">—</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <dl className="mt-4 divide-y divide-rule/70 border-y border-rule text-xs">
                  {project.reportedResults.heatPartition.map((part) => (
                    <div key={part.sink} className="flex flex-wrap items-baseline justify-between gap-2 py-2">
                      <dt className="text-fg-soft">{part.sink}</dt>
                      <dd className="font-mono tabular-nums text-fg">{part.share}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Table 4.1 */}
            <div className="border-t border-rule pt-8">
              <p className="font-mono text-[11px] text-muted">
                {project.reportedResults.table41Caption}
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-rule font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                      <th className="py-2.5 pr-4 font-normal">Cutting Speed (m/min)</th>
                      <th className="py-2.5 pr-4 font-normal">Max Tool Temp (°C)</th>
                      <th className="py-2.5 font-normal">Heat Flux (W/mm²)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule/70 font-mono text-[13px] tabular-nums text-fg">
                    {project.reportedResults.table41.map((row) => (
                      <tr key={row.cuttingSpeed}>
                        <td className="py-3 pr-4">{row.cuttingSpeed}</td>
                        <td className="py-3 pr-4">{row.maxTemp}</td>
                        <td className="py-3">{row.heatFlux}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Chip Formation */}
            <div className="border-t border-rule pt-8">
              <h3 className="font-display text-2xl text-fg">Chip Formation Analysis (§4.1.3)</h3>
              <ul className="mt-4 grid gap-x-8 gap-y-2.5 text-sm text-fg-soft sm:grid-cols-2">
                {project.reportedResults.chipFormation.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="font-mono text-xs text-muted">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Parameter Impacts */}
            <div className="grid gap-8 border-t border-rule pt-8 sm:grid-cols-3">
              {project.reportedResults.parameterImpacts.map((block) => (
                <div key={block.heading}>
                  <h3 className="font-display text-xl text-fg">{block.heading}</h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-fg-soft">
                    {block.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="font-mono text-muted">—</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Cooling Conditions */}
            <div className="border-t border-rule pt-8">
              <h3 className="font-display text-2xl text-fg">
                Cooling Boundary Conditions (§4.2.4)
              </h3>
              <dl className="mt-4 divide-y divide-rule/70 border-y border-rule text-sm">
                {project.reportedResults.coolingComparison.map((item) => (
                  <div key={item.condition} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                    <dt className="text-fg">{item.condition}</dt>
                    <dd className="font-mono text-xs text-fg-soft">{item.reportedOutcome}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Reported Comparison & Error Sources */}
            <div className="border-t border-rule pt-8">
              <h3 className="font-display text-2xl text-fg">
                Reported FEM vs. Experimental Comparison (§4.3 &amp; §5.1)
              </h3>
              <div className="mt-4 grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                    Quantitative Comparison
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-fg-soft">
                    {project.reportedResults.validationComparison.quantitative.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="font-mono text-xs text-muted">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                    Qualitative Pattern Observations
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-fg-soft">
                    {project.reportedResults.validationComparison.qualitative.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="font-mono text-xs text-muted">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border border-rule bg-surface p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                  Reported Sources of Discrepancy (§4.3.3)
                </p>
                <dl className="mt-3 grid gap-3 sm:grid-cols-3">
                  {project.reportedResults.validationComparison.errorSources.map((src) => (
                    <div key={src.source}>
                      <dt className="text-xs text-fg-soft">{src.source}</dt>
                      <dd className="mt-1 font-mono text-sm tabular-nums text-fg">{src.impact}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Reported Optimisation & Empirical Equations */}
            <div className="grid gap-8 border-t border-rule pt-8 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-2xl text-fg">
                  Reported Optimum Combination (§4.4.1)
                </h3>
                <dl className="mt-4 divide-y divide-rule/70 border-y border-rule text-sm">
                  {project.reportedResults.optimisation.bestCase.map((entry) => (
                    <div key={entry.parameter} className="flex flex-wrap items-baseline justify-between gap-2 py-2.5">
                      <dt className="text-fg-soft">{entry.parameter}</dt>
                      <dd className="font-mono tabular-nums text-fg">{entry.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-sm text-fg">
                  {project.reportedResults.optimisation.outcome}
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-muted">
                  {project.reportedResults.optimisation.tradeOffs.map((t) => (
                    <li key={t}>— {t}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-2xl text-fg">
                  Reported Empirical Equations (§4.5.1)
                </h3>
                <div className="mt-4 space-y-4">
                  {project.reportedResults.empiricalEquations.map((eq) => (
                    <div key={eq.label} className="border-t border-rule/70 pt-3">
                      <p className="font-mono text-[10px] text-muted">{eq.label}</p>
                      <p className="mt-1.5 overflow-x-auto font-mono text-base text-fg">{eq.equation}</p>
                    </div>
                  ))}
                </div>
                <ul className="mt-5 space-y-2 border-t border-rule pt-4 text-xs leading-relaxed text-fg-soft">
                  {project.reportedResults.chapter5Highlights.map((note) => (
                    <li key={note}>— {note}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 07 — Original Figures from Submitted Report */}
      <ScrollReveal>
        <section id="figures" className="border-b border-rule py-14">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
            <div>
              <span className="font-mono text-xs text-accent">07</span>
              <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                Figures from the Submitted Report
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-muted">
              Extracted directly from Tuhin Das’s submitted 56-page B.Tech PDF report. No synthetic images or newly generated FEM contours are used. Click any plate to inspect full resolution.
            </p>
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {project.figures.map((fig) => (
              <figure key={fig.id} className="flex flex-col border-b border-rule pb-8">
                <button
                  type="button"
                  onClick={() => setLightboxFigure(fig)}
                  className="group relative block overflow-hidden border border-rule bg-[#FAF8F4] p-3 text-left transition-colors hover:border-accent"
                  aria-label={`Inspect ${fig.figureNumber}: ${fig.title}`}
                >
                  <img
                    src={fig.src}
                    alt={fig.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="mx-auto max-h-80 w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 border border-[#DED7CC] bg-[#FAF8F4]/95 px-2 py-1 font-mono text-[10px] text-[#292622] opacity-85 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    Inspect
                  </span>
                </button>

                <figcaption className="mt-4 flex flex-1 flex-col">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-[11px]">
                    <span className="font-mono text-accent">
                      {fig.figureNumber} · {fig.reportPage}
                    </span>
                    <span className="font-mono text-[10px] text-muted">
                      {fig.classification}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl text-fg">{fig.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-fg-soft">{fig.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* 08 — Mechanical Engineering Insights */}
      <ScrollReveal>
        <section id="insights" className="grid gap-8 border-b border-rule py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs text-accent">08</span>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg">
              Engineering Insights
            </h2>
          </div>

          <div className="lg:col-span-8 lg:pl-6">
            <p className="max-w-2xl font-reading text-xl leading-relaxed text-fg">
              {project.engineeringInsights.intro}
            </p>
            <div className="mt-8 divide-y divide-rule border-y border-rule">
              {project.engineeringInsights.connections.map((item) => (
                <article key={item.domain} className="grid gap-2 py-5 sm:grid-cols-3 sm:gap-6">
                  <h3 className="font-display text-xl text-fg">{item.domain}</h3>
                  <p className="text-sm leading-relaxed text-fg-soft sm:col-span-2">
                    {item.insight}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 09 — Limitations & Future Directions */}
      <ScrollReveal>
        <section id="limitations" className="grid gap-8 border-b border-rule py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs text-accent">09</span>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg">
              Limitations &amp; Future Work
            </h2>
          </div>

          <div className="space-y-10 lg:col-span-8 lg:pl-6">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                Acknowledged Limitations (Ch. 5, §5.3)
              </h3>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                {project.limitations.map((item) => (
                  <div key={item.title} className="border-t border-rule/70 pt-4">
                    <h4 className="font-display text-xl text-fg">{item.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-soft">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-rule pt-8">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                Future Research Directions — Not Completed Work (Ch. 5, §5.4)
              </h3>
              <div className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {project.futureDirections.map((group) => (
                  <div key={group.title}>
                    <h4 className="font-display text-xl text-fg">{group.title}</h4>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-fg-soft">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="font-mono text-muted">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 10 — Chapter 6 Bibliography (Collapsible) */}
      <section id="references" className="py-14">
        <button
          type="button"
          onClick={() => setReferencesOpen((prev) => !prev)}
          aria-expanded={referencesOpen}
          className="flex w-full items-center justify-between gap-4 border-y border-rule py-6 text-left transition-colors hover:border-accent"
        >
          <div>
            <span className="font-mono text-xs text-accent">10</span>
            <h2 className="mt-1 font-display text-3xl font-normal text-fg">
              References (Chapter 6 · {project.references.length} Entries)
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
            {referencesOpen ? 'Collapse' : 'Expand'}
            {referencesOpen ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </span>
        </button>

        {referencesOpen && (
          <ol className="divide-y divide-rule/70 border-b border-rule">
            {project.references.map((ref) => (
              <li
                key={ref.number}
                className="grid gap-1 py-4 text-sm leading-relaxed text-fg-soft sm:grid-cols-[2.5rem_1fr]"
              >
                <span className="font-mono text-xs tabular-nums text-muted">
                  [{ref.number}]
                </span>
                <div>
                  <span>{ref.citation}</span>
                  {ref.doi && (
                    <>
                      {' '}
                      <a
                        href={ref.doi}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 font-mono text-[11px] text-accent underline decoration-rule underline-offset-4 hover:decoration-accent"
                      >
                        <span>DOI</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}

        {/* Footer Return Link */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-8">
          <a
            href="/engineering"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('/engineering');
            }}
            className="inline-flex items-center gap-2 text-sm text-fg transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Engineering Archive</span>
          </a>
          <p className="font-mono text-[11px] text-muted">
            B.Tech Final-Year Report · June 2025 · MAKAUT
          </p>
        </div>
      </section>

      {/* Figure Inspection Lightbox */}
      {lightboxFigure && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxFigure.figureNumber}: ${lightboxFigure.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 md:p-8"
          onClick={() => setLightboxFigure(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-rule bg-surface p-6 text-fg md:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
              <div>
                <p className="font-mono text-xs text-accent">
                  {lightboxFigure.figureNumber} · {lightboxFigure.reportPage}
                </p>
                <h3 className="mt-1 font-display text-2xl text-fg">
                  {lightboxFigure.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxFigure(null)}
                className="flex h-11 w-11 shrink-0 items-center justify-center text-muted transition-colors hover:text-fg"
                aria-label="Close figure view"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 border border-rule bg-[#FAF8F4] p-4">
              <img
                src={lightboxFigure.src}
                alt={lightboxFigure.alt}
                decoding="async"
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[62vh] w-full object-contain"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono text-[10px] text-muted">
                {lightboxFigure.classification}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-fg-soft">
              {lightboxFigure.caption}
            </p>
          </div>
        </div>
      )}
      </div>

      <ChapterPager currentId="engineering" onNavigate={onNavigate} />
    </div>
  );
}
