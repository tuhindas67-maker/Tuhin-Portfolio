import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PUBLISHED_BOOKS } from '../content/publications';
import { ATELIER } from '../content/atelier';
import { IDENTITY } from '../content/identity';
import { OlfactoryDiagram, OrbitalDiagram } from './FlowMotif';

interface ArchiveIndexItem {
  numeral: string;
  id: string;
  label: string;
  path: string;
  caption: string;
}

const ARCHIVE_INDEX_ITEMS: ArchiveIndexItem[] = [
  {
    numeral: '01',
    id: 'engineering',
    label: 'Engineering',
    path: '/engineering',
    caption: 'Fluid mechanics, thermodynamics, heat transfer, and B.Tech FEM thesis.',
  },
  {
    numeral: '02',
    id: 'writing',
    label: 'Writing & Publications',
    path: '/writing',
    caption: 'Three published Bengali books, manuscripts, fragments, and reading notes.',
  },
  {
    numeral: '03',
    id: 'atelier',
    label: 'O⁶ Atelier',
    path: '/atelier',
    caption: 'Independent perfumery, olfactory architecture, and HUSH.',
  },
  {
    numeral: '04',
    id: 'beyond-the-syllabus',
    label: 'Beyond the Syllabus',
    path: '/beyond-the-syllabus',
    caption: 'Astronomy, quantum measurement, paradoxes, and open questions.',
  },
  {
    numeral: '05',
    id: 'mind-meaning-absurd',
    label: 'Mind, Meaning & the Absurd',
    path: '/mind-meaning-absurd',
    caption: 'Psychology, philosophy, absurdism, and personal reflection.',
  },
  {
    numeral: '06',
    id: 'interests-journal',
    label: 'Interests & Journal',
    path: '/interests-journal',
    caption: 'Literature, music, audio technology, coffee, and journal entries.',
  },
  {
    numeral: '07',
    id: 'personal-archive',
    label: 'Personal Archive',
    path: '/personal-archive/kiki-a-bond-unbroken',
    caption: 'Kiki: A Bond Unbroken — March 2023 – August 2023.',
  },
  {
    numeral: '08',
    id: 'contact',
    label: 'Contact',
    path: '/contact',
    caption: 'Correspondence ledger and published author links.',
  },
];

interface ArchiveIndexProps {
  onNavigate: (path: string) => void;
}

