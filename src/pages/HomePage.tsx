import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ArchiveIndex } from '../components/ArchiveIndex';
import { HeroFlowLine, TypographicBookCover } from '../components/FlowMotif';
import { ScrollReveal } from '../components/ScrollReveal';
import { ATELIER } from '../content/atelier';
import { IDENTITY } from '../content/identity';
import { PUBLISHED_BOOKS } from '../content/publications';
import { ENGINEERING_PROJECTS } from '../data/projects';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const leadBook = PUBLISHED_BOOKS[0];
  const secondaryBooks = PUBLISHED_BOOKS.slice(1);
  const featuredProject = ENGINEERING_PROJECTS[0];

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      {/* The Opening — Editorial Archive Hero */}
      <section className="relative pb-16 pt-12 md:pb-24 md:pt-16">
        <div className="flex items-center justify-between gap-6 hero-reveal">
          <p className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-muted">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-accent/70" />
            <span>{IDENTITY.name}</span>
          </p>
          <div aria-hidden="true" className="hidden items-center gap-2.5 sm:flex">
            <span className="h-px w-10 bg-rule" />
            <span className="h-1.5 w-1.5 rotate-45 bg-accent-rose" />
            <span className="h-px w-6 bg-accent/55" />
          </div>
        </div>

        <div className="mt-8 grid gap-10 hero-reveal-delay lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl font-normal leading-[1.06] tracking-tight text-fg sm:text-5xl lg:text-[4.25rem]">
              <span className="italic">A Flowing</span> Absurdist.{' '}
              <span aria-hidden="true" className="align-middle text-[0.58em] opacity-90">
                {IDENTITY.leaf}
              </span>
            </h1>
            <p className="mt-6 max-w-2xl font-reading text-xl leading-relaxed text-fg-soft sm:text-2xl">
              {IDENTITY.tagline}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-muted sm:text-sm">
              {IDENTITY.personalSignature}
            </p>
          </div>

          <div className="border border-rule bg-surface p-6 sm:p-7 lg:col-span-4">
            <p className="font-mono text-[10px] tracking-[0.16em] text-muted">
              Fragment
            </p>
            <blockquote className="mt-3 font-display text-2xl italic leading-snug text-fg sm:text-3xl">
              “{IDENTITY.heroFragment.text}”
            </blockquote>
            <div aria-hidden="true" className="my-4 h-px w-8 bg-accent-rose" />
            <p className="font-bengali text-xs text-muted">
              — {IDENTITY.heroFragment.source}
            </p>
          </div>
        </div>

        {/* Continuous fluid-stream SVG line */}
        <div className="mt-10 overflow-x-clip md:mt-14">
          <HeroFlowLine />
        </div>

        <div className="mt-6 flex flex-col justify-between gap-6 border-t border-rule pt-6 hero-reveal-late sm:flex-row sm:items-center">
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
            className="group inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap text-sm text-fg underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            <span>Read biography</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </section>

      {/* Curated Numbered Index (01–08) with Desktop Visual Preview Stage */}
      <ScrollReveal>
        <section className="py-12 md:py-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-5">
            <div>
              <p className="flex items-center gap-2.5 font-mono text-xs text-accent">
                <span aria-hidden="true" className="inline-block h-px w-4 bg-accent/70" />
                <span>Curated Index</span>
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-normal text-fg md:text-4xl">
                Eight open chapters
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-muted">
              Engineering, literature, perfumery, astronomy, philosophy, and ordinary curiosity — kept in one quiet publication.
            </p>
          </div>

          <ArchiveIndex onNavigate={onNavigate} />
        </section>
      </ScrollReveal>

      {/* Published Bengali Editions — Asymmetric Gallery Shelf */}
      <ScrollReveal>
        <section className="py-16 md:py-24">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-5">
            <div>
              <p className="flex items-center gap-2 font-mono text-xs text-muted">
                <span className="text-accent">02</span>
                <span aria-hidden="true" className="text-accent-rose">—</span>
                <span>Published Books</span>
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                Bengali Fiction
              </h2>
            </div>
            <a
              href="/writing"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('/writing');
              }}
              className="min-h-[36px] inline-flex items-center text-xs text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              View Writing &amp; Publications
            </a>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Lead Book Plate */}
            {leadBook && (
              <a
                href={`/writing/books/${leadBook.slug}`}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(`/writing/books/${leadBook.slug}`);
                }}
                className="group grid gap-6 border border-rule bg-surface p-6 transition-colors duration-300 hover:border-accent/55 sm:grid-cols-12 sm:items-center sm:p-8 lg:col-span-7"
              >
                <div className="sm:col-span-5">
                  <TypographicBookCover book={leadBook} />
                </div>
                <div className="sm:col-span-7 sm:pl-2">
                  <p className="font-mono text-[11px] text-accent">
                    Edition {leadBook.index} · {leadBook.language}
                  </p>
                  <h3 className="mt-3 font-bengali text-3xl font-medium text-fg transition-colors group-hover:text-accent sm:text-4xl">
                    {leadBook.title}
                  </h3>
                  <p className="mt-1.5 font-bengali text-base text-fg-soft">
                    {leadBook.subtitle}
                  </p>
                  <div aria-hidden="true" className="my-5 h-px w-8 bg-accent-rose" />
                  <p className="font-reading text-base leading-relaxed text-fg-soft">
                    {leadBook.description}
                  </p>
                  <p className="mt-5 text-xs text-muted">
                    {leadBook.genres.join(' · ')}
                  </p>
                </div>
              </a>
            )}

            {/* Companion Published Plates */}
            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5">
              {secondaryBooks.map((book) => (
                <a
                  key={book.slug}
                  href={`/writing/books/${book.slug}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(`/writing/books/${book.slug}`);
                  }}
                  className="group block"
                >
                  <TypographicBookCover book={book} />
                  <p className="mt-4 font-mono text-[10.5px] text-muted">
                    Edition {book.index}
                  </p>
                  <p className="mt-1 font-bengali text-xl text-fg transition-colors group-hover:text-accent">
                    {book.title}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {book.genres.join(' · ')}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Dual Exhibition Spread: B.Tech Engineering Case Study & O⁶ Atelier */}
      <ScrollReveal>
        <section className="grid gap-8 pb-16 pt-6 lg:grid-cols-12 lg:items-stretch md:pb-24">
          {/* Left: Engineering Case Study Preview */}
          {featuredProject && (
            <div className="flex flex-col justify-between border border-rule bg-surface p-8 md:p-10 lg:col-span-6">
              <div>
                <p className="flex items-center gap-2 font-mono text-xs text-muted">
                  <span className="text-accent">01</span>
                  <span aria-hidden="true" className="text-accent-rose">—</span>
                  <span>Academic Case Study</span>
                </p>
                <h2 className="mt-3 font-display text-3xl font-normal leading-tight text-fg md:text-4xl">
                  {featuredProject.shortTitle}
                </h2>
                <p className="mt-3 font-reading text-lg leading-relaxed text-fg-soft">
                  {featuredProject.tagline}
                </p>
              </div>

              <div className="my-8 border border-rule bg-[#FAF8F4] p-3">
                <img
                  src="/images/projects/fem-cbn/fig-3-3-thermo-mechanical.png"
                  alt="Coupled thermo-mechanical analysis figure from B.Tech report"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-56 w-full object-contain"
                />
                <p className="mt-2 font-mono text-[10px] text-[#77716A]">
                  B.Tech Final-Year Report · June 2025 · RERF (Affiliated to MAKAUT)
                </p>
              </div>

              <a
                href={`/engineering/projects/${featuredProject.slug}`}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(`/engineering/projects/${featuredProject.slug}`);
                }}
                className="group inline-flex min-h-[40px] items-center gap-2 self-start text-sm text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
              >
                <span>Read full case study</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          )}

          {/* Right: O⁶ Atelier Independent Perfumery */}
          <div className="flex flex-col justify-between border border-rule bg-accent-soft/45 p-8 md:p-10 lg:col-span-6">
            <div>
              <p className="flex items-center gap-2 font-mono text-xs text-muted">
                <span className="text-accent">03</span>
                <span aria-hidden="true" className="text-accent-rose">—</span>
                <span>Independent Perfumery</span>
              </p>
              <h2 className="mt-3 font-display text-4xl font-normal text-fg md:text-5xl">
                {ATELIER.name}
              </h2>
              <div aria-hidden="true" className="mt-5 h-px w-10 bg-accent/65" />

              <div className="mt-6 max-w-md space-y-3.5 font-reading text-lg leading-relaxed text-fg-soft">
                <p>
                  O⁶ Atelier is an independent perfumery project built around original formulation, olfactory architecture and creative restraint.
                </p>
                <p>
                  What began as a personal fascination with the architecture of scent evolved into an independent creative practice.
                </p>
                <p className="italic text-fg">
                  No copying. No noise. No shortcuts.
                </p>
              </div>
            </div>

            <dl className="my-8 divide-y divide-rule border-y border-rule">
              {ATELIER.hush.pyramid.map((tier) => (
                <div
                  key={tier.tier}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="font-mono text-[10.5px] tracking-[0.16em] text-muted">
                    {tier.phase}
                  </dt>
                  <dd className="font-reading text-lg text-fg">
                    {tier.notes.join(' · ')}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-[11px] text-muted">
                {ATELIER.hush.name} · {ATELIER.hush.concentration} · {ATELIER.hush.volume}
              </p>
              <a
                href="/atelier"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('/atelier');
                }}
                className="group inline-flex min-h-[40px] items-center gap-2 text-sm text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
              >
                <span>Enter O⁶ Atelier</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Personal Archive — Selected Writing Previews */}
      <ScrollReveal>
        <section className="border-t border-rule pb-20 pt-14 md:pb-24 md:pt-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="flex items-center gap-2 font-mono text-xs text-muted">
                <span aria-hidden="true" className="inline-block h-px w-4 bg-accent-rose" />
                <span>Personal Archive</span>
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal text-fg">
                Selected Writing
              </h2>
              <p className="mt-3 max-w-xs font-reading text-base leading-relaxed text-fg-soft">
                Reflections, a Bengali fragment, a dream entry, and a small page kept in memory.
              </p>
            </div>

            <div className="divide-y divide-rule border-y border-rule lg:col-span-8">
              {[
                {
                  meta: 'Personal Reflection · Bilingual',
                  title: 'Somewhere Between Connection and Withdrawal',
                  path: '/mind-meaning-absurd#somewhere-between-connection-and-withdrawal',
                },
                {
                  meta: 'Prose Fragment · Bengali',
                  title: 'Untitled Fragment',
                  path: '/writing#untitled-fragment',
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
              ].map((entry) => (
                <a
                  key={entry.path}
                  href={entry.path}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(entry.path);
                  }}
                  className="group flex min-h-[68px] items-center justify-between gap-6 py-5 transition-colors hover:text-accent"
                >
                  <div className="index-row-shift">
                    <p className="font-mono text-[11px] text-muted">{entry.meta}</p>
                    <p className="mt-1 font-display text-xl text-fg transition-colors group-hover:text-accent sm:text-2xl">
                      {entry.title}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted opacity-50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
