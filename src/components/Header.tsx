import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { IDENTITY } from '../content/identity';
import { MORE_NAV, PRIMARY_NAV, SECTION_NAV } from '../content/navigation';
import { SITE_META } from '../content/site';
import { SignatureMark } from './SignatureMark';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Header({ currentPath, onNavigate, theme, onToggleTheme }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!moreOpen) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [moreOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleLink = (path: string) => {
    setDrawerOpen(false);
    setMoreOpen(false);
    onNavigate(path);
  };

  const isMoreActive = MORE_NAV.some(
    (item) => currentPath === item.path || currentPath.startsWith(`${item.path}/`),
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-rule bg-surface/95 backdrop-blur-sm transition-colors duration-200">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* LEFT: Unfinished monochrome circular signature + δS = 0 */}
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

          {/* CENTRE: Primary navigation + restrained More menu (desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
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
                  className={`editorial-link shrink-0 whitespace-nowrap text-[13px] transition-colors ${
                    active ? 'font-medium text-accent' : 'text-fg-soft hover:text-accent'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div ref={moreRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                className={`editorial-link inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[13px] transition-colors ${
                  isMoreActive || moreOpen ? 'font-medium text-accent' : 'text-fg-soft hover:text-accent'
                }`}
              >
                <span>More</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    moreOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {moreOpen && (
                <div
                  role="menu"
                  aria-label="Additional sections"
                  className="panel-settle absolute left-1/2 top-full z-50 mt-4 w-72 -translate-x-1/2 border border-rule bg-surface py-2"
                >
                  {MORE_NAV.map((item) => {
                    const active =
                      currentPath === item.path || currentPath.startsWith(`${item.path}/`);
                    return (
                      <a
                        key={item.id}
                        role="menuitem"
                        href={item.path}
                        onClick={(event) => {
                          event.preventDefault();
                          handleLink(item.path);
                        }}
                        className={`flex items-baseline gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-surface-alt ${
                          active ? 'font-medium text-accent' : 'text-fg'
                        }`}
                      >
                        <span className="font-mono text-[10px] tabular-nums text-muted">
                          {item.numeral}
                        </span>
                        <span className="leading-snug">{item.label}</span>
                      </a>
                    );
                  })}
                  <div className="my-1.5 border-t border-rule" />
                  <a
                    role="menuitem"
                    href="/personal-archive/kiki-a-bond-unbroken"
                    onClick={(event) => {
                      event.preventDefault();
                      handleLink('/personal-archive/kiki-a-bond-unbroken');
                    }}
                    className={`flex items-baseline gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-surface-alt ${
                      currentPath === '/personal-archive/kiki-a-bond-unbroken'
                        ? 'font-medium text-accent'
                        : 'text-fg'
                    }`}
                  >
                    <span className="font-mono text-[10px] tabular-nums text-muted">
                      —
                    </span>
                    <span className="leading-snug">Personal Archive: Kiki</span>
                  </a>
                </div>
              )}
            </div>
          </nav>

          {/* RIGHT: Independent PAPER / INK switcher + mobile drawer trigger */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch theme. Current theme: ${theme === 'light' ? 'Paper' : 'Ink'}`}
              className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap border border-rule bg-bg px-3 font-mono text-[10.5px] tracking-[0.14em] transition-colors hover:border-accent/60"
            >
              <span
                className={
                  theme === 'light'
                    ? 'border-b border-accent font-medium text-fg'
                    : 'text-muted opacity-65'
                }
              >
                PAPER
              </span>
              <span aria-hidden="true" className="text-muted/50">
                /
              </span>
              <span
                className={
                  theme === 'dark'
                    ? 'border-b border-accent font-medium text-fg'
                    : 'text-muted opacity-65'
                }
              >
                INK
              </span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open menu"
              className="flex h-11 w-11 shrink-0 items-center justify-center text-fg transition-opacity hover:opacity-70 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 overflow-y-auto bg-bg text-fg panel-settle lg:hidden"
        >
          <div className="mx-auto flex min-h-screen flex-col px-6 py-5">
            <div className="flex items-center justify-between border-b border-rule pb-4">
              <a
                href="/"
                onClick={(event) => {
                  event.preventDefault();
                  handleLink('/');
                }}
                aria-label={`${SITE_META.brandName} — Home`}
                className="min-h-[44px] inline-flex items-center"
              >
                <SignatureMark variant="compact" />
              </a>

              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center text-fg transition-opacity hover:opacity-65"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="All sections" className="mt-6 flex-1 divide-y divide-rule border-y border-rule">
              {SECTION_NAV.map((item) => {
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
                    className="flex min-h-[58px] items-center justify-between gap-4 py-3.5"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px] tabular-nums text-accent">
                        {item.numeral}
                      </span>
                      <span
                        className={`font-display text-2xl ${
                          active ? 'italic text-accent' : 'text-fg'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                  </a>
                );
              })}

              <a
                href="/personal-archive/kiki-a-bond-unbroken"
                onClick={(event) => {
                  event.preventDefault();
                  handleLink('/personal-archive/kiki-a-bond-unbroken');
                }}
                className="flex min-h-[58px] items-center justify-between gap-4 py-3.5"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[11px] tabular-nums text-muted">—</span>
                  <span
                    className={`font-display text-2xl ${
                      currentPath === '/personal-archive/kiki-a-bond-unbroken'
                        ? 'italic text-accent'
                        : 'text-fg'
                    }`}
                  >
                    Personal Archive: Kiki
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              </a>
            </nav>

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-rule pt-5 pb-4">
              <span className="text-xs text-muted">{IDENTITY.personalSignature}</span>
              <button
                type="button"
                onClick={onToggleTheme}
                className="min-h-[44px] shrink-0 whitespace-nowrap border border-rule bg-surface px-4 py-2 font-mono text-[10.5px] tracking-[0.14em] text-fg transition-colors hover:border-accent/60"
              >
                {theme === 'light' ? 'INK MODE' : 'PAPER MODE'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
