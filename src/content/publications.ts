export interface PublishedBook {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  author: string;
  language: 'Bengali';
  genres: string[];
  description: string;
  pothiUrl: string;
  googlePlayUrl: string;
  /** Optional authentic publisher/author cover URL. Leave empty to show typographic cover. */
  coverImageUrl?: string;
}

export const AMAZON_AUTHOR_STORE = {
  label: 'Explore all books on Amazon.',
  url: 'https://www.amazon.com/stores/Tuhin-Das/author/B0GD8N7ZW8/allbooks?ccs_id=3ef40af1-9c6e-412e-b0b6-8e39bf12b86b',
} as const;

export const PUBLISHED_BOOKS: PublishedBook[] = [
  {
    slug: '18-9-hz',
    index: '01',
    title: '১৮.৯ হার্জ',
    subtitle: 'একটি মনস্তাত্ত্বিক থ্রিলার',
    author: 'Tuhin Das',
    language: 'Bengali',
    genres: ['Psychological Thriller', 'Horror', 'Science Fiction'],
    description:
      'A psychological thriller built around acoustic phenomena, an unusual frequency, mortality, grief, consciousness and the uncertain boundary between physical explanations and human perception.',
    pothiUrl:
      'https://store.pothi.com/book/tuhin-das-%E0%A7%A7%E0%A7%AE%E0%A7%AF-%E0%A6%B9%E0%A6%B0%E0%A6%9C/',
    googlePlayUrl:
      'https://play.google.com/store/books/details/Tuhin_Das_%E0%A7%A7%E0%A7%AE_%E0%A7%AF_%E0%A6%B9_%E0%A6%B0_%E0%A6%9C?id=6aoCEgAAQBAJ',
    coverImageUrl: '/assets/aistudio/18.9_Hz_Front_Cover_18edcaf7.jpeg',
  },
  {
    slug: 'arigato',
    index: '02',
    title: 'আরিগাতো',
    subtitle: 'বয়ামে জমানো এক বিকেলের গল্প',
    author: 'Tuhin Das',
    language: 'Bengali',
    genres: ['Romance', 'Psychological Fiction'],
    description:
      'A story of Amrita and Soumya, two emotionally vulnerable individuals navigating unemployment, loneliness, self-worth and human connection.',
    pothiUrl:
      'https://store.pothi.com/book/tuhin-das-%E0%A6%86%E0%A6%B0%E0%A6%97%E0%A6%A4/',
    googlePlayUrl:
      'https://play.google.com/store/books/details/Tuhin_Das_%E0%A6%86%E0%A6%B0_%E0%A6%97_%E0%A6%A4?id=JaECEgAAQBAJ',
    coverImageUrl: '/assets/aistudio/Arigatow_116774ce.png',
  },
  {
    slug: 'bhatar-somoy',
    index: '03',
    title: 'ভাঁটার সময়',
    subtitle: 'একটি মনস্তাত্ত্বিক প্রেমের গল্প',
    author: 'Tuhin Das',
    language: 'Bengali',
    genres: ['Psychological Romance', 'Philosophy'],
    description:
      'A psychological and emotional narrative about relationships, insecurity, trauma, guilt and the quiet aftermath of love.',
    pothiUrl:
      'https://store.pothi.com/book/tuhin-das-%E0%A6%AD%E0%A6%9F%E0%A6%B0-%E0%A6%B8%E0%A6%AE%E0%A6%AF/',
    googlePlayUrl:
      'https://play.google.com/store/books/details/Tuhin_Das_%E0%A6%AD_%E0%A6%9F_%E0%A6%B0_%E0%A6%B8%E0%A6%AE%E0%A6%AF?id=MqgCEgAAQBAJ',
    coverImageUrl: '/assets/aistudio/Front_cover_06b6051b.png',
  },
];

export const WRITING_INTERESTS = [
  'Psychological fiction',
  'Psychological horror',
  'Dark fiction',
  'Romance',
  'Philosophical fiction',
  'Essays',
  'Poetry',
  'Personal reflections',
  'Literary experiments',
] as const;
