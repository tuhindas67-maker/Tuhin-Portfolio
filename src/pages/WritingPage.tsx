import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EmptyArchiveNotice } from '../components/EmptyArchiveNotice';
import { TypographicBookCover } from '../components/FlowMotif';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';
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
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <SectionHeader
        index="03"
        label="The Library"
        title="Writing & Publications"
        subtitle="Published Bengali books, unpublished manuscripts, original Bengali fragments, and space for future essays and poetry."
      />

      {/* Writing Interests Strip */}
      <section className="border-b border-rule py-7">
        <p className="text-xs leading-relaxed text-muted">
          {WRITING_INTERESTS.join(' · ')}
        </p>
      </section>

      {/* A. Published Books */}
      <section className="border-b border-rule py-16 md:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs text-accent">
              A — Published Books · {PUBLISHED_BOOKS.length} titles
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
              Three editions in Bengali
            </h2>
          </div>

          <a
            href={AMAZON_AUTHOR_STORE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap text-sm text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
          >
            <span>{AMAZON_AUTHOR_STORE.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Genre Filter (clean scrollable strip on mobile, wrapped on desktop) */}
        <div
          role="group"
          aria-label="Filter published books by genre"
          className="no-scrollbar mt-8 flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap"
        >
          {BOOK_FILTERS.map((filter) => {
            const active = genreFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setGenreFilter(filter)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap border px-3.5 py-1.5 text-xs transition-colors ${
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

        <div className="mt-12 space-y-14">
          {filteredBooks.map((book, idx) => (
            <article
              key={book.slug}
              className={`grid gap-10 border-t border-rule pt-12 md:grid-cols-12 md:items-center ${
                idx % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div className="mx-auto w-full max-w-[17rem] md:col-span-4 md:mx-0 md:max-w-none lg:col-span-3">
                <a
                  href={`/writing/books/${book.slug}`}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(`/writing/books/${book.slug}`);
                  }}
                  className="group block"
                >
                  <TypographicBookCover book={book} />
                </a>
              </div>

              <div className={`md:col-span-8 lg:col-span-9 ${idx % 2 === 1 ? 'md:pr-8' : 'md:pl-8'}`}>
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span className="font-mono tabular-nums text-accent">Book {book.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{book.language}</span>
                  <span aria-hidden="true">·</span>
                  <span>{book.genres.join(' / ')}</span>
                </div>

                <h3 className="mt-3 font-bengali text-4xl font-medium text-fg sm:text-5xl">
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
                </h3>

                <p className="mt-2 font-bengali text-lg text-fg-soft">
                  {book.subtitle}
                </p>

                <p className="mt-1 text-xs text-muted">Author: {book.author}</p>

                <p className="mt-5 max-w-2xl font-reading text-xl leading-relaxed text-fg-soft">
                  {book.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={book.pothiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 bg-fg px-5 py-2 text-xs text-bg transition-opacity hover:opacity-85"
                  >
                    <span>Print Edition — Pothi</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={book.googlePlayUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 border border-rule bg-surface px-5 py-2 text-xs text-fg transition-colors hover:border-accent hover:text-accent"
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
                    className="min-h-[40px] inline-flex items-center px-1 text-xs text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-fg"
                  >
                    Dedicated page
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* B. Selected Manuscripts (Unpublished) */}
      <ScrollReveal>
        <section className="border-b border-rule py-16 md:py-20">
          <div className="mb-10">
            <p className="font-mono text-xs text-muted">B — Selected Manuscripts</p>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
              Unpublished Works
            </h2>
            <p className="mt-2 text-xs text-muted">
              Status: Unpublished. Full manuscripts are not available for download.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {UNPUBLISHED_MANUSCRIPTS.map((ms) => (
              <article
                key={ms.id}
                className="grid gap-6 border border-rule bg-surface p-6 sm:grid-cols-[11rem_1fr] sm:items-start sm:p-8"
              >
                {ms.coverImageUrl && (
                  <div className="mx-auto aspect-[2/3] w-40 overflow-hidden border border-rule bg-bg p-1.5 sm:mx-0 sm:w-full">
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
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span className="font-mono">{ms.label}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-accent">Status: {ms.status}</span>
                    {ms.genre && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{ms.genre}</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-3 font-bengali text-3xl font-medium text-fg sm:text-4xl">
                    {ms.title}
                  </h3>
                  <p className="mt-1.5 font-bengali text-base text-fg-soft">
                    {ms.subtitle}
                  </p>
                  <p className="mt-1 font-bengali text-xs text-muted">{ms.author}</p>

                  <p className="mt-5 font-reading text-lg leading-relaxed text-fg-soft">
                    {ms.description}
                  </p>

                  {ms.editorialNote && (
                    <p className="mt-4 border-t border-rule pt-3 text-xs leading-relaxed text-muted">
                      {ms.editorialNote}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Fragments in Bengali */}
      <ScrollReveal>
        <section className="border-b border-rule py-16 md:py-20">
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
                className="grid gap-4 py-12 md:grid-cols-12"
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
        </section>
      </ScrollReveal>

      {/* Standalone Prose Fragments */}
      <ScrollReveal>
        <section className="border-b border-rule py-16 md:py-20">
          <div className="mb-12">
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
                className="grid scroll-mt-24 gap-8 border border-rule bg-surface p-7 sm:p-10 md:grid-cols-12 md:p-12"
              >
                <div className="md:col-span-4">
                  <p className="font-mono text-xs text-muted">{piece.category}</p>
                  <h3 className="mt-2 font-display text-2xl font-normal text-fg sm:text-3xl">
                    {piece.label}
                  </h3>
                  <p className="mt-1.5 text-xs text-muted">{piece.language}</p>
                  <div aria-hidden="true" className="mt-6 h-px w-10 bg-accent-rose" />
                </div>
                <div className="max-w-[48ch] space-y-5 md:col-span-8">
                  {piece.paragraphs.map((paragraph, idx) => (
                    <p key={`${piece.id}-${idx}`} className="bengali-prose">
                      {paragraph}
                    </p>
                  ))}
                  {piece.signature && (
                    <p className="pt-3 font-bengali text-sm text-muted">
                      {piece.signature}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Reading Notes (Passages by Other Writers) */}
      <ScrollReveal>
        <section className="border-b border-rule py-16 md:py-20">
          <div className="mb-12">
            <p className="font-mono text-xs text-muted">Kept While Reading</p>
            <h2 className="mt-2 font-display text-3xl font-normal text-fg md:text-4xl">
              Reading Notes
            </h2>
          </div>

          <div className="space-y-12">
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
      <section className="py-16">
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
      </section>
    </div>
  );
}
