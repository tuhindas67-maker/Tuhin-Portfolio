import { IDENTITY } from '../content/identity';
import { SECTION_NAV } from '../content/navigation';
import { SITE_META } from '../content/site';
import { SignatureMark } from './SignatureMark';

interface FooterProps {
  onNavigate: (path: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Footer({ onNavigate, theme, onToggleTheme }: FooterProps) {
  return (
    <footer className="mt-24 border-t border-rule bg-bg">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:items-start">
          {/* Personal Colophon Signature */}
          <div className="md:col-span-6">
            <a
              href="/"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('/');
              }}
              aria-label={`${SITE_META.brandName} — Home`}
              className="inline-block transition-opacity hover:opacity-75"
            >
              <SignatureMark variant="footer" />
            </a>

            <div className="mt-6 space-y-1.5">
              <p className="font-mono text-xs tracking-[0.18em] text-fg">
                {IDENTITY.name}
              </p>
              <p className="font-display text-2xl font-normal text-fg">
                {SITE_META.brandName}{' '}
                <span aria-hidden="true" className="text-lg">
                  {SITE_META.brandMark}
                </span>
              </p>
              <p className="pt-2 font-reading text-lg italic text-fg-soft">
                “{IDENTITY.personalSignature}”
              </p>
            </div>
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