function PreviewStage({ activeId }: { activeId: string }) {
  switch (activeId) {
    case 'engineering':
      return (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10.5px] text-muted">
            <span className="text-accent">01 · Plate</span>
            <span>B.Tech Thesis · 2025</span>
          </div>
          <div className="my-6 flex flex-1 items-center justify-center border border-rule bg-[#FAF8F4] p-4">
            <img
              src="/images/projects/fem-cbn/fig-3-2-fem-formulation.png"
              alt="FEM material formulation comparison from B.Tech report"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="max-h-60 w-full object-contain"
            />
          </div>
          <div>
            <p className="font-display text-xl leading-snug text-fg">
              FEM Analysis for Tool Wear (CBN)
            </p>
            <p className="mt-1 font-mono text-[11px] text-muted">
              AISI 52100 · Archard Wear · Coupled Thermo-Mechanical
            </p>
          </div>
        </div>
      );

    case 'writing':
      return (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10.5px] text-muted">
            <span className="text-accent">02 · Editions</span>
            <span>{PUBLISHED_BOOKS.length} Bengali Books</span>
          </div>
          <div className="my-6 grid flex-1 grid-cols-3 items-center gap-3">
            {PUBLISHED_BOOKS.map((book) => (
              <div
                key={book.slug}
                className="aspect-[2/3] overflow-hidden border border-rule bg-bg p-1"
              >
                {book.coverImageUrl && (
                  <img
                    src={book.coverImageUrl}
                    alt={`${book.title} — ${book.author}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                )}
              </div>
            ))}
          </div>
          <div>
            <p className="font-bengali text-lg text-fg">
              ১৮.৯ হার্জ · আরিগাতো · ভাঁটার সময়
            </p>
            <p className="mt-1 font-mono text-[11px] text-muted">
              Published editions, manuscripts &amp; fragments
            </p>
          </div>
        </div>
      );

    case 'atelier':
      return (
        <div className="-m-8 flex flex-1 flex-col justify-between bg-accent-soft/45 p-8">
          <div className="flex items-center justify-between font-mono text-[10.5px] text-muted">
            <span className="text-accent">03 · Fragrance</span>
            <span>{ATELIER.hush.concentration}</span>
          </div>
          <div className="my-4 flex flex-1 flex-col items-center justify-center">
            <OlfactoryDiagram />
          </div>
          <div>
            <p className="font-display text-2xl text-fg">{ATELIER.hush.name}</p>
            <p className="mt-1 font-reading text-base italic text-fg-soft">
              {ATELIER.credoLine}
            </p>
          </div>
        </div>
      );

    case 'beyond-the-syllabus':
      return (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10.5px] text-muted">
            <span className="text-accent">04 · Curiosity</span>
            <span>Astronomy · Quantum</span>
          </div>
          <div className="my-4 flex flex-1 items-center justify-center">
            <OrbitalDiagram />
          </div>
          <div>
            <p className="font-display text-xl text-fg">Beyond the Syllabus</p>
            <p className="mt-1 font-mono text-[11px] text-muted">
              Three-body problem · Fermi paradox · Measurement
            </p>
          </div>
        </div>
      );

    case 'mind-meaning-absurd':
      return (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10.5px] text-muted">
            <span className="text-accent">05 · Reflection</span>
            <span>Bilingual Essay</span>
          </div>
          <div className="my-8 flex flex-1 flex-col justify-center">
            <blockquote className="font-display text-3xl italic leading-snug text-fg">
              “{IDENTITY.epigraph.quote}”
            </blockquote>
            <p className="mt-3 text-xs text-muted">— {IDENTITY.epigraph.author}</p>
            <div aria-hidden="true" className="my-7 h-px w-10 bg-accent-rose" />
            <p className="font-reading text-lg text-fg-soft">
              Somewhere Between Connection and Withdrawal
            </p>
          </div>
          <p className="font-mono text-[11px] text-muted">
            Absurdism · Psychology · Personal reflections
          </p>
        </div>
      );

    case 'interests-journal':
      return (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10.5px] text-muted">
            <span className="text-accent">06 · Journal</span>
            <span>Dream Entry</span>
          </div>
          <div className="my-8 flex flex-1 flex-col justify-center border-y border-rule py-8">
            <p className="font-mono text-xs text-muted">29th September</p>
            <p className="mt-3 font-reading text-xl italic leading-relaxed text-fg">
              “Echoes of Niflheim are engulfing me.”
            </p>
          </div>
          <p className="font-mono text-[11px] text-muted">
            Literature · Music · Audio · Coffee · Notes
          </p>
        </div>
      );

    case 'personal-archive':
      return (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10.5px] text-muted">
            <span className="text-accent">07 · In Memory</span>
            <span>March 2023 – August 2023</span>
          </div>
          <div className="my-8 flex flex-1 flex-col items-center justify-center border border-rule bg-bg px-6 py-10 text-center">
            <p className="font-display text-3xl text-fg">Kiki: A Bond Unbroken</p>
            <div aria-hidden="true" className="my-6 h-px w-10 bg-accent-rose" />
            <p className="font-bengali text-base leading-relaxed text-fg-soft">
              “দেখা হবে তোমায় আমায় অন্য গানের ভোরে”
            </p>
          </div>
          <p className="text-center font-reading text-sm italic text-muted">
            She has gone. She was beautiful, like the wind.
          </p>
        </div>
      );

    default:
      return (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10.5px] text-muted">
            <span className="text-accent">08 · Correspondence</span>
            <span>Direct Ledger</span>
          </div>
          <div className="my-8 flex flex-1 flex-col justify-center">
            <p className="font-mono text-xs tracking-[0.18em] text-muted">
              {IDENTITY.name}
            </p>
            <div aria-hidden="true" className="my-5 h-px w-12 bg-accent/70" />
            <p className="font-display text-3xl text-fg">Contact &amp; Author Store</p>
            <p className="mt-3 font-reading text-lg text-fg-soft">
              Published editions on Amazon, Pothi, and Google Play Books.
            </p>
          </div>
          <p className="font-mono text-[11px] text-muted">
            Still learning. Still questioning.
          </p>
        </div>
      );
  }
}

export function ArchiveIndex({ onNavigate }: ArchiveIndexProps) {
  const [activeId, setActiveId] = useState<string>('engineering');

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
      {/* Left: Curated Numbered Index Ledger */}
      <div className="divide-y divide-rule border-y border-rule lg:col-span-7">
        {ARCHIVE_INDEX_ITEMS.map((item) => {
          const isActive = activeId === item.id;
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
              className={`group grid min-h-[72px] grid-cols-[2.5rem_1fr_auto] items-center gap-4 px-2 py-5 transition-colors duration-200 hover:bg-surface/75 md:grid-cols-[3rem_1fr_auto] md:gap-6 md:px-4 ${
                isActive ? 'index-row-active lg:bg-surface/80' : ''
              }`}
            >
              <span
                className={`font-mono text-xs tabular-nums transition-colors ${
                  isActive ? 'text-accent' : 'text-muted'
                }`}
              >
                {item.numeral}
              </span>

              <div className="index-row-shift min-w-0">
                <span
                  className={`block font-display text-2xl font-normal leading-snug transition-colors sm:text-[1.75rem] ${
                    isActive ? 'text-accent' : 'text-fg group-hover:text-accent'
                  }`}
                >
                  {item.label}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-muted sm:text-[13px]">
                  {item.caption}
                </span>
              </div>

              <ArrowUpRight
                className={`h-4 w-4 shrink-0 transition-all duration-200 ${
                  isActive
                    ? 'translate-x-0.5 -translate-y-0.5 text-accent opacity-100'
                    : 'text-muted opacity-45 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100'
                }`}
                aria-hidden="true"
              />
            </a>
          );
        })}
      </div>

      {/* Right: Sticky Desktop Archival Preview Stage (hidden on mobile/tablet touch viewports) */}
      <div
        aria-hidden="true"
        className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block"
      >
        <div className="flex min-h-[27rem] flex-col overflow-hidden border border-rule bg-surface p-8">
          <div key={activeId} className="archive-preview-panel flex flex-1 flex-col">
            <PreviewStage activeId={activeId} />
          </div>
        </div>
      </div>
    </div>
  );
}
