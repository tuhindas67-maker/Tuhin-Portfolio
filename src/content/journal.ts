export interface ArticleEntry {
  slug: string;
  title: string;
  subtitle?: string;
  language: 'English' | 'Bengali' | 'Bilingual';
  category: 'Essay' | 'Poetry' | 'Reflection' | 'Literary Experiment' | 'Prose Fragment';
  publishedDate: string;
  excerpt: string;
  paragraphs: string[];
  signature?: string;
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

export const FUTURE_ARTICLES: ArticleEntry[] = [
  {
    slug: 'nirbak',
    title: 'Nirbak',
    language: 'Bengali',
    category: 'Prose Fragment',
    publishedDate: '2026',
    excerpt:
      'অতর্কিতেই বটের ছায়ার আস্তরণ খসে পড়ে, মৌনতার প্রতিবাদে স্বেচ্ছাচারিতার প্রলাপ তখন নিয়মমাফিক কড়া নাড়ে।',
    paragraphs: [
      'অতর্কিতেই বটের ছায়ার আস্তরণ খসে পড়ে, মৌনতার প্রতিবাদে স্বেচ্ছাচারিতার প্রলাপ তখন নিয়মমাফিক কড়া নাড়ে। প্রাচীন গির্জার ভেঙে যাওয়া স্তম্ভগুলোর গায়ে সময়ের আয়ুরেখা, রেখাগুলো আমরণ গেয়ে চলে এক অদ্ভুত গান।',
      'সেই গানটার জন্ম এক বদ্ধ ঘরে, যেখানে শব্দের অনুরণন নিষেধ। তবু চিন্তার ঘেরাটোপে আটকে থাকা এক নিস্তেজ শরীরের মাথার ভেতর ফ্রয়েডীয় ভাবনাগুলো ঘুরে বেড়ায়। শহরের কোথাও, কোনও এক অচেনা মজলিসে একটা বাচ্চা মেয়ে অসম্ভব প্রেমের গান গেয়ে চলেছে। অন্য কোথাও এক যুবক সিগারেটের ধোঁয়া ছাড়তে ছাড়তে চলে যায়।',
      'একাকিত্বের সাক্ষ্যপ্রমাণ দিতে মানুষ ভিড় করে এক দরজা থেকে আরেক দরজায়। চৌকাঠ পেরোলেই কোথাও বিদ্রূপের ইঙ্গিত, কোথাও ভিতরের ঘর থেকে ভেসে আসে ভায়োলিনের সুর। শতাব্দীপ্রাচীন ধ্রুবতারাও উন্মত্ত আকাশে দিক হারায়, শেষে মরীচিকার মতো মিলিয়ে যায়।',
    ],
    signature: '© তুহিন\'২৬',
  },
];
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
