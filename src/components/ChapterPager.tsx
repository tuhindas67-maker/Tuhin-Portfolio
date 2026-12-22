import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SECTION_NAV } from '../content/navigation';

interface ChapterPagerProps {
  currentId: string;
  onNavigate?: (path: string) => void;
}

/**
 * Quiet museum-room pager anchored at the bottom of inner chapters.
 * Falls back cleanly to standard anchor navigation when onNavigate is omitted.
 */
export function ChapterPager({ currentId, onNavigate }: ChapterPagerProps) {
  const index = SECTION_NAV.findIndex((item) => item.id === currentId);
  if (index === -1) return null;

  const prev = index > 0 ? SECTION_NAV[index - 1] : null;
  const next = index < SECTION_NAV.length - 1 ? SECTION_NAV[index + 1] : null;

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <nav
      aria-label="Chapter navigation"
      className="border-t border-rule bg-surface-alt/45 transition-colors duration-200"
    >
      <div className="mx-auto grid max-w-[1440px] divide-y divide-rule px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-14">
        <div className="py-8 sm:pr-8">
          {prev ? (
            <a
              href={prev.path}
              onClick={(event) => handleClick(event, prev.path)}
              className="group flex min-h-[48px] flex-col justify-center"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] text-muted transition-colors group-hover:text-accent">
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                <span>Previous · {prev.numeral}</span>
              </span>
              <span className="mt-2 font-display text-2xl font-normal text-fg transition-colors group-hover:text-accent sm:text-3xl">
                {prev.label}
              </span>
            </a>
          ) : (
            <a
              href="/"
              onClick={(event) => handleClick(event, '/')}
              className="group flex min-h-[48px] flex-col justify-center"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] text-muted transition-colors group-hover:text-accent">
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                <span>Opening · 00</span>
              </span>
              <span className="mt-2 font-display text-2xl font-normal text-fg transition-colors group-hover:text-accent sm:text-3xl">
                Home
              </span>
            </a>
          )}
        </div>

        <div className="py-8 sm:pl-8 sm:text-right">
          {next ? (
            <a
              href={next.path}
              onClick={(event) => handleClick(event, next.path)}
              className="group flex min-h-[48px] flex-col justify-center sm:items-end"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] text-muted transition-colors group-hover:text-accent">
                <span>Next · {next.numeral}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-2 font-display text-2xl font-normal text-fg transition-colors group-hover:text-accent sm:text-3xl">
                {next.label}
              </span>
            </a>
          ) : (
            <a
              href="/personal-archive/kiki-a-bond-unbroken"
              onClick={(event) =>
                handleClick(event, '/personal-archive/kiki-a-bond-unbroken')
              }
              className="group flex min-h-[48px] flex-col justify-center sm:items-end"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] text-muted transition-colors group-hover:text-accent">
                <span>Personal Archive</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-2 font-display text-2xl font-normal text-fg transition-colors group-hover:text-accent sm:text-3xl">
                Kiki: A Bond Unbroken
              </span>
            </a>
          )}
        </div>
      </div>
    </nav>
  );
}
