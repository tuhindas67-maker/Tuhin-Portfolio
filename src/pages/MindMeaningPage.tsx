import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { ChapterPager } from '../components/ChapterPager';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  BARNUM_FEATURE,
  COGNITIVE_BIASES,
  HISTORY_ARCHAEOLOGY,
  JAPANESE_CONCEPTS,
  LITERATURE_INFLUENCES,
  PHILOSOPHY_CROSS_REFS,
  PHYSICS_COSMOLOGY_TIME,
  PSYCHOLOGY_COGNITIVE_SCIENCE,
  RELATIONSHIP_NARRATIVES,
  SOCIETY_POWER_BELONGING,
  type ArchiveEntry,
} from '../content/intellectualArchive';
import { PHILOSOPHY_ESSAYS, PSYCHOLOGY_PHILOSOPHY } from '../content/psychology';
import { PUBLISHED_BOOKS } from '../content/publications';
import { ENGLISH_QUOTATIONS } from '../content/quotations';

interface MindMeaningPageProps {
  onNavigate?: (path: string) => void;
}

const ARCHIVE_JUMP_LINKS = [
  { id: 'collection-psychology', label: 'A · Psychology' },
  { id: 'collection-biases', label: 'B · Biases & Systems' },
  { id: 'collection-philosophy', label: 'C · Philosophy' },
  { id: 'society-power-belonging', label: 'Power & Belonging' },
  { id: 'collection-physics-time', label: 'D · Physics & Time' },
  { id: 'collection-history', label: 'E · History' },
  { id: 'collection-culture', label: 'F · Japanese Concepts' },
  { id: 'collection-literature', label: 'G · Literature' },
  { id: 'collection-narratives', label: 'H · Narratives' },
  { id: 'essays-reflections', label: 'Essays' },
];

