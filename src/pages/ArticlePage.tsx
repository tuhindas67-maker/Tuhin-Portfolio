import { ArrowLeft } from 'lucide-react';
import { ChapterPager } from '../components/ChapterPager';
import { ReadingProgress } from '../components/ReadingProgress';
import { type ArticleEntry } from '../content/journal';

interface ArticlePageProps {
  article: ArticleEntry;
  onNavigate: (path: string) => void;
}

export function ArticlePage({ article, onNavigate }: ArticlePageProps) {
  const isBengali = article.language === 'Bengali';

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
        <div className="pt-10 md:pt-12">
          <a
            href="/writing"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('/writing');
            }}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Writing &amp; Publications</span>
          </a>
        </div>

        <header className="border-b border-rule pb-10 pt-8">
          <p className="text-xs text-muted">
            {article.language} · {article.category} · {article.publishedDate}
          </p>
          <h1
            className={`mt-4 font-normal text-fg ${
              isBengali
                ? 'font-bengali text-4xl leading-snug sm:text-5xl'
                : 'font-display text-4xl leading-tight sm:text-6xl'
            }`}
          >
            {article.title}
          </h1>
          {article.subtitle && (
            <p className="mt-3 font-reading text-xl italic text-fg-soft">
              {article.subtitle}
            </p>
          )}
        </header>

        <div className="max-w-[65ch] space-y-6 py-12">
          {article.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className={`${
                isBengali ? 'bengali-prose' : 'literary-prose'
              } ${!isBengali && idx === 0 ? 'literary-dropcap' : ''}`}
            >
              {paragraph}
            </p>
          ))}
          {article.signature && (
            <p
              className={`pt-4 text-right text-sm text-muted ${
                isBengali ? 'font-bengali' : 'font-mono text-xs'
              }`}
            >
              {article.signature}
            </p>
          )}
        </div>
      </article>
      <ChapterPager currentId="writing" onNavigate={onNavigate} />
    </>
  );
}
