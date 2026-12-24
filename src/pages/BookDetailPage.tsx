import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ChapterPager } from '../components/ChapterPager';
import { TypographicBookCover } from '../components/FlowMotif';
import {
  AMAZON_AUTHOR_STORE,
  PUBLISHED_BOOKS,
  type PublishedBook,
} from '../content/publications';

interface BookDetailPageProps {
  book: PublishedBook;
  onNavigate: (path: string) => void;
}

export function BookDetailPage({ book, onNavigate }: BookDetailPageProps) {
  const otherBooks = PUBLISHED_BOOKS.filter((item) => item.slug !== book.slug);

  return (
    <div>
      {/* Full-Bleed Split Edition Showcase */}
      <section className="grid border-b border-rule lg:grid-cols-12">
        <div className="flex flex-col justify-between bg-surface-alt px-5 pb-12 pt-8 sm:px-8 lg:col-span-5 lg:border-r lg:border-rule lg:px-12 lg:py-12">
          <a
            href="/writing"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('/writing');
            }}
            className="group inline-flex min-h-[40px] items-center gap-2 self-start text-xs text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Back to Writing &amp; Publications</span>
          </a>

          <div className="mx-auto my-10 w-full max-w-[20rem] lg:sticky lg:top-24">
            <TypographicBookCover book={book} matTone="surface" />
          </div>

          <p className="text-center font-mono text-[10.5px] tracking-[0.14em] text-muted">
            Edition {book.index} · {book.language}
          </p>
        </div>

        <div className="flex flex-col justify-center bg-bg px-5 py-14 sm:px-8 lg:col-span-7 lg:px-14 lg:py-20">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
            <span className="tabular-nums text-accent">
              Published Book {book.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{book.language}</span>
          </div>

          <h1 className="mt-4 font-bengali text-5xl font-medium leading-tight text-fg sm:text-6xl">
            {book.title}
          </h1>
          <p className="mt-3 font-bengali text-2xl text-fg-soft">
            {book.subtitle}
          </p>

          <dl className="mt-9 grid gap-6 border-y border-rule py-6 sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[11px] text-muted">Author</dt>
              <dd className="mt-1 text-sm text-fg">{book.author}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-muted">Genre</dt>
              <dd className="mt-1 text-sm text-fg">{book.genres.join(' / ')}</dd>
            </div>
          </dl>

          <p className="mt-8 max-w-[58ch] font-reading text-2xl leading-relaxed text-fg-soft">
            {book.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={book.pothiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 bg-fg px-6 py-2.5 text-sm text-bg transition-opacity hover:opacity-85"
            >
              <span>Print Edition — Pothi</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={book.googlePlayUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 border border-rule bg-surface px-6 py-2.5 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <span>Ebook Edition — Google Play Books</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8">
            <a
              href={AMAZON_AUTHOR_STORE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-xs text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-fg"
            >
              <span>{AMAZON_AUTHOR_STORE.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Companion Editions */}
      <section className="bg-surface py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <p className="mb-8 font-mono text-xs text-muted">Other Published Books</p>
          <div className="grid gap-8 sm:grid-cols-2">
            {otherBooks.map((item) => (
              <a
                key={item.slug}
                href={`/writing/books/${item.slug}`}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(`/writing/books/${item.slug}`);
                }}
                className="plate-hover group grid gap-5 border border-rule bg-bg p-5 transition-colors hover:border-accent/60 sm:grid-cols-[5.5rem_1fr] sm:items-center"
              >
                <div className="hidden aspect-[2/3] w-full overflow-hidden border border-rule bg-surface p-1 sm:block">
                  {item.coverImageUrl && (
                    <img
                      src={item.coverImageUrl}
                      alt={`${item.title} — ${item.author}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  )}
                </div>
                <div>
                  <p className="text-xs text-muted">{item.genres.join(' · ')}</p>
                  <h2 className="mt-1.5 font-bengali text-3xl text-fg transition-colors group-hover:text-accent">
                    {item.title}
                  </h2>
                  <p className="mt-1 font-bengali text-sm text-fg-soft">
                    {item.subtitle}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <ChapterPager currentId="writing" onNavigate={onNavigate} />
    </div>
  );
}
