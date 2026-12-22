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
    <footer className="border-t border-rule bg-surface transition-colors duration-200">
      <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-16 sm:px-8 lg:px-14 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
          {/* Monumental Typographic Closing Signature (no repeated δS = 0 mark) */}
          <div className="lg:col-span-6">
            <a
              href="/"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('/');
              }}
              aria-label={`${SITE_META.brandName} — Home`}
              className="group inline-block"
            >
              <p className="font-mono text-xs tracking-[0.22em] text-muted transition-colors group-hover:text-accent">
                {IDENTITY.name}
              </p>
              <div aria-hidden="true" className="my-5 flex items-center gap-3">
                <span className="h-px w-16 bg-accent/70" />
                <span className="h-1.5 w-1.5 rotate-45 bg-accent-rose" />
              </div>
              <p className="font-display text-4xl font-normal leading-none text-fg transition-colors group-hover:text-accent sm:text-5xl">
                {SITE_META.brandName}{' '}
                <span aria-hidden="true" className="align-middle text-2xl sm:text-3xl">
                  {SITE_META.brandMark}
                </span>
              </p>
            </a>

            <p className="mt-6 max-w-sm font-reading text-xl italic text-fg-soft">
              “{IDENTITY.personalSignature}”
            </p>
          </div>

          {/* Hairline-Ruled Exhibition Colophon */}
          <nav aria-label="Footer navigation" className="lg:col-span-6 lg:pl-8">
            <p className="mb-5 font-mono text-[10.5px] tracking-[0.18em] text-muted">
              Archive Index
            </p>
            <ul className="divide-y divide-rule border-y border-rule text-sm sm:grid sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
              {SECTION_NAV.map((item) => (
                <li key={item.id} className="border-b border-rule/80 py-2.5 sm:last:border-b-0">
                  <a
                    href={item.path}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="group inline-flex min-h-[36px] items-baseline gap-3 text-fg-soft transition-colors hover:text-accent"
                  >
                    <span className="font-mono text-[10px] tabular-nums text-muted group-hover:text-accent">
                      {item.numeral}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
              <li className="py-2.5 sm:col-span-2">
                <a
                  href="/personal-archive/kiki-a-bond-unbroken"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('/personal-archive/kiki-a-bond-unbroken');
                  }}
                  className="group inline-flex min-h-[36px] items-baseline gap-3 text-fg-soft transition-colors hover:text-accent"
                >
                  <span className="font-mono text-[10px] tabular-nums text-muted group-hover:text-accent">
                    ∞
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
              className="min-h-[36px] font-mono text-[10.5px] tracking-[0.16em] text-muted transition-colors hover:text-fg"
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
