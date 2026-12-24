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

