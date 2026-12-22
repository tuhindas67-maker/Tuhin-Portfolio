import { IDENTITY } from '../content/identity';
import { SECTION_NAV } from '../content/navigation';
import { SITE_META } from '../content/site';

interface FooterProps {
  onNavigate: (path: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Footer({ onNavigate, theme, onToggleTheme }: FooterProps) {
  return (
    <footer className="mt-24 border-t border-rule bg-surface transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Refined Typographic Closing Signature */}
          <div className="lg:col-span-5">
            <a
              href="/"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('/');
              }}
              aria-label={`${SITE_META.brandName} — Home`}
              className="group inline-block"
            >
              <p className="font-mono text-xs tracking-[0.18em] text-fg transition-colors group-hover:text-accent">
                {IDENTITY.name}
              </p>
              <div aria-hidden="true" className="my-4 flex items-center gap-2.5">
                <span className="h-px w-12 bg-accent/70" />
                <span className="h-1 w-1 rotate-45 bg-accent-rose" />
                <span className="h-px w-4 bg-rule" />
              </div>
              <p className="font-display text-2xl font-normal text-fg transition-colors group-hover:text-accent">
                {SITE_META.brandName}{' '}
                <span aria-hidden="true" className="text-lg">
                  {SITE_META.brandMark}
                </span>
              </p>
            </a>

            <p className="mt-4 max-w-xs font-reading text-lg italic text-fg-soft">
              “{IDENTITY.personalSignature}”
            </p>
          </div>

          {/* Restrained Numbered Navigation Colophon */}
          <nav aria-label="Footer navigation" className="lg:col-span-7 lg:pl-10">
            <p className="mb-5 font-mono text-[10.5px] tracking-[0.16em] text-muted">
              Archive Index
            </p>
            <ul className="grid gap-x-10 gap-y-3 text-sm sm:grid-cols-2">
              {SECTION_NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="group inline-flex items-baseline gap-3 text-fg-soft transition-colors hover:text-accent"
                  >
                    <span className="font-mono text-[10px] tabular-nums text-muted group-hover:text-accent">
                      {item.numeral}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/personal-archive/kiki-a-bond-unbroken"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('/personal-archive/kiki-a-bond-unbroken');
                  }}
                  className="group inline-flex items-baseline gap-3 text-fg-soft transition-colors hover:text-accent"
                >
                  <span className="font-mono text-[10px] tabular-nums text-muted group-hover:text-accent">
                    —
                  </span>
                  <span>Personal Archive: Kiki</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-rule pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Tuhin Das.</span>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onToggleTheme}
              className="font-mono text-[10.5px] tracking-[0.14em] text-muted transition-colors hover:text-fg"
            >
              {theme === 'light' ? 'PAPER' : 'INK'}
            </button>
            <span aria-hidden="true">·</span>
            <a href="/sitemap.xml" className="transition-colors hover:text-fg">
              Sitemap
            </a>
            <span aria-hidden="true">·</span>
            <a href="/robots.txt" className="transition-colors hover:text-fg">
              Robots
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
