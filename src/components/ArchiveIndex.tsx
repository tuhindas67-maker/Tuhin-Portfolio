import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { ATELIER } from '../content/atelier';
import { IDENTITY } from '../content/identity';
import { PUBLISHED_BOOKS } from '../content/publications';
import { OlfactoryDiagram, OrbitalDiagram } from './FlowMotif';

export interface ArchiveCoordinate {
  numeral: string;
  id: string;
  label: string;
  roomName: string;
  path: string;
  caption: string;
}

export const ARCHIVE_COORDINATES: ArchiveCoordinate[] = [
  {
    numeral: '01',
    id: 'about',
    label: 'About',
    roomName: 'The Person',
    path: '/about',
    caption: 'Complete English and Bengali biographies, education, and coordinates.',
  },
  {
    numeral: '02',
    id: 'engineering',
    label: 'Engineering',
    roomName: 'The Workshop',
    path: '/engineering',
    caption: 'Fluid mechanics, thermodynamics, heat transfer, and B.Tech FEM thesis.',
  },
  {
    numeral: '03',
    id: 'writing',
    label: 'Writing & Publications',
    roomName: 'The Reading Room',
    path: '/writing',
    caption: 'Three published Bengali editions, manuscripts, fragments, and notes.',
  },
  {
    numeral: '04',
    id: 'atelier',
    label: 'O⁶ Atelier',
    roomName: 'The Scent Archive',
    path: '/atelier',
    caption: 'Independent perfumery, olfactory architecture, and HUSH.',
  },
  {
    numeral: '05',
    id: 'beyond-the-syllabus',
    label: 'Beyond the Syllabus',
    roomName: 'The Observatory',
    path: '/beyond-the-syllabus',
    caption: 'Astronomy, quantum measurement, paradoxes, and open questions.',
  },
  {
    numeral: '06',
    id: 'mind-meaning-absurd',
    label: 'Mind, Meaning & the Absurd',
    roomName: 'The Inner Index',
    path: '/mind-meaning-absurd',
    caption: 'Psychology, philosophy, absurdism, and personal reflection.',
  },
  {
    numeral: '07',
    id: 'interests-journal',
    label: 'Interests & Journal',
    roomName: 'The Field Notes',
    path: '/interests-journal',
    caption: 'Literature, music, audio technology, coffee, and journal entries.',
  },
  {
    numeral: '08',
    id: 'contact',
    label: 'Contact',
    roomName: 'Correspondence',
    path: '/contact',
    caption: 'Correspondence ledger and published author links.',
  },
  {
    numeral: '∞',
    id: 'personal-archive',
    label: 'Personal Archive',
    roomName: 'In Memory',
    path: '/personal-archive/kiki-a-bond-unbroken',
    caption: 'Kiki: A Bond Unbroken — March 2023 – August 2023.',
  },
];

interface ArchiveIndexProps {
  onNavigate: (path: string) => void;
}

