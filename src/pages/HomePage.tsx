import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ARCHIVE_COORDINATES, ArchiveIndex } from '../components/ArchiveIndex';
import { HeroFlowLine, OlfactoryDiagram, TypographicBookCover } from '../components/FlowMotif';
import { ScrollReveal } from '../components/ScrollReveal';
import { ATELIER } from '../content/atelier';
import { IDENTITY } from '../content/identity';
import { PUBLISHED_BOOKS } from '../content/publications';
import { ENGINEERING_PROJECTS } from '../data/projects';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const FEM_CONTACT_PLATES = [
  {
    src: '/images/projects/fem-cbn/fig-3-3-thermo-mechanical.webp',
    label: 'Fig. 3.3',
    alt: 'Coupled thermo-mechanical analysis figure from B.Tech report',
  },
  {
    src: '/images/projects/fem-cbn/fig-3-4-archard-wear.webp',
    label: 'Fig. 3.4',
    alt: 'Archard wear formulation diagram from B.Tech report',
  },
  {
    src: '/images/projects/fem-cbn/fig-3-5-stress-strain.webp',
    label: 'Fig. 3.5',
    alt: 'Stress-strain contour figure from B.Tech report',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredProject = ENGINEERING_PROJECTS[0];
  const [activeTier, setActiveTier] = useState<number>(1);

  const jumpToCoordinates = () => {
    const el = document.getElementById('coordinates');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="overflow-x-clip">
      {/* ================================================================
          MOVEMENT I: FULL-BLEED ASYMMETRIC BROADSHEET OPENING
          ================================================================ */}
      <section className="relative border-b border-rule">
        <div className="grid lg:grid-cols-12">
          {/* Left Poster Column */}
          <div className="relative flex flex-col justify-between px-5 pb-12 pt-12 sm:px-8 md:pt-16 lg:col-span-7 lg:min-h-[calc(100vh-4rem)] lg:pb-12 lg:pl-14 lg:pr-12">
            <div className="exhibit-rise flex items-center justify-between gap-4">
              <p className="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-muted">
                <span aria-hidden="true" className="inline-block h-px w-8 bg-accent/80" />
                <span>{IDENTITY.name}</span>
              </p>
              <span className="hidden font-mono text-[10.5px] tracking-[0.14em] text-muted sm:inline">
                00 · The Opening
              </span>
            </div>

            <div className="exhibit-rise-2 my-12 lg:my-auto lg:py-12">
              <h1 className="font-display text-4xl font-normal leading-[1.04] tracking-tight text-fg sm:text-5xl lg:text-[4.5rem]">
                <span className="block italic">A Flowing</span>
                <span className="block sm:pl-12 lg:pl-16">
                  Absurdist.{' '}
                  <span aria-hidden="true" className="align-middle text-[0.55em] opacity-90">
                    {IDENTITY.leaf}
                  </span>
                </span>
              </h1>

              <p className="mt-8 max-w-xl font-reading text-xl leading-relaxed text-fg-soft sm:text-2xl sm:pl-12 lg:pl-16">
                {IDENTITY.tagline}
              </p>

              <p className="mt-4 text-xs tracking-wide text-muted sm:pl-12 sm:text-sm lg:pl-16">
                {IDENTITY.personalSignature}
              </p>
            </div>

            <div className="exhibit-rise-3 flex flex-wrap items-center justify-between gap-5 border-t border-rule pt-6">
              <p className="font-reading text-lg italic text-fg-soft">
                “{IDENTITY.epigraph.quote}”{' '}
                <span className="text-sm not-italic text-muted">
                  — {IDENTITY.epigraph.author}.
                </span>
              </p>

              <a
                href="/about"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('/about');
                }}
                className="group inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap text-sm text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
              >
                <span>Read biography</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Tonal Specimen Column (Full-Bleed Edge) */}
          <div className="flex flex-col justify-between border-t border-rule bg-surface-alt px-5 py-12 sm:px-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:px-12 lg:py-16">
            <div className="exhibit-rise flex items-center justify-between font-mono text-[10.5px] tracking-[0.16em] text-muted">
              <span>Opening Fragment</span>
              <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-accent-rose" />
            </div>

            <div className="exhibit-rise-2 my-10 border border-rule bg-surface p-7 sm:p-9">
              <blockquote className="font-display text-3xl italic leading-snug text-fg sm:text-4xl">
                “{IDENTITY.heroFragment.text}”
              </blockquote>
              <div aria-hidden="true" className="my-5 h-px w-10 bg-accent-rose" />
              <p className="font-bengali text-sm text-fg-soft">
                — {IDENTITY.heroFragment.source}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {IDENTITY.heroFragment.note}
              </p>
            </div>

            {/* Tactile Quick-Jump Coordinate Strip */}
            <div className="exhibit-rise-3">
              <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-muted">
                Jump to Chapter
              </p>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-8 lg:grid-cols-4">
                {ARCHIVE_COORDINATES.slice(0, 8).map((coord) => (
                  <a
                    key={coord.id}
                    href={coord.path}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(coord.path);
                    }}
                    title={coord.label}
                    className="flex min-h-[44px] items-center justify-center border border-rule bg-bg font-mono text-xs tabular-nums text-fg transition-colors hover:border-accent hover:bg-fg hover:text-bg"
                  >
                    {coord.numeral}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Continuous fluid-stream line sweeping across the full seam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-20 hidden opacity-70 lg:block"
        >
          <HeroFlowLine />
        </div>
      </section>

      {/* ================================================================
          MOVEMENT II: INVERTED POLARITY TRANSITION BAND
          ================================================================ */}
      <section className="polarity-inverted bg-fg text-bg">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-14 lg:py-10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.18em] text-bg/75">
            <span>Engineering</span>
            <span aria-hidden="true" className="opacity-40">/</span>
            <span>Literature</span>
            <span aria-hidden="true" className="opacity-40">/</span>
            <span>Perfumery</span>
          </div>

          <button
            type="button"
            onClick={jumpToCoordinates}
            className="group inline-flex min-h-[40px] items-center gap-2.5 self-start font-mono text-[11px] tracking-[0.16em] text-bg transition-opacity hover:opacity-75 md:self-auto"
          >
            <span>Explore The Coordinates</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </section>

      {/* ================================================================
          MOVEMENT III: THE COORDINATES — FULL-BLEED EXHIBITION DESK
          ================================================================ */}
      <section id="coordinates" className="scroll-mt-16 pt-16 md:pt-24">
        <div className="mx-auto max-w-[1440px] px-5 pb-10 sm:px-8 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-accent">
                The Coordinates · 01–08 &amp; Personal Archive
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                Curated Exhibition Index
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-muted">
              Nine spaces kept inside one digital archive. Hover or focus on desktop, or expand any row on mobile to inspect its plate.
            </p>
          </div>
        </div>

        <ArchiveIndex onNavigate={onNavigate} />
      </section>

      {/* ================================================================
          MOVEMENT IV: LITERARY GALLERY WALL (STAGGERED PLINTHS / SNAP CAROUSEL)
          ================================================================ */}
      <ScrollReveal>
        <section className="border-b border-rule bg-surface-alt py-16 md:py-28">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
              <div>
                <p className="font-mono text-xs text-accent">
                  03 · The Reading Room
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                  Published Bengali Editions
                </h2>
              </div>
              <a
                href="/writing"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('/writing');
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
              >
                <span>Enter Reading Room</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Desktop: Staggered Museum Gallery Plinths | Mobile: Snap-Scroll Exhibition Strip */}
            <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:mt-16 md:grid md:grid-cols-3 md:items-start md:gap-10 md:overflow-visible md:pb-0 lg:gap-14">
              {PUBLISHED_BOOKS.map((book, idx) => (
                <a
                  key={book.slug}
                  href={`/writing/books/${book.slug}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(`/writing/books/${book.slug}`);
                  }}
                  className={`plate-hover group w-[78vw] max-w-[20rem] shrink-0 snap-center md:w-auto md:max-w-none ${
                    idx === 1 ? 'md:mt-14' : idx === 2 ? 'md:mt-6' : ''
                  }`}
                >
                  <TypographicBookCover book={book} matTone="surface" />
                  <div className="mt-5 flex items-baseline justify-between gap-3 border-t border-rule pt-3">
                    <div>
                      <p className="font-bengali text-2xl text-fg transition-colors group-hover:text-accent">
                        {book.title}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {book.genres.join(' · ')}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[10.5px] tabular-nums text-accent">
                      Plate {book.index}
                    </span>
                  </div>
                </a>
              ))}
            </div>
            <p className="mt-4 font-mono text-[10px] tracking-[0.14em] text-muted md:hidden">
              Swipe horizontally to view all three editions →
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* ================================================================
          MOVEMENT V-A: ENGINEERING SPECIMEN SPREAD (CONTACT SHEET)
          ================================================================ */}
      {featuredProject && (
        <ScrollReveal>
          <section className="drafting-grid border-b border-rule bg-bg py-16 md:py-28">
            <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-14">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs text-accent">
                  02 · The Workshop · Final-Year Project
                </p>
                <h2 className="mt-3 font-display text-3xl font-normal leading-tight text-fg md:text-5xl">
                  {featuredProject.shortTitle}
                </h2>
                <p className="mt-5 max-w-md font-reading text-xl leading-relaxed text-fg-soft">
                  {featuredProject.tagline}
                </p>
                <p className="mt-4 font-mono text-[11px] text-muted">
                  B.Tech Final-Year Report · June 2025 · RERF (Affiliated to MAKAUT)
                </p>

                <div className="mt-8 flex flex-wrap gap-6">
                  <a
                    href={`/engineering/projects/${featuredProject.slug}`}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(`/engineering/projects/${featuredProject.slug}`);
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 bg-fg px-6 text-sm text-bg transition-opacity hover:opacity-85"
                  >
                    <span>Open full FEM report</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/engineering"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate('/engineering');
                    }}
                    className="inline-flex min-h-[44px] items-center text-xs text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-fg"
                  >
                    View Workshop
                  </a>
                </div>
              </div>

              {/* 3-Plate Authentic FEM Contact Strip */}
              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
                {FEM_CONTACT_PLATES.map((plate, idx) => (
                  <a
                    key={plate.label}
                    href={`/engineering/projects/${featuredProject.slug}#figures`}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(`/engineering/projects/${featuredProject.slug}#figures`);
                    }}
                    className={`plate-hover group block border border-rule bg-[#FAF8F4] p-3 ${
                      idx === 0 ? 'sm:col-span-3' : ''
                    }`}
                  >
                    <img
                      src={plate.src}
                      alt={plate.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`mx-auto w-full object-contain ${
                        idx === 0 ? 'max-h-64' : 'max-h-36'
                      }`}
                    />
                    <p className="mt-2 font-mono text-[10px] text-[#77716A] transition-colors group-hover:text-[#843D46]">
                      {plate.label}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>
      )}

      {/* ================================================================
          MOVEMENT V-B: O⁶ ATELIER — FULL-BLEED BLUSH SCENT ROOM
          ================================================================ */}
      <ScrollReveal>
        <section className="border-b border-rule bg-accent-soft py-16 md:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-14">
            <div className="flex flex-col items-center justify-center lg:col-span-5">
              <OlfactoryDiagram activeTier={activeTier} />
              <p className="mt-4 font-mono text-[10.5px] tracking-[0.16em] text-muted">
                {ATELIER.hush.name} · {ATELIER.hush.concentration} · {ATELIER.hush.volume}
              </p>
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-accent">
                04 · The Scent Archive
              </p>
              <h2 className="mt-3 font-display text-4xl font-normal text-fg md:text-5xl">
                {ATELIER.name}
              </h2>
              <p className="mt-5 max-w-xl font-reading text-xl leading-relaxed text-fg-soft">
                O⁶ Atelier is an independent perfumery project built around original formulation, olfactory architecture and creative restraint.{' '}
                <span className="italic text-fg">{ATELIER.credoLine}</span>
              </p>

              {/* Interactive Olfactory Pyramid Selector */}
              <div className="mt-10 divide-y divide-rule border-y border-rule">
                {ATELIER.hush.pyramid.map((tier, idx) => {
                  const isActive = activeTier === idx;
                  return (
                    <button
                      key={tier.tier}
                      type="button"
                      onMouseEnter={() => setActiveTier(idx)}
                      onFocus={() => setActiveTier(idx)}
                      onClick={() => setActiveTier(idx)}
                      className={`flex min-h-[60px] w-full flex-col gap-1 py-4 text-left transition-colors sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 ${
                        isActive ? 'text-accent' : 'text-fg-soft hover:text-fg'
                      }`}
                    >
                      <span className="font-mono text-[10.5px] tracking-[0.16em]">
                        {tier.phase}
                      </span>
                      <span className="font-reading text-xl text-fg">
                        {tier.notes.join(' · ')}
                      </span>
                    </button>
                  );
                })}
              </div>

              <a
                href="/atelier"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('/atelier');
                }}
                className="group mt-8 inline-flex min-h-[44px] items-center gap-2 text-sm text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
              >
                <span>Enter O⁶ Atelier</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ================================================================
          MOVEMENT VI: PERSONAL ARCHIVE CROSSHAIR VITRINE
          ================================================================ */}
      <ScrollReveal>
        <section className="bg-bg py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-muted">
                  Personal Archive · Selected Writing
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                  Essays, fragments &amp; memory
                </h2>
              </div>
              <p className="max-w-xs font-reading text-base italic text-fg-soft">
                Independent pieces given their own quiet rooms.
              </p>
            </div>

            <div className="grid border-y border-rule sm:grid-cols-2">
              {[
                {
                  meta: 'Essays & Reflections · English · Somewhere Between Connection and Withdrawal',
                  title: 'The Imperfect Business of Being Human',
                  path: '/mind-meaning-absurd#somewhere-between-connection-and-withdrawal',
                },
                {
                  meta: 'Prose Fragment · Bengali',
                  title: 'Nirbak',
                  path: '/writing#nirbak',
                },
                {
                  meta: 'Dream Journal',
                  title: '29th September',
                  path: '/interests-journal#29th-september',
                },
                {
                  meta: 'In Memory · March 2023 – August 2023',
                  title: 'Kiki: A Bond Unbroken',
                  path: '/personal-archive/kiki-a-bond-unbroken',
                },
              ].map((entry, idx) => (
                <a
                  key={entry.path}
                  href={entry.path}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(entry.path);
                  }}
                  className={`group flex min-h-[128px] flex-col justify-between p-6 transition-colors hover:bg-surface sm:p-9 ${
                    idx % 2 === 0 ? 'sm:border-r sm:border-rule' : ''
                  } ${idx < 2 ? 'border-b border-rule' : idx === 2 ? 'border-b border-rule sm:border-b-0' : ''}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[10.5px] tracking-[0.1em] text-muted">
                      {entry.meta}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted opacity-50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-5 font-display text-2xl font-normal leading-snug text-fg transition-colors group-hover:text-accent sm:text-3xl">
                    {entry.title}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