function ExpandableEntryRow({
  entry,
  open,
  onToggle,
  onLinkClick,
}: {
  entry: ArchiveEntry;
  open: boolean;
  onToggle: () => void;
  onLinkClick: (event: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  return (
    <div id={entry.id} className="scroll-mt-32 border-b border-rule last:border-b-0">
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex min-h-[68px] w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:text-accent sm:items-center"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] tracking-[0.08em] text-muted">
            <span className="text-accent">{entry.status}</span>
          </div>
          <h3 className="mt-1.5 font-display text-2xl font-normal text-fg sm:text-[1.75rem]">
            {entry.title}
          </h3>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-fg-soft">
            {entry.summary}
          </p>
        </div>
        <ChevronDown
          className={`mt-1 h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
            open ? 'rotate-180 text-accent' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <div className="accordion-shell" data-open={open ? 'true' : 'false'}>
        <div className="accordion-inner">
          <div className="max-w-2xl space-y-3 pb-6 text-sm leading-relaxed text-fg-soft">
            <p>{entry.detail}</p>
            {entry.limitation && (
              <p className="border-t border-rule pt-3 text-xs leading-relaxed text-muted">
                <span className="font-mono text-fg">Scope &amp; limit:</span>{' '}
                {entry.limitation}
              </p>
            )}
            {entry.crossRef && (
              <a
                href={entry.crossRef.href}
                onClick={(event) => onLinkClick(event, entry.crossRef!.href)}
                className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-[11px] text-accent underline decoration-rule underline-offset-4 transition-colors hover:decoration-accent"
              >
                <span>Related: {entry.crossRef.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function MindMeaningPage({ onNavigate }: MindMeaningPageProps) {
  const camus = ENGLISH_QUOTATIONS[0];
  const [openPsychId, setOpenPsychId] = useState<string | null>('dunning-kruger-effect');
  const [openBiasId, setOpenBiasId] = useState<string | null>('occams-razor');
  const poeRelatedBook = PUBLISHED_BOOKS.find(
    (book) => book.slug === LITERATURE_INFLUENCES.entry.relatedBookSlug,
  );

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (href.startsWith('#')) {
      event.preventDefault();
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    if (onNavigate && href.startsWith('/')) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <div>
      {/* Monumental Epigraph Broadsheet Opening */}
      <section className="border-b border-rule bg-surface">
        <div className="mx-auto max-w-[1440px] px-5 pb-14 pt-12 sm:px-8 md:pb-20 md:pt-18 lg:px-14">
          <div className="exhibit-rise flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-muted">
            <span className="flex items-center gap-3">
              <span className="text-accent">06</span>
              <span aria-hidden="true" className="inline-block h-px w-6 bg-accent-rose" />
              <span>The Inner Index · Intellectual Archive</span>
            </span>
            <span className="max-w-md text-[11px] leading-relaxed lg:text-right">
              {PSYCHOLOGY_PHILOSOPHY.note}
            </span>
          </div>

          <h1 className="exhibit-rise-2 mt-6 max-w-4xl font-display text-4xl font-normal leading-[1.06] tracking-tight text-fg sm:text-5xl lg:text-[4.25rem]">
            {PSYCHOLOGY_PHILOSOPHY.title}
          </h1>

          <p className="exhibit-rise-3 mt-5 max-w-2xl font-reading text-xl leading-relaxed text-fg-soft md:text-[1.375rem]">
            {PSYCHOLOGY_PHILOSOPHY.subtitle}
          </p>

          <figure className="mt-12 border-t border-rule pt-9">
            <blockquote className="font-display text-3xl italic leading-snug text-fg sm:text-4xl lg:text-5xl">
              “{camus.text}”
            </blockquote>
            <figcaption className="mt-4 font-mono text-xs tracking-[0.12em] text-muted">
              — {camus.attribution}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Sticky Collection Jump Rail */}
      <nav
        aria-label="Intellectual archive collections"
        className="sticky top-[60px] z-30 border-b border-rule bg-bg/95 backdrop-blur-sm lg:top-16"
      >
        <div className="no-scrollbar mx-auto flex max-w-[1440px] gap-x-5 gap-y-2 overflow-x-auto px-5 py-3 sm:px-8 lg:flex-wrap lg:px-14">
          {ARCHIVE_JUMP_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => handleLinkClick(event, `#${item.id}`)}
              className="shrink-0 whitespace-nowrap font-mono text-[11px] text-muted transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Quiet Opening Prose + 3-Column Orientation Triad */}
      <section className="border-b border-rule bg-bg py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="max-w-3xl space-y-6">
            {PSYCHOLOGY_PHILOSOPHY.intro.map((paragraph, idx) => (
              <p
                key={paragraph}
                className={
                  idx === 0 ? 'literary-prose literary-dropcap' : 'literary-prose-soft'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-14 grid divide-y divide-rule border-t border-rule md:grid-cols-3 md:divide-x md:divide-y-0">
            {PSYCHOLOGY_PHILOSOPHY.coordinates.map((coord, idx) => (
              <div
                key={coord.label}
                className={`py-8 md:py-7 ${
                  idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
                }`}
              >
                <span className="font-mono text-[10.5px] tabular-nums text-accent">
                  0{idx + 1}
                </span>
                <h2 className="mt-2 font-display text-3xl font-normal text-fg">
                  {coord.label}
                </h2>
                <p className="mt-3 font-reading text-lg leading-relaxed text-fg-soft">
                  {coord.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A. PSYCHOLOGY & COGNITIVE SCIENCE */}
      <ScrollReveal>
        <section
          id={PSYCHOLOGY_COGNITIVE_SCIENCE.id}
          className="scroll-mt-28 border-b border-rule bg-bg py-16 md:py-24"
        >
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
            <div className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
              <p className="font-mono text-xs text-accent">
                Collection {PSYCHOLOGY_COGNITIVE_SCIENCE.code}
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                {PSYCHOLOGY_COGNITIVE_SCIENCE.title}
              </h2>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                {PSYCHOLOGY_COGNITIVE_SCIENCE.disclaimer}
              </p>

              <div className="mt-8 border-t border-rule pt-6">
                <p className="mb-3 font-mono text-[10.5px] tracking-[0.14em] text-muted">
                  Ongoing Areas of Inquiry
                </p>
                <ul className="space-y-2 text-sm text-fg-soft">
                  {PSYCHOLOGY_PHILOSOPHY.themes.psychology.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="font-mono text-xs text-muted">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-y border-rule lg:col-span-8 lg:pl-6">
              {PSYCHOLOGY_COGNITIVE_SCIENCE.entries.map((entry) => (
                <ExpandableEntryRow
                  key={entry.id}
                  entry={entry}
                  open={openPsychId === entry.id}
                  onToggle={() =>
                    setOpenPsychId((prev) => (prev === entry.id ? null : entry.id))
                  }
                  onLinkClick={handleLinkClick}
                />
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* B. COGNITIVE BIASES, HEURISTICS & SYSTEMS (BARNUM FEATURE) */}
      <ScrollReveal>
        <section
          id={COGNITIVE_BIASES.id}
          className="scroll-mt-28 border-b border-rule bg-surface-alt py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-mono text-xs text-accent">
                  Collection {COGNITIVE_BIASES.code}
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                  {COGNITIVE_BIASES.title}
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-muted">
                {COGNITIVE_BIASES.intro}
              </p>
            </div>

            {/* Prominent Barnum / Forer Effect Feature */}
            <article
              id={BARNUM_FEATURE.id}
              className="scroll-mt-32 border border-rule bg-surface p-7 sm:p-10 md:p-12"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-5 font-mono text-[11px] text-muted">
                <span className="text-accent">
                  Anchor Entry · {BARNUM_FEATURE.status}
                </span>
                <span>{BARNUM_FEATURE.originNote}</span>
              </div>

              <h3 className="mt-6 font-display text-3xl font-normal text-fg sm:text-4xl">
                {BARNUM_FEATURE.title}
              </h3>
              <p className="mt-4 max-w-3xl font-reading text-xl leading-relaxed text-fg-soft">
                {BARNUM_FEATURE.lead}
              </p>

              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                {BARNUM_FEATURE.points.map((pt) => (
                  <div key={pt.heading} className="border-t border-rule pt-4">
                    <h4 className="font-display text-xl text-fg">{pt.heading}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-fg-soft">
                      {pt.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 grid gap-6 border-t border-rule pt-8 md:grid-cols-2">
                <div className="bg-bg/80 p-5">
                  <p className="font-mono text-[10.5px] tracking-[0.14em] text-accent">
                    What this phenomenon can establish
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-fg">
                    {BARNUM_FEATURE.canEstablish}
                  </p>
                </div>
                <div className="bg-surface-alt p-5">
                  <p className="font-mono text-[10.5px] tracking-[0.14em] text-muted">
                    What it cannot establish alone
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-fg-soft">
                    {BARNUM_FEATURE.cannotEstablish}
                  </p>
                </div>
              </div>
            </article>

            {/* Remaining Heuristics & Systems Ledger */}
            <div className="mt-12 border-y border-rule bg-bg px-6 sm:px-8">
              {COGNITIVE_BIASES.entries.map((entry) => (
                <ExpandableEntryRow
                  key={entry.id}
                  entry={entry}
                  open={openBiasId === entry.id}
                  onToggle={() =>
                    setOpenBiasId((prev) => (prev === entry.id ? null : entry.id))
                  }
                  onLinkClick={handleLinkClick}
                />
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* C. PHILOSOPHY & EPISTEMOLOGY */}
      <ScrollReveal>
        <section
          id="collection-philosophy"
          className="scroll-mt-28 border-b border-rule bg-bg py-16 md:py-24"
        >
          <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 md:grid-cols-2 lg:px-14">
            <div>
              <p className="font-mono text-xs text-accent">Collection C</p>
              <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                Philosophy &amp; Epistemology
              </h2>
              <ul className="mt-8 divide-y divide-rule border-y border-rule text-base text-fg">
                {PSYCHOLOGY_PHILOSOPHY.themes.philosophy.map((item) => (
                  <li key={item} className="flex items-center gap-3 py-3.5">
                    <span className="font-mono text-xs text-accent">—</span>
                    <span className="font-reading text-xl text-fg-soft">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs text-muted">Cross-References</p>
              <h3 className="mt-2 font-display text-3xl font-normal text-fg">
                Related Concepts Across the Archive
              </h3>
              <ul className="mt-8 divide-y divide-rule border-y border-rule">
                {PHILOSOPHY_CROSS_REFS.map((ref) => (
                  <li key={ref.label}>
                    <a
                      href={ref.href}
                      onClick={(event) => handleLinkClick(event, ref.href)}
                      className="group flex items-start justify-between gap-4 py-4 transition-colors hover:text-accent"
                    >
                      <div>
                        <span className="block font-display text-2xl text-fg transition-colors group-hover:text-accent">
                          {ref.label}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-muted">
                          {ref.note}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-muted group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* SOCIETY, POWER & BELONGING — Completed Standalone Editorial Essay */}
      <ScrollReveal>
        <section
          id={SOCIETY_POWER_BELONGING.id}
          className="polarity-inverted scroll-mt-28 border-b border-bg/15 bg-fg py-16 text-bg md:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <article className="mx-auto max-w-[65ch]">
              <header className="border-b border-bg/20 pb-10 text-center">
                <p className="font-mono text-xs tracking-[0.14em] text-bg/70">
                  {SOCIETY_POWER_BELONGING.sectionLabel} · {SOCIETY_POWER_BELONGING.title}
                </p>
                <h2 className="mt-5 font-display text-3xl font-normal leading-tight tracking-tight sm:text-4xl md:text-5xl">
                  {SOCIETY_POWER_BELONGING.essayTitle}
                </h2>
                <p className="mt-3 font-reading text-xl italic leading-relaxed text-bg/80">
                  {SOCIETY_POWER_BELONGING.essaySubtitle}
                </p>
                <div
                  aria-hidden="true"
                  className="mx-auto mt-7 h-px w-12 bg-bg/35"
                />
              </header>

              <div className="mt-12 space-y-6 font-reading text-[1.1875rem] leading-[1.82] text-bg/90">
                {SOCIETY_POWER_BELONGING.paragraphs.map((paragraph, idx) => (
                  <p key={`${SOCIETY_POWER_BELONGING.id}-${idx}`}>{paragraph}</p>
                ))}
              </div>
            </article>
          </div>
        </section>
      </ScrollReveal>

      {/* D. PHYSICS, COSMOLOGY & THE NATURE OF TIME */}
      <ScrollReveal>
        <section
          id={PHYSICS_COSMOLOGY_TIME.id}
          className="drafting-grid scroll-mt-28 border-b border-rule bg-surface py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-mono text-xs text-accent">
                  Collection {PHYSICS_COSMOLOGY_TIME.code}
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                  {PHYSICS_COSMOLOGY_TIME.title}
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-muted">
                {PHYSICS_COSMOLOGY_TIME.intro}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PHYSICS_COSMOLOGY_TIME.entries.map((entry) => (
                <article
                  key={entry.id}
                  id={entry.id}
                  className="flex flex-col justify-between border border-rule bg-bg p-6 sm:p-7"
                >
                  <div>
                    <p className="font-mono text-[10.5px] text-accent">
                      {entry.status}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-normal text-fg">
                      {entry.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-fg-soft">
                      {entry.summary}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-muted">
                      {entry.detail}
                    </p>
                  </div>
                  {(entry.limitation || entry.crossRef) && (
                    <div className="mt-5 border-t border-rule pt-3 text-xs text-muted">
                      {entry.limitation && <p>{entry.limitation}</p>}
                      {entry.crossRef && (
                        <a
                          href={entry.crossRef.href}
                          onClick={(event) => handleLinkClick(event, entry.crossRef!.href)}
                          className="mt-2 inline-flex min-h-[36px] items-center gap-1 font-mono text-[11px] text-accent underline decoration-rule underline-offset-4 hover:decoration-accent"
                        >
                          <span>{entry.crossRef.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>

            {/* Clausius–Clapeyron Cross-Reference Strip */}
            <div className="mt-8 flex flex-col justify-between gap-6 border border-rule bg-surface-alt p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="font-mono text-[10.5px] text-muted">
                  Primary Home: Engineering → Thermodynamics
                </p>
                <h3 className="mt-1.5 font-display text-2xl text-fg">
                  {PHYSICS_COSMOLOGY_TIME.clausiusCrossRef.title}
                </h3>
                <p className="mt-2 max-w-xl text-xs leading-relaxed text-fg-soft">
                  {PHYSICS_COSMOLOGY_TIME.clausiusCrossRef.note}
                </p>
              </div>
              <div className="shrink-0 sm:text-right">
                <p className="font-mono text-sm text-fg">
                  {PHYSICS_COSMOLOGY_TIME.clausiusCrossRef.equation}
                </p>
                <a
                  href={PHYSICS_COSMOLOGY_TIME.clausiusCrossRef.href}
                  onClick={(event) =>
                    handleLinkClick(event, PHYSICS_COSMOLOGY_TIME.clausiusCrossRef.href)
                  }
                  className="mt-2 inline-flex min-h-[36px] items-center gap-1 font-mono text-[11px] text-accent underline decoration-accent underline-offset-4"
                >
                  <span>View in Thermodynamics</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* E. HISTORY & ARCHAEOLOGY */}
      <ScrollReveal>
        <section
          id={HISTORY_ARCHAEOLOGY.id}
          className="scroll-mt-28 border-b border-rule bg-bg py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-accent">
                  Collection {HISTORY_ARCHAEOLOGY.code} · {HISTORY_ARCHAEOLOGY.entry.status}
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                  {HISTORY_ARCHAEOLOGY.title}
                </h2>
                <h3 className="mt-6 font-display text-2xl text-fg">
                  {HISTORY_ARCHAEOLOGY.entry.title}
                </h3>
                <p className="mt-2 font-reading text-lg italic text-muted">
                  {HISTORY_ARCHAEOLOGY.entry.subtitle}
                </p>
              </div>

              <div className="divide-y divide-rule border-y border-rule lg:col-span-8">
                {HISTORY_ARCHAEOLOGY.entry.layers.map((layer) => (
                  <div
                    key={layer.label}
                    className="grid gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
                  >
                    <p className="font-mono text-[11px] text-accent sm:col-span-4">
                      {layer.label}
                    </p>
                    <p className="text-sm leading-relaxed text-fg-soft sm:col-span-8">
                      {layer.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* F. LANGUAGE, CULTURE & JAPANESE CONCEPTS */}
      <ScrollReveal>
        <section
          id={JAPANESE_CONCEPTS.id}
          className="scroll-mt-28 border-b border-rule bg-surface py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-mono text-xs text-accent">
                  Collection {JAPANESE_CONCEPTS.code} · Reading Note
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                  {JAPANESE_CONCEPTS.title}
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-muted">
                {JAPANESE_CONCEPTS.note}
              </p>
            </div>

            <div className="grid border-y border-rule md:grid-cols-2">
              {JAPANESE_CONCEPTS.concepts.map((concept, idx) => (
                <article
                  key={concept.id}
                  className={`p-7 sm:p-9 ${
                    idx % 2 === 0 ? 'md:border-r md:border-rule' : ''
                  } ${idx < 2 ? 'border-b border-rule' : idx === 2 ? 'border-b border-rule md:border-b-0' : ''}`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-3xl font-normal text-fg">
                      {concept.term}
                    </h3>
                    <span className="font-sans text-lg text-muted">
                      {concept.script}
                    </span>
                  </div>
                  <p className="mt-2 font-reading text-lg italic text-accent">
                    {concept.gloss}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-fg-soft">
                    {concept.context}
                  </p>
                  <p className="mt-3 border-t border-rule pt-3 text-xs leading-relaxed text-muted">
                    {concept.nuance}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* G. LITERATURE & PERSONAL INFLUENCES — Complete Literary Essay */}
      <ScrollReveal>
        <section
          id={LITERATURE_INFLUENCES.id}
          className="scroll-mt-28 border-b border-rule bg-surface py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <header className="flex flex-wrap items-end justify-between gap-6 border-b border-rule pb-8">
              <div>
                <p className="font-mono text-xs text-accent">
                  Collection {LITERATURE_INFLUENCES.code} · {LITERATURE_INFLUENCES.entry.category}
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-5xl">
                  {LITERATURE_INFLUENCES.title}
                </h2>
              </div>
            </header>

            <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
              {/* Main Reading Column: Complete Poe Essay */}
              <article className="max-w-[65ch] lg:col-span-8">
                <h3 className="font-display text-3xl font-normal italic leading-snug text-fg sm:text-4xl">
                  {LITERATURE_INFLUENCES.entry.title}
                </h3>
                <p className="mt-3 font-reading text-xl leading-relaxed text-fg-soft">
                  {LITERATURE_INFLUENCES.entry.subtitle}
                </p>

                <div aria-hidden="true" className="my-7 h-px w-14 bg-accent-rose" />

                <div className="space-y-6 font-reading text-[1.1875rem] leading-[1.82] text-fg-soft">
                  {LITERATURE_INFLUENCES.entry.openingParagraphs.map((paragraph, idx) => (
                    <p key={`poe-open-${idx}`}>{paragraph}</p>
                  ))}

                  <ul className="divide-y divide-rule border-y border-rule">
                    {LITERATURE_INFLUENCES.entry.dupinStories.map((story) => (
                      <li
                        key={story.title}
                        className="flex items-baseline justify-between gap-4 py-3.5"
                      >
                        <span className="font-reading text-xl italic text-fg">
                          {story.title}
                        </span>
                        <span className="shrink-0 font-mono text-xs tabular-nums text-muted">
                          {story.year}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {LITERATURE_INFLUENCES.entry.closingParagraphs.map((paragraph, idx) => (
                    <p key={`poe-close-${idx}`}>{paragraph}</p>
                  ))}
                </div>
              </article>

              {/* Quiet Related Book Slip: ১৮.৯ হার্জ */}
              {poeRelatedBook && (
                <aside className="border border-rule bg-bg p-7 sm:p-8 lg:sticky lg:top-28 lg:col-span-4">
                  <p className="font-mono text-[10.5px] tracking-[0.14em] text-accent">
                    Related Published Work
                  </p>
                  <h4 className="mt-3 font-bengali text-3xl font-medium text-fg">
                    {poeRelatedBook.title}
                  </h4>
                  <p className="mt-1 font-bengali text-base text-fg-soft">
                    {poeRelatedBook.subtitle}
                  </p>
                  <p className="mt-3 font-mono text-[11px] text-muted">
                    {poeRelatedBook.genres.join(' · ')}
                  </p>
                  <a
                    href={`/writing/books/${poeRelatedBook.slug}`}
                    onClick={(event) =>
                      handleLinkClick(event, `/writing/books/${poeRelatedBook.slug}`)
                    }
                    className="mt-5 inline-flex min-h-[36px] items-center gap-1.5 font-mono text-[11px] text-accent underline decoration-rule underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    <span>View book entry</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </aside>
              )}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* H. RELATIONSHIP NARRATIVES & BELIEF */}
      <ScrollReveal>
        <section
          id={RELATIONSHIP_NARRATIVES.id}
          className="scroll-mt-28 border-b border-rule bg-surface-alt py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs text-muted">
                  Collection {RELATIONSHIP_NARRATIVES.code} · {RELATIONSHIP_NARRATIVES.entry.status}
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                  {RELATIONSHIP_NARRATIVES.title}
                </h2>
                <p className="mt-3 max-w-md text-xs leading-relaxed text-muted">
                  {RELATIONSHIP_NARRATIVES.disclaimer}
                </p>
                <h3 className="mt-8 font-display text-3xl font-normal text-fg">
                  {RELATIONSHIP_NARRATIVES.entry.title}
                </h3>
                <p className="mt-3 font-reading text-lg leading-relaxed text-fg-soft">
                  {RELATIONSHIP_NARRATIVES.entry.summary}
                </p>
              </div>

              <div className="border-y border-rule bg-bg px-6 sm:px-8 lg:col-span-7">
                <dl className="divide-y divide-rule">
                  {RELATIONSHIP_NARRATIVES.entry.points.map((pt) => (
                    <div key={pt.label} className="py-5">
                      <dt className="font-mono text-[11px] text-accent">
                        {pt.label}
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-fg-soft">
                        {pt.body}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ESSAYS & REFLECTIONS — Distraction-Free Personal Reflection (English) */}
      {PHILOSOPHY_ESSAYS.length > 0 && (
        <section
          id="essays-reflections"
          className="scroll-mt-24 bg-bg py-20 md:py-28"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <p className="mb-12 text-center font-mono text-xs tracking-[0.16em] text-muted">
              Essays &amp; Reflections · Personal Reflection
            </p>

            <div className="space-y-20">
              {PHILOSOPHY_ESSAYS.map((essay) => (
                <article
                  key={essay.slug}
                  id={essay.slug}
                  className="mx-auto max-w-[65ch] scroll-mt-28"
                >
                  <header className="border-b border-rule pb-10 text-center">
                    <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-muted">
                      <span>{essay.category ?? 'Essays & Reflections'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{essay.date}</span>
                      {essay.language && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{essay.language}</span>
                        </>
                      )}
                    </div>

                    <h2 className="mt-5 font-display text-3xl font-normal leading-tight text-fg sm:text-4xl md:text-5xl">
                      {essay.displayTitle ?? essay.title}
                    </h2>

                    <p className="mt-3 font-reading text-xl italic text-fg-soft">
                      {essay.displaySubtitle ?? essay.subtitle}
                    </p>

                    {essay.descriptor && (
                      <p className="mx-auto mt-5 max-w-xl text-xs leading-relaxed text-muted">
                        {essay.descriptor}
                      </p>
                    )}

                    <div
                      aria-hidden="true"
                      className="mx-auto mt-7 h-px w-12 bg-accent-rose"
                    />
                  </header>

                  <div className="mt-12 space-y-6">
                    {essay.body.map((paragraph, idx) => (
                      <p
                        key={`${essay.slug}-${idx}`}
                        className="font-reading text-[1.1875rem] leading-[1.82] text-fg-soft"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {essay.signature && (
                      <p
                        className={`pt-6 text-right text-muted ${
                          essay.language === 'Bengali'
                            ? 'font-bengali text-sm'
                            : 'font-mono text-xs'
                        }`}
                      >
                        {essay.signature}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <ChapterPager currentId="mind-meaning-absurd" onNavigate={onNavigate} />
    </div>
  );
}