function StageVisual({
  item,
  compact = false,
  onNavigate,
}: {
  item: ArchiveCoordinate;
  compact?: boolean;
  onNavigate: (path: string) => void;
}) {
  const enterLink = (
    <a
      href={item.path}
      onClick={(event) => {
        event.preventDefault();
        onNavigate(item.path);
      }}
      className="group inline-flex min-h-[44px] items-center gap-2 self-start text-sm underline underline-offset-4 transition-opacity hover:opacity-75"
    >
      <span>Enter {item.label}</span>
      <ArrowRight
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </a>
  );

  const pad = compact ? 'p-5' : 'p-10 xl:p-14';

  switch (item.id) {
    case 'about':
      return (
        <div className={`flex h-full flex-col justify-between bg-surface-alt text-fg ${pad}`}>
          <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.14em] text-muted">
            <span className="text-accent">01 · {item.roomName}</span>
            <span>EN / বাংলা</span>
          </div>

          <div className="my-8 max-w-lg">
            <p className="font-mono text-xs tracking-[0.2em] text-muted">
              {IDENTITY.name}
            </p>
            <div aria-hidden="true" className="my-5 h-px w-12 bg-accent" />
            <p className={`font-display font-normal leading-tight text-fg ${compact ? 'text-2xl' : 'text-4xl xl:text-5xl'}`}>
              {IDENTITY.primaryLine}
            </p>
            <p className="mt-4 font-reading text-lg italic leading-relaxed text-fg-soft">
              {IDENTITY.secondaryLine}
            </p>
            <p className="mt-5 font-mono text-[11px] text-muted">
              {IDENTITY.intellectualCoordinates.join(' · ')}
            </p>
          </div>

          {enterLink}
        </div>
      );

    case 'engineering':
      return (
        <div className={`drafting-grid flex h-full flex-col justify-between bg-[#FAF8F4] text-[#292622] ${pad}`}>
          <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.14em] text-[#77716A]">
            <span className="text-[#843D46]">02 · {item.roomName}</span>
            <span>B.Tech Thesis · 2025</span>
          </div>

          <div className="my-6 flex flex-1 flex-col items-center justify-center">
            <img
              src="/images/projects/fem-cbn/fig-3-2-fem-formulation.webp"
              alt="FEM material formulation comparison from B.Tech report"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className={`${compact ? 'max-h-44' : 'max-h-72'} w-full object-contain`}
            />
            <p className="mt-3 font-mono text-[10px] text-[#77716A]">
              Fig. 3.2 — FEM Material Formulation · AISI 52100 &amp; CBN
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#DED7CC] pt-5">
            <div>
              <p className={`font-display leading-snug ${compact ? 'text-xl' : 'text-2xl'}`}>
                FEM Analysis for Tool Wear (CBN)
              </p>
            </div>
            {enterLink}
          </div>
        </div>
      );

    case 'writing':
      return (
        <div className={`polarity-inverted flex h-full flex-col justify-between bg-fg text-bg ${pad}`}>
          <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.14em] text-bg/70">
            <span>03 · {item.roomName}</span>
            <span>{PUBLISHED_BOOKS.length} Bengali Editions</span>
          </div>

          <div className={`my-6 grid flex-1 grid-cols-3 items-center ${compact ? 'gap-2.5' : 'gap-5'}`}>
            {PUBLISHED_BOOKS.map((book, idx) => (
              <div
                key={book.slug}
                className={`overflow-hidden border border-bg/20 bg-bg/5 p-1.5 transition-transform duration-300 ${
                  !compact && idx === 1 ? '-translate-y-4' : !compact && idx === 2 ? 'translate-y-3' : ''
                }`}
              >
                {book.coverImageUrl && (
                  <img
                    src={book.coverImageUrl}
                    alt={`${book.title} — ${book.author}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="aspect-[2/3] h-full w-full object-contain"
                  />
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-bg/20 pt-5">
            <p className={`font-bengali ${compact ? 'text-base' : 'text-xl'}`}>
              ১৮.৯ হার্জ · আরিগাতো · ভাঁটার সময়
            </p>
            {enterLink}
          </div>
        </div>
      );

    case 'atelier':
      return (
        <div className={`flex h-full flex-col justify-between bg-accent-soft text-fg ${pad}`}>
          <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.14em] text-accent">
            <span>04 · {item.roomName}</span>
            <span>{ATELIER.hush.concentration}</span>
          </div>

          <div className="my-5 flex flex-1 flex-col items-center justify-center">
            <div className={compact ? 'w-56' : 'w-80'}>
              <OlfactoryDiagram />
            </div>
            <p className="mt-4 font-display text-4xl tracking-[0.04em] text-fg sm:text-5xl">
              {ATELIER.hush.name}
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-rule pt-5">
            <p className="font-reading text-base italic text-fg-soft">
              {ATELIER.credoLine}
            </p>
            {enterLink}
          </div>
        </div>
      );

    case 'beyond-the-syllabus':
      return (
        <div className={`polarity-inverted flex h-full flex-col justify-between bg-fg text-bg ${pad}`}>
          <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.14em] text-bg/70">
            <span>05 · {item.roomName}</span>
            <span>Astronomy · Quantum</span>
          </div>

          <div className="my-5 flex flex-1 items-center justify-center">
            <div className={compact ? 'w-64' : 'w-full max-w-md'}>
              <OrbitalDiagram inverted />
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-bg/20 pt-5">
            <p className="font-mono text-[11px] text-bg/75">
              Three-body problem · Fermi paradox · Measurement
            </p>
            {enterLink}
          </div>
        </div>
      );

    case 'mind-meaning-absurd':
      return (
        <div className={`flex h-full flex-col justify-between bg-surface text-fg ${pad}`}>
          <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.14em] text-muted">
            <span className="text-accent">06 · {item.roomName}</span>
            <span>Personal Reflection · English</span>
          </div>

          <div className="my-8 max-w-lg">
            <blockquote className={`font-display italic leading-snug text-fg ${compact ? 'text-2xl' : 'text-4xl xl:text-5xl'}`}>
              “{IDENTITY.epigraph.quote}”
            </blockquote>
            <p className="mt-3 text-xs text-muted">— {IDENTITY.epigraph.author}</p>
            <div aria-hidden="true" className="my-7 h-px w-12 bg-accent-rose" />
            <p className="font-reading text-xl text-fg-soft">
              The Imperfect Business of Being Human
            </p>
            <p className="mt-1 text-xs italic text-muted">
              Somewhere Between Connection and Withdrawal
            </p>
          </div>

          {enterLink}
        </div>
      );

    case 'interests-journal':
      return (
        <div className={`flex h-full flex-col justify-between bg-surface-alt text-fg ${pad}`}>
          <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.14em] text-muted">
            <span className="text-accent">07 · {item.roomName}</span>
            <span>Dream Entry</span>
          </div>

          <div className="my-8 border-y border-rule bg-surface px-6 py-8 sm:px-8 sm:py-10">
            <p className="font-mono text-xs text-muted">29th September</p>
            <p className={`mt-3 font-reading italic leading-relaxed text-fg ${compact ? 'text-xl' : 'text-3xl'}`}>
              “Echoes of Niflheim are engulfing me.”
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="font-mono text-[11px] text-muted">
              Literature · Music · Audio · Coffee
            </p>
            {enterLink}
          </div>
        </div>
      );

    case 'contact':
      return (
        <div className={`flex h-full flex-col justify-between bg-surface text-fg ${pad}`}>
          <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.14em] text-muted">
            <span className="text-accent">08 · {item.roomName}</span>
            <span>Direct Ledger</span>
          </div>

          <div className="my-8 max-w-md">
            <p className={`font-display leading-tight text-fg ${compact ? 'text-2xl' : 'text-4xl'}`}>
              Contact &amp; Author Store
            </p>
            <div aria-hidden="true" className="my-5 h-px w-12 bg-accent/70" />
            <p className="font-reading text-lg leading-relaxed text-fg-soft">
              tuhindas67@gmail.com · Instagram · Facebook · Amazon Author Store.
            </p>
          </div>

          {enterLink}
        </div>
      );

    default:
      return (
        <div className={`flex h-full flex-col justify-between bg-surface text-fg ${pad}`}>
          <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.14em] text-muted">
            <span>∞ · {item.roomName}</span>
            <span>March 2023 – August 2023</span>
          </div>

          <div className="my-8 border border-rule bg-bg px-6 py-10 text-center">
            <p className={`font-display text-fg ${compact ? 'text-2xl' : 'text-4xl'}`}>
              Kiki: A Bond Unbroken
            </p>
            <div aria-hidden="true" className="mx-auto my-6 h-px w-10 bg-accent-rose" />
            <p className="font-bengali text-lg leading-relaxed text-fg-soft">
              “দেখা হবে তোমায় আমায় অন্য গানের ভোরে”
            </p>
            <p className="mt-5 font-reading text-sm italic text-muted">
              She has gone. She was beautiful, like the wind.
            </p>
          </div>

          {enterLink}
        </div>
      );
  }
}

export function ArchiveIndex({ onNavigate }: ArchiveIndexProps) {
  const [activeId, setActiveId] = useState<string>('writing');
  const [mobileOpenId, setMobileOpenId] = useState<string | null>('writing');

  const activeIndex = Math.max(
    0,
    ARCHIVE_COORDINATES.findIndex((item) => item.id === activeId),
  );
  const activeItem = ARCHIVE_COORDINATES[activeIndex] ?? ARCHIVE_COORDINATES[0];

  return (
    <>
      {/* DESKTOP: Full-Bleed Asymmetric Exhibition Desk */}
      <div className="hidden border-y border-rule lg:grid lg:grid-cols-12">
        {/* Left: Numbered Room Ledger */}
        <div className="flex flex-col justify-between border-r border-rule lg:col-span-5">
          <div className="divide-y divide-rule">
            {ARCHIVE_COORDINATES.map((item) => {
              const isActive = item.id === activeId;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(item.path);
                  }}
                  className={`group grid min-h-[70px] grid-cols-[3rem_1fr_auto] items-center gap-4 px-7 py-4 transition-colors duration-200 xl:px-10 ${
                    isActive
                      ? 'index-row-active bg-surface text-accent'
                      : 'hover:bg-surface/60'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isActive ? 'text-accent' : 'text-muted'
                    }`}
                  >
                    {item.numeral}
                  </span>

                  <div className="index-row-shift min-w-0">
                    <span
                      className={`block font-display text-2xl font-normal leading-snug ${
                        isActive ? 'text-accent' : 'text-fg group-hover:text-accent'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="block font-mono text-[10px] tracking-[0.1em] text-muted">
                      {item.roomName}
                    </span>
                  </div>

                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 transition-all duration-200 ${
                      isActive
                        ? '-translate-y-0.5 translate-x-0.5 text-accent opacity-100'
                        : 'text-muted opacity-35 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>

          <div className="flex items-center justify-between border-t border-rule bg-surface-alt/50 px-7 py-4 font-mono text-[10.5px] tabular-nums text-muted xl:px-10">
            <span>
              {String(activeIndex + 1).padStart(2, '0')} / {String(ARCHIVE_COORDINATES.length).padStart(2, '0')}
            </span>
            <span>Hover or focus to preview · Click to enter</span>
          </div>
        </div>

        {/* Right: Dynamic Polarity-Shifting Preview Stage */}
        <div className="relative min-h-[38rem] overflow-hidden lg:col-span-7">
          <div key={activeItem.id} className="stage-plate-in h-full">
            <StageVisual item={activeItem} onNavigate={onNavigate} />
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET: Intentional Touch-First Expandable Exhibition Accordion */}
      <div className="divide-y divide-rule border-y border-rule lg:hidden">
        {ARCHIVE_COORDINATES.map((item) => {
          const isOpen = mobileOpenId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setMobileOpenId((prev) => (prev === item.id ? null : item.id))}
                className="flex min-h-[68px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors active:bg-surface sm:px-8"
              >
                <div className="flex min-w-0 items-baseline gap-4">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isOpen ? 'text-accent' : 'text-muted'
                    }`}
                  >
                    {item.numeral}
                  </span>
                  <div className="min-w-0">
                    <span
                      className={`block font-display text-2xl font-normal leading-snug ${
                        isOpen ? 'text-accent' : 'text-fg'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="block text-xs text-muted">{item.caption}</span>
                  </div>
                </div>

                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-accent' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div className="accordion-shell" data-open={isOpen ? 'true' : 'false'}>
                <div className="accordion-inner">
                  <div className="border-t border-rule">
                    <StageVisual item={item} compact onNavigate={onNavigate} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
