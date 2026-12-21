export interface ArticleEntry {
  slug: string;
  title: string;
  subtitle?: string;
  language: 'English' | 'Bengali' | 'Bilingual';
  category: 'Essay' | 'Poetry' | 'Reflection' | 'Literary Experiment';
  publishedDate: string;
  excerpt: string;
  paragraphs: string[];
  tags?: string[];
}

export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  body: string;
}

export const EMPTY_JOURNAL_MESSAGE = 'Notes will appear here as they are written.';

/**
 * Intentionally empty — add genuine future essays, poetry, and journal entries here.
 */
export const FUTURE_ARTICLES: ArticleEntry[] = [];
export const JOURNAL_ENTRIES: JournalEntry[] = [];
