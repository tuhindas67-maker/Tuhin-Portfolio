import { useEffect, useState } from 'react';
import { ArrowUpRight, LayoutGrid, X } from 'lucide-react';
import { ATELIER } from '../content/atelier';
import { IDENTITY } from '../content/identity';
import { PRIMARY_NAV, SECTION_NAV } from '../content/navigation';
import { PUBLISHED_BOOKS } from '../content/publications';
import { SITE_META } from '../content/site';
import { OlfactoryDiagram, OrbitalDiagram } from './FlowMotif';
import { SignatureMark } from './SignatureMark';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const SHORT_LABELS: Record<string, string> = {
  about: 'About',
  engineering: 'Engineering',
  writing: 'Writing',
  atelier: 'O⁶ Atelier',
};

const DIRECTORY_ITEMS = [
  ...SECTION_NAV.map((item) => ({
    id: item.id,
    numeral: item.numeral,
    label: item.label,
    path: item.path,
    note: item.description,
  })),
  {
    id: 'kiki',
    numeral: '∞',
    label: 'Personal Archive: Kiki',
    path: '/personal-archive/kiki-a-bond-unbroken',
    note: 'Kiki: A Bond Unbroken — March 2023 – August 2023.',
  },
];

function DirectoryPreview({ id }: { id: string }) {
  switch (id) {
    case 'engineering':
      return (
        <div className="flex h-full flex-col justify-between bg-[#FAF8F4] p-7 text-[#292622]">
          <p className="font-mono text-[10.5px] tracking-[0.14em] text-[#77716A]">
            02 · Final-Year Research Plate
          </p>
          <div className="my-6 flex flex-1 items-center justify-center">
            <img
              src="/images/projects/fem-cbn/fig-3-2-fem-formulation.webp"
              alt="FEM material formulation comparison from B.Tech report"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="max-h-56 w-full object-contain"
            />
          </div>
          <p className="font-display text-2xl leading-snug">
            FEM Analysis for Tool Wear (CBN)
          </p>
        </div>
      );
    case 'writing':
      return (
        <div className="flex h-full flex-col justify-between bg-surface-alt p-7">
          <p className="font-mono text-[10.5px] tracking-[0.14em] text-muted">
            03 · Published Bengali Editions
          </p>
          <div className="my-6 grid flex-1 grid-cols-3 items-center gap-3">
            {PUBLISHED_BOOKS.map((book) => (
              <div
                key={book.slug}
                className="aspect-[2/3] overflow-hidden border border-rule bg-surface p-1.5"
              >
                {book.coverImageUrl && (
                  <img
                    src={book.coverImageUrl}
                    alt={`${book.title} — ${book.author}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                )}
              </div>
            ))}
          </div>
          <p className="font-bengali text-lg text-fg">
            ১৮.৯ হার্জ · আরিগাতো · ভাঁটার সময়
          </p>
        </div>
      );
    case 'atelier':
      return (
        <div className="flex h-full flex-col justify-between bg-accent-soft p-7">
          <p className="font-mono text-[10.5px] tracking-[0.14em] text-accent">
            04 · Independent Perfumery
          </p>
          <div className="my-4 flex flex-1 items-center justify-center">
            <OlfactoryDiagram />
          </div>
          <p className="font-display text-2xl text-fg">
            {ATELIER.hush.name} · {ATELIER.hush.concentration}
          </p>
        </div>
      );
    case 'beyond-the-syllabus':
      return (
        <div className="polarity-inverted flex h-full flex-col justify-between bg-fg p-7 text-bg">
          <p className="font-mono text-[10.5px] tracking-[0.14em] text-bg/70">
            05 · Observatory
          </p>
          <div className="my-4 flex flex-1 items-center justify-center">
            <OrbitalDiagram inverted />
          </div>
          <p className="font-display text-2xl">Astronomy &amp; Quantum Inquiry</p>
        </div>
      );
    case 'mind-meaning-absurd':
      return (
        <div className="flex h-full flex-col justify-between bg-surface p-8">
          <p className="font-mono text-[10.5px] tracking-[0.14em] text-muted">
            06 · The Inner Index
          </p>
          <blockquote className="my-auto font-display text-3xl italic leading-snug text-fg">
            “{IDENTITY.epigraph.quote}”
          </blockquote>
          <p className="text-xs text-muted">— {IDENTITY.epigraph.author}</p>
        </div>
      );
    case 'kiki':
      return (
        <div className="flex h-full flex-col items-center justify-center bg-surface p-8 text-center">
          <p className="font-display text-3xl text-fg">Kiki: A Bond Unbroken</p>
          <div aria-hidden="true" className="my-5 h-px w-10 bg-accent-rose" />
          <p className="font-bengali text-base text-fg-soft">
            “দেখা হবে তোমায় আমায় অন্য গানের ভোরে”
          </p>
          <p className="mt-4 font-mono text-[10.5px] text-muted">
            March 2023 – August 2023
          </p>
        </div>
      );
    default:
      return (
        <div className="flex h-full flex-col justify-between bg-surface-alt p-8">
          <p className="font-mono text-[10.5px] tracking-[0.14em] text-muted">
            {IDENTITY.name}
          </p>
          <div className="my-auto">
            <p className="font-display text-3xl leading-tight text-fg">
              {IDENTITY.heroFragment.text}
            </p>
            <p className="mt-2 font-bengali text-sm text-muted">
              — {IDENTITY.heroFragment.source}
            </p>
          </div>
          <p className="font-reading text-base italic text-fg-soft">
            {IDENTITY.personalSignature}
          </p>
        </div>
      );
  }
}

export function Header({ currentPath, onNavigate, theme, onToggleTheme }: HeaderProps) {
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [previewId, setPreviewId] = useState<string>('writing');

  useEffect(() => {
    if (!directoryOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDirectoryOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [directoryOpen]);

  const handleLink = (path: string) => {
    setDirectoryOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-rule bg-bg/92 backdrop-blur-sm transition-colors duration-200">
        <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:gap-6 sm:px-8 lg:h-16 lg:px-14">
          {/* ZONE 1: Singular δS = 0 identity mark */}
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              handleLink('/');
            }}
            aria-label={`${SITE_META.brandName} — Home`}
            className="shrink-0 whitespace-nowrap transition-opacity duration-200 hover:opacity-75"
          >
            <SignatureMark variant="compact" />
          </a>

          {/* ZONE 2: Clean numbered primary coordinates (desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex xl:gap-10"
          >
            {PRIMARY_NAV.map((item) => {
              const active =
                currentPath === item.path || currentPath.startsWith(`${item.path}/`);
              return (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(event) => {
                    event.preventDefault();
                    handleLink(item.path);
                  }}
                  data-active={active ? 'true' : 'false'}
                  className={`editorial-link inline-flex shrink-0 items-baseline gap-1.5 whitespace-nowrap text-[13px] transition-colors ${
                    active ? 'font-medium text-accent' : 'text-fg-soft hover:text-fg'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`font-mono text-[9.5px] tabular-nums ${
                      active ? 'text-accent' : 'text-muted'
                    }`}
                  >
                    {item.numeral}
                  </span>
                  <span>{SHORT_LABELS[item.id] ?? item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* ZONE 3: Single crisp primary action (Exhibition Index trigger + theme control tucked cleanly on mobile/desktop) */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch theme. Current theme: ${theme === 'light' ? 'Paper' : 'Ink'}`}
              className="inline-flex h-11 shrink-0 items-center gap-1 whitespace-nowrap font-mono text-[10px] tracking-[0.14em] text-muted transition-colors hover:text-fg sm:gap-1.5 sm:tracking-[0.16em]"
            >
              <span
                className={
                  theme === 'light'
                    ? 'border-b border-accent text-fg'
                    : 'opacity-55'
                }
              >
                PAPER
              </span>
              <span aria-hidden="true" className="opacity-40">
                /
              </span>
              <span
                className={
                  theme === 'dark'
                    ? 'border-b border-accent text-fg'
                    : 'opacity-55'
                }
              >
                INK
              </span>
            </button>

            <button
              type="button"
              onClick={() => setDirectoryOpen(true)}
              aria-expanded={directoryOpen}
              aria-controls="exhibition-directory"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap bg-fg px-3 font-mono text-[10.5px] tracking-[0.14em] text-bg transition-opacity hover:opacity-85 sm:gap-2 sm:px-4"
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>INDEX</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Viewport Exhibition Directory Overlay (Desktop & Mobile) */}
      {directoryOpen && (
        <div
          id="exhibition-directory"
          role="dialog"
          aria-modal="true"
          aria-label="Archive directory"
          className="overlay-curtain fixed inset-0 z-50 overflow-y-auto bg-bg text-fg"
        >
          <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col px-5 py-5 sm:px-8 lg:px-14 lg:py-6">
            {/* Overlay Top Bar */}
            <div className="flex items-center justify-between border-b border-rule pb-5">
              <a
                href="/"
                onClick={(event) => {
                  event.preventDefault();
                  handleLink('/');
                }}
                aria-label={`${SITE_META.brandName} — Home`}
                className="inline-flex min-h-[44px] items-center"
              >
                <SignatureMark variant="compact" />
              </a>

              <div className="flex items-center gap-4">
                <span className="hidden font-mono text-[10.5px] tracking-[0.14em] text-muted sm:inline">
                  EXHIBITION DIRECTORY · 01–08 + PERSONAL ARCHIVE
                </span>
                <button
                  type="button"
                  onClick={() => setDirectoryOpen(false)}
                  aria-label="Close directory"
                  className="inline-flex h-11 w-11 items-center justify-center border border-rule text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Overlay Main Exhibition Split */}
            <div className="grid flex-1 gap-10 py-8 lg:grid-cols-12 lg:items-stretch lg:py-12">
              <nav
                aria-label="All archive chapters"
                className="divide-y divide-rule border-y border-rule lg:col-span-7"
              >
                {DIRECTORY_ITEMS.map((item) => {
                  const active =
                    currentPath === item.path ||
                    (item.path !== '/' && currentPath.startsWith(`${item.path}/`));
                  const focused = previewId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.path}
                      onMouseEnter={() => setPreviewId(item.id)}
                      onFocus={() => setPreviewId(item.id)}
                      onClick={(event) => {
                        event.preventDefault();
                        handleLink(item.path);
                      }}
                      className={`group flex min-h-[60px] items-center justify-between gap-4 px-2 py-3.5 transition-colors hover:bg-surface sm:px-4 ${
                        focused ? 'lg:bg-surface' : ''
                      }`}
                    >
                      <div className="flex min-w-0 items-baseline gap-4 sm:gap-6">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            active || focused ? 'text-accent' : 'text-muted'
                          }`}
                        >
                          {item.numeral}
                        </span>
                        <div className="min-w-0">
                          <span
                            className={`block font-display text-2xl font-normal leading-snug transition-colors sm:text-3xl ${
                              active
                                ? 'italic text-accent'
                                : 'text-fg group-hover:text-accent'
                            }`}
                          >
                            {item.label}
                          </span>
                          <span className="mt-0.5 block text-xs text-muted sm:hidden">
                            {item.note}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </nav>

              {/* Desktop Live Preview inside Directory */}
              <div
                aria-hidden="true"
                className="hidden border border-rule lg:col-span-5 lg:block"
              >
                <div key={previewId} className="stage-plate-in h-full min-h-[26rem]">
                  <DirectoryPreview id={previewId} />
                </div>
              </div>
            </div>

            {/* Overlay Footer Line */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5 text-xs text-muted">
              <span>{IDENTITY.personalSignature}</span>
              <button
                type="button"
                onClick={onToggleTheme}
                className="min-h-[40px] border border-rule bg-surface px-4 font-mono text-[10.5px] tracking-[0.14em] text-fg transition-colors hover:border-accent"
              >
                SWITCH TO {theme === 'light' ? 'INK' : 'PAPER'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
