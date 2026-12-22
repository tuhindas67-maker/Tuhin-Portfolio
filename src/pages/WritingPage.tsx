import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ChapterPager } from '../components/ChapterPager';
import { EmptyArchiveNotice } from '../components/EmptyArchiveNotice';
import { TypographicBookCover } from '../components/FlowMotif';
import { ScrollReveal } from '../components/ScrollReveal';
import { FUTURE_ARTICLES } from '../content/journal';
import { UNPUBLISHED_MANUSCRIPTS } from '../content/manuscripts';
import {
  AMAZON_AUTHOR_STORE,
  PUBLISHED_BOOKS,
  WRITING_INTERESTS,
} from '../content/publications';
import {
  BENGALI_FRAGMENTS,
  READING_NOTES,
  STANDALONE_PROSE_FRAGMENTS,
} from '../content/quotations';

interface WritingPageProps {
  onNavigate: (path: string) => void;
}

const BOOK_FILTERS = [
  'All',
  'Psychological Thriller',
  'Horror',
  'Science Fiction',
  'Romance',
  'Psychological Fiction',
  'Psychological Romance',
  'Philosophy',
] as const;

export function WritingPage({ onNavigate }: WritingPageProps) {
  const [genreFilter, setGenreFilter] = useState<string>('All');

  const filteredBooks = useMemo(() => {
    if (genreFilter === 'All') return PUBLISHED_BOOKS;
    return PUBLISHED_BOOKS.filter((book) => book.genres.includes(genreFilter));
  }, [genreFilter]);

  return (
    <div>
      {/* Full-Bleed Reading Room Gallery Header */}
      <section className="border-b border-rule bg-surface-alt">
        <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-12 sm:px-8 md:pb-16 md:pt-18 lg:px-14">
          <div className="exhibit-rise flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-muted">
            <span className="flex items-center gap-3">
              <span className="text-accent">03</span>
              <span aria-hidden="true" className="inline-block h-px w-6 bg-accent-rose" />
              <span>The Reading Room · The Library</span>
            </span>
            <a
              href={AMAZON_AUTHOR_STORE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
            >
              <span>{AMAZON_AUTHOR_STORE.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <h1 className="exhibit-rise-2 mt-6 max-w-4xl font-display text-4xl font-normal leading-[1.06] tracking-tight text-fg sm:text-5xl lg:text-[4.25rem]">
            Writing &amp; Publications
          </h1>

          <p className="exhibit-rise-3 mt-6 max-w-2xl font-reading text-xl leading-relaxed text-fg-soft md:text-[1.375rem]">
            Published Bengali books, unpublished manuscripts, original Bengali fragments, and space for future essays and poetry.
          </p>

          <p className="mt-8 border-t border-rule pt-5 text-xs leading-relaxed text-muted">
            {WRITING_INTERESTS.join(' · ')}
          </p>
        </div>
      </section>

      {/* Sticky Genre Filter Rail */}
      <div className="sticky top-[60px] z-30 border-b border-rule bg-bg/95 backdrop-blur-sm lg:top-16">
        <div
          role="group"
          aria-label="Filter published books by genre"
          className="no-scrollbar mx-auto flex max-w-[1440px] gap-1.5 overflow-x-auto px-5 py-3 sm:flex-wrap sm:px-8 lg:px-14"
        >
          {BOOK_FILTERS.map((filter) => {
            const active = genreFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setGenreFilter(filter)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap border px-3.5 text-xs transition-colors ${
                  active
                    ? 'border-fg bg-fg text-bg'
                    : 'border-transparent text-muted hover:border-rule hover:bg-surface hover:text-fg'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* A. Published Books — Alternating Full-Bleed Gallery Spreads */}
      <section className="divide-y divide-rule border-b border-rule">
        {filteredBooks.map((book, idx) => (
          <article
            key={book.slug}
            className={idx % 2 === 0 ? 'bg-bg' : 'bg-surface'}
          >
            <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-8 md:grid-cols-12 md:items-center md:gap-14 md:py-24 lg:px-14">
              <div
                className={`mx-auto w-full max-w-[18rem] md:col-span-4 md:mx-0 md:max-w-none lg:col-span-4 ${
                  idx % 2 === 1 ? 'md:order-2' : ''
                }`}
              >
                <a
                  href={`/writing/books/${book.slug}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(`/writing/books/${book.slug}`);
                  }}
                  className="plate-hover group block"
                >
                  <TypographicBookCover
                    book={book}
                    matTone={idx % 2 === 0 ? 'surface' : 'bg'}
                  />
                </a>
              </div>

              <div
                className={`md:col-span-8 lg:col-span-8 ${
                  idx % 2 === 1 ? 'md:order-1 md:pr-8' : 'md:pl-8'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
                  <span className="tabular-nums text-accent">
                    Edition {book.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{book.language}</span>
                  <span aria-hidden="true">·</span>
                  <span>{book.genres.join(' / ')}</span>
                </div>

                <h2 className="mt-4 font-bengali text-4xl font-medium text-fg sm:text-5xl">
                  <a
                    href={`/writing/books/${book.slug}`}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(`/writing/books/${book.slug}`);
                    }}
                    className="transition-colors hover:text-accent"
                  >
                    {book.title}
                  </a>
                </h2>

                <p className="mt-2 font-bengali text-xl text-fg-soft">
                  {book.subtitle}
                </p>

                <p className="mt-1.5 text-xs text-muted">Author: {book.author}</p>

                <div aria-hidden="true" className="my-6 h-px w-12 bg-accent-rose" />

                <p className="max-w-2xl font-reading text-xl leading-relaxed text-fg-soft">
                  {book.description}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href={book.pothiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 bg-fg px-5 text-xs text-bg transition-opacity hover:opacity-85"
                  >
                    <span>Print Edition — Pothi</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={book.googlePlayUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 border border-rule bg-bg px-5 text-xs text-fg transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>Ebook Edition — Google Play Books</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={`/writing/books/${book.slug}`}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(`/writing/books/${book.slug}`);
                    }}
                    className="inline-flex min-h-[40px] items-center px-1 text-xs text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-fg"
                  >
                    Dedicated page
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* B. Unpublished Manuscripts — Inverted Polarity Gallery Diptych */}
      <ScrollReveal>
        <section className="polarity-inverted bg-fg py-16 text-bg md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-bg/20 pb-6">
              <div>
                <p className="font-mono text-xs text-bg/70">
                  B · Selected Manuscripts
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal md:text-4xl">
                  Unpublished Works
                </h2>
              </div>
              <p className="text-xs text-bg/70">
                Status: Unpublished. Full manuscripts are not available for download.
              </p>
            </div>

            <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
              {UNPUBLISHED_MANUSCRIPTS.map((ms) => (
                <article
                  key={ms.id}
                  className="grid gap-7 border border-bg/20 bg-bg/5 p-6 sm:grid-cols-[12rem_1fr] sm:items-start sm:p-8"
                >
                  {ms.coverImageUrl && (
                    <div className="mx-auto aspect-[2/3] w-44 overflow-hidden border border-bg/25 bg-bg/10 p-1.5 sm:mx-0 sm:w-full">
                      <img
                        src={ms.coverImageUrl}
                        alt={`${ms.title} — ${ms.author}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}

                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-bg/70">
                      <span>{ms.label}</span>
                      <span aria-hidden="true">·</span>
                      <span>Status: {ms.status}</span>
                      {ms.genre && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{ms.genre}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-3 font-bengali text-3xl font-medium sm:text-4xl">
                      {ms.title}
                    </h3>
                    <p className="mt-1.5 font-bengali text-base text-bg/80">
                      {ms.subtitle}
                    </p>
                    <p className="mt-1 font-bengali text-xs text-bg/65">
                      {ms.author}
                    </p>

                    <p className="mt-5 font-reading text-lg leading-relaxed text-bg/85">
                      {ms.description}
                    </p>

                    {ms.editorialNote && (
                      <p className="mt-5 border-t border-bg/20 pt-3 text-xs leading-relaxed text-bg/70">
                        {ms.editorialNote}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Fragments in Bengali — Broadsheet Excerpt Wall */}
      <ScrollReveal>
        <section className="border-b border-rule bg-bg py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="mb-12">
              <p className="font-mono text-xs text-accent">Original Excerpts</p>
              <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                Fragments in Bengali
              </h2>
            </div>

            <div className="divide-y divide-rule border-y border-rule">
              {BENGALI_FRAGMENTS.map((fragment) => (
                <figure
                  key={fragment.id}
                  className="grid gap-6 py-14 md:grid-cols-12 md:items-start"
                >
                  <div className="font-mono text-xs tabular-nums text-accent md:col-span-2">
                    {fragment.index}
                  </div>
                  <div className="md:col-span-10">
                    <blockquote className="bengali-quote max-w-[44ch]">
                      “{fragment.text}”
                    </blockquote>
                    <figcaption className="mt-5 font-bengali text-sm text-muted">
                      — {fragment.source}
                      {fragment.context && (
                        <span className="ml-2 font-sans text-xs">
                          ({fragment.context})
                        </span>
                      )}
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Standalone Prose Fragments — Single-Sheet Chapbook Leaf */}
      <ScrollReveal>
        <section className="border-b border-rule bg-surface-alt py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="mb-12 text-center">
              <p className="font-mono text-xs text-accent">Independent Writing</p>
              <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                Prose Fragments
              </h2>
            </div>

            <div className="space-y-12">
              {STANDALONE_PROSE_FRAGMENTS.map((piece) => (
                <article
                  key={piece.id}
                  id={piece.id}
                  className="mx-auto max-w-3xl scroll-mt-24 border border-rule bg-surface px-7 py-12 sm:px-14 sm:py-16"
                >
                  <div className="border-b border-rule pb-6 text-center">
                    <p className="font-mono text-[11px] tracking-[0.14em] text-muted">
                      {piece.category} · {piece.language}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-normal text-fg">
                      {piece.label}
                    </h3>
                  </div>
                  <div className="mx-auto mt-9 max-w-[48ch] space-y-5">
                    {piece.paragraphs.map((paragraph, idx) => (
                      <p key={`${piece.id}-${idx}`} className="bengali-prose">
                        {paragraph}
                      </p>
                    ))}
                    {piece.signature && (
                      <p className="pt-4 text-right font-bengali text-sm text-muted">
                        {piece.signature}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Reading Notes — Quiet Pinned Slip on Soft Rose Wash */}
      <ScrollReveal>
        <section className="border-b border-rule bg-accent-soft/55 py-16 md:py-24">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="mb-12">
              <p className="font-mono text-xs text-muted">Kept While Reading</p>
              <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
                Reading Notes
              </h2>
            </div>

            {READING_NOTES.map((note) => (
              <figure
                key={note.id}
                id={`reading-note-${note.id}`}
                className="grid scroll-mt-24 gap-8 border-y border-rule py-12 md:grid-cols-12"
              >
                <div className="font-mono text-xs text-muted md:col-span-4">
                  Saved Passage
                </div>
                <div className="md:col-span-8">
                  <blockquote className="max-w-[54ch] space-y-2.5 font-reading text-xl leading-relaxed text-fg sm:text-[1.3125rem]">
                    {note.lines.map((line, idx) => (
                      <p key={`${note.id}-${idx}`}>
                        {idx === 0
                          ? `“${line}`
                          : idx === note.lines.length - 1
                            ? `${line}”`
                            : line}
                      </p>
                    ))}
                  </blockquote>
                  <figcaption className="mt-6 text-sm text-muted">
                    • {note.attribution}
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* C. Future Writing & Essays */}
      <section className="bg-bg py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="mb-8">
            <p className="font-mono text-xs text-muted">C — Future Writing &amp; Essays</p>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
              Essays, poetry &amp; reflections
            </h2>
          </div>

          {FUTURE_ARTICLES.length > 0 ? (
            <div className="divide-y divide-rule border-y border-rule">
              {FUTURE_ARTICLES.map((article) => (
                <a
                  key={article.slug}
                  href={`/writing/articles/${article.slug}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(`/writing/articles/${article.slug}`);
                  }}
                  className="group block py-7"
                >
                  <p className="text-xs text-muted">
                    {article.language} · {article.category} · {article.publishedDate}
                  </p>
                  <h3
                    className={`mt-2 text-3xl text-fg transition-colors group-hover:text-accent ${
                      article.language === 'Bengali' ? 'font-bengali' : 'font-display'
                    }`}
                  >
                    {article.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm text-fg-soft">
                    {article.excerpt}
                  </p>
                </a>
              ))}
            </div>
          ) : (
            <EmptyArchiveNotice
              message="Notes will appear here as they are written."
              guidance="Add future essays, poetry, or reflections inside FUTURE_ARTICLES in src/content/journal.ts."
            />
          )}
        </div>
      </section>

      <ChapterPager currentId="writing" onNavigate={onNavigate} />
    </div>
  );
}
