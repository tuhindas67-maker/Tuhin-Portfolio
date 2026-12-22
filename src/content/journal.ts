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
  category?: string;
  body?: string;
  paragraphs?: string[];
}

export const EMPTY_JOURNAL_MESSAGE = 'Notes will appear here as they are written.';

/**
 * Genuine personal journal entries.
 * Do not invent years, dates, or interpretations.
 */
export const FUTURE_ARTICLES: ArticleEntry[] = [];
export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: '29th-september',
    date: '29th September',
    title: '29th September',
    category: 'Dream Journal',
    paragraphs: [
      'Today I dreamt of a place I left behind seven years ago, my classroom. I saw my English teacher once more, standing at the front, dictating questions on voice change and narration. We, her students, answered eagerly by raising our hands. Just as I always used to, I raised mine first and gave the correct answers.',
      'One of my old friends sat beside me. I leaned toward him and asked, “Should I wear the school uniform, or just jeans?” He smiled and said, “Jeans.”',
      'Every question Ma’am asked, I was the first to reply, and she nodded with pride. At one point she said, “Tuhin, you’ve remained at the top even after all these years.”',
      'Then she asked us to share something creative we had once written. I walked up to her and said, “Echoes of Niflheim are engulfing me.” She paused, looked at me with admiration, and told the class how beautiful those words were, that they deserved a place in my longer works.',
      'Suddenly, from the back of the room, I heard a voice I did not expect, my ex, who had never actually studied in our batch. She said softly, “Ma’am, he’s always like that. He writes beautifully.”',
      'I woke with her words still echoing in my mind.',
    ],
  },
];
