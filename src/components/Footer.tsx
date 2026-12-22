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
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:items-start">
          {/* Refined Typographic Closing Signature */}
          <div className="md:col-span-6">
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
              <div
                aria-hidden="true"
                className="my-4 flex items-center gap-2"
              >
                <span className="h-px w-10 bg-accent/70" />
                <span className="h-1 w-1 rotate-45 bg-accent-rose" />
              </div>
              <p className="font-display text-2xl font-normal text-fg transition-colors group-hover:text-accent">
                {SITE_META.brandName}{' '}
                <span aria-hidden="true" className="text-lg">
                  {SITE_META.brandMark}
                </span>
              </p>
            </a>

            <p className="mt-4 font-reading text-lg italic text-fg-soft">
              “{IDENTITY.personalSignature}”
            </p>
          </div>

          {/* Restrained Navigation Links */}
          <nav aria-label="Footer navigation" className="md:col-span-6 md:pl-8">
            <ul className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
              {SECTION_NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="text-fg-soft transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-rule pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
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
