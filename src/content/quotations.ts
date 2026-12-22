export interface BengaliFragment {
  id: string;
  index: string;
  text: string;
  source: string;
  context?: string;
}

/**
 * Original Bengali excerpts preserved verbatim.
 * Do not rewrite, translate, or alter punctuation.
 */
export const BENGALI_FRAGMENTS: BengaliFragment[] = [
  {
    id: 'fragment-01',
    index: '01',
    text: 'কোনো ফুল ছিঁড়বেন না। শুধু দেখবেন। কারণ ফুল ছেঁড়া মানে শুধু বাস্তুতন্ত্রের ক্ষতি নয়, বরং একটা ছন্দ ভেঙে ফেলা। আর ছন্দপতনের ইঞ্জিনিয়ারিং আমরা কেউ পড়িনি।',
    source: 'নীলকান্তের ঘ্রাণ — লেখকের কথা',
  },
  {
    id: 'fragment-02',
    index: '02',
    text: 'আমি এখনো কোনো ভূত-ঈশ্বরে বিশ্বাস করি না। কিন্তু অস্বীকার করি না যে বাস্তবতার ঠিক নীচের স্তরটিতে একটি নীল কাঁপন আছে, যাকে যুক্তি দিয়ে মাপা যায় না। শুধু ভালোবাসা আর নম্রতা দিয়ে তাকে স্পর্শ করা যায়।',
    source: 'নীলকান্তের ঘ্রাণ — তুহিনের ডায়েরির শেষ লাইন',
    context: 'Fictional diary passage within the manuscript.',
  },
  {
    id: 'fragment-03',
    index: '03',
    text: 'ইস্পাতের টান, ফ্লুইডের প্রবাহ আর তাপগতিবিদ্যার সমীকরণই আমার চোখে পৃথিবীটাকে মাপতে শিখিয়েছে।',
    source: '১১:০৩ — লেখকের কথা',
  },
  {
    id: 'fragment-04',
    index: '04',
    text: 'আমি স্রষ্টা নই, আমি কেবল সেই বোবা শহরের জমে থাকা দীর্ঘশ্বাসগুলোকে ভাষা দিয়েছি।',
    source: '১১:০৩ — লেখকের কথা',
  },
];

export const ENGLISH_QUOTATIONS = [
  {
    id: 'camus',
    text: 'I rebel, therefore we exist.',
    attribution: 'Albert Camus',
  },
  {
    id: 'flow',
    text: 'Not soul. Flow.',
    attribution: 'নীলকান্তের ঘ্রাণ',
  },
  {
    id: 'still-learning',
    text: 'Still learning. Still questioning.',
    attribution: 'Tuhin Das',
  },
  {
    id: 'atelier-credo',
    text: 'No copying. No noise. No shortcuts.',
    attribution: 'O⁶ Atelier',
  },
] as const;

export interface ProseFragment {
  id: string;
  label: string;
  category: string;
  language: 'Bengali' | 'English' | 'Bilingual';
  paragraphs: string[];
  signature?: string;
}

/**
 * Standalone original prose fragments preserved verbatim.
 */
export const STANDALONE_PROSE_FRAGMENTS: ProseFragment[] = [
  {
    id: 'untitled-fragment',
    label: 'Untitled Fragment',
    category: 'Prose Fragment',
    language: 'Bengali',
    paragraphs: [
      'অতর্কিতেই বটের ছায়ার আস্তরণ খসে পড়ে, মৌনতার প্রতিবাদে স্বেচ্ছাচারিতার প্রলাপ তখন নিয়মমাফিক কড়া নাড়ে। প্রাচীন গির্জার ভেঙে যাওয়া স্তম্ভগুলোর গায়ে সময়ের আয়ুরেখা, রেখাগুলো আমরণ গেয়ে চলে এক অদ্ভুত গান।',
      'সেই গানটার জন্ম এক বদ্ধ ঘরে, যেখানে শব্দের অনুরণন নিষেধ। তবু চিন্তার ঘেরাটোপে আটকে থাকা এক নিস্তেজ শরীরের মাথার ভেতর ফ্রয়েডীয় ভাবনাগুলো ঘুরে বেড়ায়। শহরের কোথাও, কোনও এক অচেনা মজলিসে একটা বাচ্চা মেয়ে অসম্ভব প্রেমের গান গেয়ে চলেছে। অন্য কোথাও এক যুবক সিগারেটের ধোঁয়া ছাড়তে ছাড়তে চলে যায়।',
      'একাকিত্বের সাক্ষ্যপ্রমাণ দিতে মানুষ ভিড় করে এক দরজা থেকে আরেক দরজায়। চৌকাঠ পেরোলেই কোথাও বিদ্রূপের ইঙ্গিত, কোথাও ভিতরের ঘর থেকে ভেসে আসে ভায়োলিনের সুর। শতাব্দীপ্রাচীন ধ্রুবতারাও উন্মত্ত আকাশে দিক হারায়, শেষে মরীচিকার মতো মিলিয়ে যায়।',
    ],
    signature: '© তুহিন\'২৬',
  },
];

export interface ReadingNote {
  id: string;
  lines: string[];
  attribution: string;
}

/**
 * Saved passages and reading notes from other writers.
 * Strictly separated from original writings. Do not invent sources, books, or translators.
 */
export const READING_NOTES: ReadingNote[] = [
  {
    id: 'rilke',
    lines: [
      'God speaks to each of us as he makes us, then walks with us silently out of the night.',
      'These are the words we dimly hear:',
      'You, sent out beyond your recall, go to the limits of your longing. Embody me.',
      'Flare up like a flame and make big shadows I can move in.',
      'Let everything happen to you: beauty and terror. Just keep going. No feeling is final.',
      'Don\'t let yourself lose me.',
      'Nearby is the country they call life. You will know it by its seriousness.',
      'Give me your hand.',
    ],
    attribution: 'Rainer Maria Rilke',
  },
];

