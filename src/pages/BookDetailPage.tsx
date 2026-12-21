import { ArrowLeft, ArrowUpRight } from 'lucide-react';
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
    <div className="mx-auto max-w-6xl px-6 md:px-10">
      <div className="pt-10 md:pt-12">
        <a
          href="/writing"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('/writing');
          }}
          className="inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Writing &amp; Publications</span>
        </a>
      </div>

      <section className="grid gap-12 border-b border-rule pb-16 pt-10 md:grid-cols-12 md:items-start">
        <div className="md:col-span-4">
          <TypographicBookCover book={book} />
        </div>

        <div className="md:col-span-8 md:pl-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <span className="font-mono tabular-nums">Published Book {book.index}</span>
            <span aria-hidden="true">·</span>
            <span>{book.language}</span>
          </div>

          <h1 className="mt-4 font-bengali text-5xl font-medium leading-tight text-fg sm:text-6xl">
            {book.title}
          </h1>
          <p className="mt-3 font-bengali text-2xl text-fg-soft">
            {book.subtitle}
          </p>

          <dl className="mt-8 grid gap-6 border-y border-rule py-5 sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[11px] text-muted">Author</dt>
              <dd className="mt-1 text-sm text-fg">{book.author}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-muted">Genre</dt>
              <dd className="mt-1 text-sm text-fg">{book.genres.join(' / ')}</dd>
            </div>
          </dl>

          <p className="mt-8 max-w-2xl font-reading text-2xl leading-relaxed text-fg-soft">
            {book.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={book.pothiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-fg px-5 py-2.5 text-sm text-bg transition-opacity hover:opacity-85"
            >
              <span>Print Edition — Pothi</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={book.googlePlayUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-rule px-5 py-2.5 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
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
              className="inline-flex items-center gap-1.5 text-xs text-muted underline decoration-rule underline-offset-4 transition-colors hover:text-fg"
            >
              <span>{AMAZON_AUTHOR_STORE.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-14">
        <p className="mb-8 font-mono text-xs text-muted">Other Published Books</p>
        <div className="grid gap-10 sm:grid-cols-2">
          {otherBooks.map((item) => (
            <a
              key={item.slug}
              href={`/writing/books/${item.slug}`}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(`/writing/books/${item.slug}`);
              }}
              className="group border-t border-rule pt-6"
            >
              <p className="text-xs text-muted">{item.genres.join(' · ')}</p>
              <h2 className="mt-2 font-bengali text-3xl text-fg transition-colors group-hover:text-accent">
                {item.title}
              </h2>
              <p className="mt-1 font-bengali text-sm text-fg-soft">{item.subtitle}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
