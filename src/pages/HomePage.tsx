import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HeroFlowLine, TypographicBookCover } from '../components/FlowMotif';
import { ScrollReveal } from '../components/ScrollReveal';
import { ATELIER } from '../content/atelier';
import { IDENTITY } from '../content/identity';
import { SECTION_NAV } from '../content/navigation';
import { PUBLISHED_BOOKS } from '../content/publications';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="mx-auto max-w-6xl px-6 md:px-10">
      {/* The Opening — Editorial Hero */}
      <section className="relative pb-16 pt-14 md:pb-24 md:pt-20">
        <div className="flex flex-col justify-between gap-8 hero-reveal md:flex-row md:items-start">
          <div>
            <p className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-muted">
              <span aria-hidden="true" className="inline-block h-px w-6 bg-accent/70" />
              <span>{IDENTITY.name}</span>
            </p>
            <h1 className="mt-4 font-display text-4xl font-normal leading-[1.06] tracking-tight text-fg sm:text-5xl lg:text-[4.25rem]">
              <span className="italic">A Flowing</span> Absurdist.{' '}
              <span aria-hidden="true" className="align-middle text-[0.58em] opacity-90">
                {IDENTITY.leaf}
              </span>
            </h1>
          </div>

          <div
            aria-hidden="true"
            className="flex items-center gap-2.5 self-start md:self-auto md:pt-8"
          >
            <span className="h-px w-10 bg-accent/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-accent-rose" />
            <span className="h-px w-4 bg-rule" />
          </div>
        </div>

        <div className="mt-9 grid gap-10 hero-reveal-delay lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="max-w-xl font-reading text-xl leading-relaxed text-fg-soft sm:text-2xl">
              {IDENTITY.tagline}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-muted sm:text-sm">
              {IDENTITY.personalSignature}
            </p>
          </div>

          <div className="border-t border-accent-rose/70 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:border-l-accent-rose/70 lg:pl-8 lg:pt-0">
            <blockquote className="font-display text-2xl italic text-fg sm:text-3xl">
              “{IDENTITY.heroFragment.text}”
            </blockquote>
            <p className="mt-2 font-bengali text-xs text-muted">
              — {IDENTITY.heroFragment.source}
            </p>
          </div>
        </div>

        {/* Continuous fluid-stream SVG line */}
        <div className="mt-10 md:mt-12">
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
            className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm text-fg underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            <span>Read biography</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </section>

      {/* Editorial Directory Overview */}
      <ScrollReveal>
        <section className="py-12 md:py-16">
          <div className="border border-rule bg-surface px-6 py-12 md:px-12 md:py-16">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="flex items-center gap-2.5 font-mono text-xs text-accent">
                  <span aria-hidden="true" className="inline-block h-px w-4 bg-accent/70" />
                  <span>Contents</span>
                </p>
                <h2 className="mt-3 font-display text-3xl font-normal text-fg md:text-4xl">
                  Eight open chapters
                </h2>
                <p className="mt-4 max-w-xs font-reading text-lg leading-relaxed text-fg-soft">
                  Engineering, literature, perfumery, astronomy, philosophy, and ordinary curiosity — kept in one quiet publication.
                </p>
                <div
                  aria-hidden="true"
                  className="mt-8 hidden h-px w-12 bg-accent-rose lg:block"
                />
              </div>

              <div className="divide-y divide-rule border-y border-rule lg:col-span-8">
                {SECTION_NAV.map((item) => (
                  <a
                    key={item.id}
                    href={item.path}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 px-2 py-5 transition-colors hover:bg-surface-alt/55 md:grid-cols-[3rem_15rem_1fr_auto] md:gap-6 md:px-3"
                  >
                    <span className="font-mono text-xs tabular-nums text-accent/85">
                      {item.numeral}
                    </span>
                    <span className="font-display text-xl text-fg transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent sm:text-2xl">
                      {item.label}
                    </span>
                    <span className="hidden text-sm leading-relaxed text-muted md:block">
                      {item.description}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted opacity-45 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Published Writing Preview */}
      <ScrollReveal>
        <section className="py-16 md:py-24">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-rule pb-5">
            <div>
              <p className="flex items-center gap-2 font-mono text-xs text-muted">
                <span className="text-accent">03</span>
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
              className="text-xs text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              View Writing &amp; Publications
            </a>
          </div>

          <div className="mt-12 grid gap-12 sm:grid-cols-3">
            {PUBLISHED_BOOKS.map((book) => (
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
                <p className="mt-5 text-xs text-muted">
                  {book.genres.join(' · ')}
                </p>
                <p className="mt-1 font-bengali text-lg text-fg transition-colors group-hover:text-accent">
                  {book.title}
                </p>
              </a>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* 04 — O⁶ Atelier Independent Perfumery */}
      <ScrollReveal>
        <section className="pb-16 pt-6 md:pb-24 md:pt-10">
          <div className="grid border border-rule bg-surface lg:grid-cols-12">
            {/* Left: O⁶ Atelier Identity & Editorial Description */}
            <div className="border-b border-rule bg-accent-soft/50 p-8 md:p-12 lg:col-span-6 lg:border-b-0 lg:border-r">
              <p className="flex items-center gap-2 font-mono text-xs text-muted">
                <span className="text-accent">04</span>
                <span aria-hidden="true" className="text-accent-rose">—</span>
                <span>Independent Perfumery</span>
              </p>
              <h2 className="mt-3 font-display text-4xl font-normal text-fg md:text-5xl">
                {ATELIER.name}
              </h2>
              <div aria-hidden="true" className="mt-5 h-px w-10 bg-accent/65" />

              <div className="mt-6 max-w-md space-y-4 font-reading text-lg leading-relaxed text-fg-soft">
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

              <a
                href="/atelier"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('/atelier');
                }}
                className="group mt-9 inline-flex items-center gap-2 text-sm text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
              >
                <span>Enter O⁶ Atelier</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Right: HUSH Release & Olfactory Structure Teaser */}
            <div className="flex flex-col justify-between p-8 md:p-12 lg:col-span-6">
              <div>
                <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-accent">
                  <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rotate-45 bg-accent-rose" />
                  <span>HUSH</span>
                </p>
                <p className="mt-2 font-display text-2xl font-normal text-fg">
                  First brand release.
                </p>
                <p className="mt-1.5 font-mono text-xs text-muted">
                  Extrait de Parfum · 25% · 30 ml · Eau Lactée.
                </p>
              </div>

              <dl className="mt-10 divide-y divide-rule border-y border-rule">
                <div className="py-4">
                  <dt className="font-mono text-[10.5px] tracking-[0.18em] text-muted">
                    OPENING
                  </dt>
                  <dd className="mt-1.5 font-reading text-lg text-fg">
                    Bergamot · Grapefruit · Ginger · Pink Pepper
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="font-mono text-[10.5px] tracking-[0.18em] text-muted">
                    HEART
                  </dt>
                  <dd className="mt-1.5 font-reading text-lg text-fg">
                    Orris · Lavender · Clary Sage · Jasmine Sambac
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="font-mono text-[10.5px] tracking-[0.18em] text-muted">
                    BASE
                  </dt>
                  <dd className="mt-1.5 font-reading text-lg text-fg">
                    Vetiver · Tonka Bean · Sandalwood
                  </dd>
                </div>
              </dl>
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
                  className="group flex items-baseline justify-between gap-6 py-5 transition-colors hover:text-accent"
                >
                  <div>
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
