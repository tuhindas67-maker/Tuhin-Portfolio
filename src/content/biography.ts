export interface EducationEntry {
  index: string;
  degree: string;
  field: string;
  graduationYear: string;
}

export interface EmploymentEntry {
  index: string;
  organization: string;
  period: string;
  heading: string;
  scope: string[];
  note: string;
}

export const BIOGRAPHY_ENGLISH = [
  'I am Tuhin Das. Mechanical engineering is what I was trained in; writing, teaching, and perfumery are what kept following me around afterward. Somewhere along the way, I began calling myself a Flowing Absurdist. It is a neater phrase than I have probably earned.',
  'Staying inside one discipline has never come easily. Engineering taught me to look at the physical world through mechanics, fluid flow, heat transfer, energy, and the stubborn habits of real systems. More usefully, it cured me of assuming reality cares much for a clean hypothesis. Things buckle, leak, dissipate, and move however they move, whether or not the explanation on paper sounds persuasive.',
  'When I step away from physical systems, the questions get less cooperative. Psychology, philosophy, and literature give me different angles on consciousness, memory, perception, identity, belief, and existence — none of which sit quietly inside an equation. What holds my attention most is the way we build a sense of meaning, how quickly an assumption starts posing as a fact, and how often certainty turns out to be ordinary familiarity in better clothes.',
  'I write in Bengali and English: mostly psychological fiction, philosophical narratives, and the occasional piece that starts with no clear idea of what it wants to become. Writing, for me, is less about delivering a settled opinion than finding out what I actually think. More often than not, the sentence at the end politely disagrees with the one I intended to write.',
  'Perfumery asks a quieter version of the same question through raw material, chemistry, proportion, volatility, and memory. A formula rarely behaves with the obedience a calculation suggests, and I enjoy that narrow margin between what can be weighed on a scale and what only makes sense in the air.',
  'Since childhood, astronomy and astrophysics have kept pulling my attention upward. Over the years that habit wandered into classical physics, quantum mechanics, cosmology, complex systems, and thought experiments that are considerably easier to entertain than to solve. Alongside all this sit coffee, music, audio technology, small bouts of experimentation, and an ongoing weakness for questions with no obvious use before tomorrow morning.',
  'Being curious about a subject, I keep reminding myself, is not the same thing as knowing it well. I read, pay attention, sketch out half-formed views, occasionally argue myself out of them, and try not to grow too protective of the ones that survive. Most questions turn out to have more floor underneath them than expected.',
  'A Flowing Absurdist is not a finished portrait; if anything, it is a working ledger of contradictions, half-understood subjects, things built, things discarded, and questions I have not quite managed to put down. I do not know where the current is heading, and for now, I am not looking for another equation to measure it.',
] as const;

export const BIOGRAPHY_BENGALI = [
  'আমি তুহিন দাস। পড়াশোনায় যন্ত্রপ্রকৌশলী, আর নিজের অভ্যাস ও কৌতূহলের কারণে লেখক, শিক্ষক এবং স্বাধীন পারফিউমার। নিজের পরিচয়টা গুছিয়ে বলতে বসলেই মনে হয় কথাগুলো একটু বেশি পরিপাটি শোনাচ্ছে। তাই আপাতত নিজেকে A Flowing Absurdist বলেই পরিচয় দিই, যদিও নামটা মানুষটার তুলনায় অনেকটাই বেশি গোছানো।',
  'একটা বিষয়ের ভেতরে বেশিক্ষণ আটকে থাকা আমার স্বভাবে নেই। যন্ত্রপ্রকৌশল আমাকে বলবিদ্যা, তরল পদার্থের প্রবাহ, তাপ সঞ্চালন, শক্তি এবং বিভিন্ন ব্যবস্থার বাস্তব আচরণ বুঝতে সাহায্য করেছে। একটা জিনিস কীভাবে কাজ করে, কোথায় গিয়ে তার সীমা আসে, আর কখন আমাদের হিসাব মিলতে চায় না, সেসবই শেখার চেষ্টা করেছি। সমীকরণের প্রতি ভালো লাগা থাকলেও একটা কথা ধীরে ধীরে বুঝেছি, বাস্তব পৃথিবী আমাদের সুন্দর ব্যাখ্যাগুলোর কথা সবসময় শোনে না। কাগজের যুক্তি যতই শক্ত হোক, জিনিসপত্র ক্ষয় হয়, বেঁকে যায়, ছড়িয়ে পড়ে, নিজের মতো করেই চলে।',
  'যন্ত্রের জগৎ ছেড়ে একটু বাইরে এলেই সেই হিসাব না মেলার ব্যাপারটা আরও স্পষ্ট হয়ে ওঠে। মনস্তত্ত্ব, দর্শন আর সাহিত্য আমাকে মানুষের চেতনা, স্মৃতি, উপলব্ধি, পরিচয়, বিশ্বাস আর অস্তিত্ব নিয়ে ভাবার আলাদা কিছু উপায় দিয়েছে, যেগুলোকে সহজে কোনো সমীকরণে বাঁধা যায় না। আমরা কীভাবে চারপাশের জিনিসগুলোর একটা মানে খুঁজে নিই, কীভাবে নিজের অনুমানকে খুব সহজেই সত্য বলে মেনে নিই, আর অনেক সময় কেবল পরিচিত কোনো ধারণাকেই নিশ্চয়তা বলে ধরে নিই, এসব কথা আমাকে ভাবায়। অনেক সময় ঠিক উত্তর পাওয়ার চেয়ে প্রশ্নটা ঠিকভাবে তুলতে পারাই বেশি কঠিন মনে হয়।',
  'সেই ভাবনাগুলোই কখনো কখনো লেখায় চলে আসে। বাংলা আর ইংরেজি, দুই ভাষাতেই লিখি। মূলত মনস্তাত্ত্বিক গল্প, ভাবনার আশ্রয়ে তৈরি কাহিনি, আর এমন কিছু লেখা, যেগুলো শুরু করার সময় নিজেও ঠিক জানি না কোথায় গিয়ে শেষ হবে। লেখার উদ্দেশ্য সবসময় কোনো পাকা মতামত জানানো নয়, বরং নিজের মাথার ভেতর কী চলছে সেটা ঠিকমতো বুঝতে পারা। প্রায়ই দেখা যায়, শেষ লাইনে পৌঁছতে পৌঁছতে শুরুর ধারণাটাই বদলে গেছে। নিজের সঙ্গে এই ছোটখাটো তর্কটা বেশ উপভোগ করি।',
  'লেখালিখির বাইরেও একই ধরনের খোঁজাখুঁজি চলে পারফিউমারিতে। সেখানে কাঁচামাল, রসায়ন, অনুপাত, উপাদান কত দ্রুত বাষ্প হয়ে বাতাসে মিশে যায়, আর মানুষের স্মৃতি একসঙ্গে কাজ করে। ওজন আর হিসাব এখানে অবশ্যই দরকার, তবু শুধু সংখ্যা দিয়ে একটা ঘ্রাণের অনুভূতিকে পুরোপুরি বোঝানো যায় না। কোন উপাদান কতটুকু দেওয়া হলো সেটা যেমন জরুরি, তার চেয়েও বড় কথা হলো বাতাসে মিশে তারা একসঙ্গে কী তৈরি করছে।',
  'ভৌত জগৎ আর রসায়নের এই কৌতূহলের পাশাপাশি ছোটবেলা থেকেই জ্যোতির্বিজ্ঞান ও মহাকাশের প্রতি একটা আলাদা আগ্রহ রয়েছে। সেই টান ধরেই ধীরে ধীরে পরিচিত হয়েছি ক্লাসিক্যাল পদার্থবিদ্যা, কোয়ান্টাম বলবিদ্যা, মহাবিশ্বের গঠন, জটিল ব্যবস্থা আর এমন কিছু চিন্তার পরীক্ষার সঙ্গে, যেগুলোর সমাধান খোঁজার চেয়ে কল্পনা করা অনেক সহজ। সঙ্গে আছে কফি, গান, অডিও প্রযুক্তি, নতুন কিছু নিয়ে পরীক্ষা করে দেখা, আর এমন কিছু প্রশ্নের পেছনে সময় কাটানো, যেগুলোর উত্তর জানলেও পরের সকালের কোনো কাজ তাতে এগিয়ে যাবে না।',
  'অবশ্য এত কিছু নিয়ে আগ্রহ থাকা আর সেগুলো সত্যিই ভালোভাবে জানা যে এক কথা নয়, এই পার্থক্যটা মনে রাখার চেষ্টা করি। আমি পড়ি, চারপাশ খেয়াল করি, নিজের মতো করে কিছু মতামত তৈরি করি, আবার নতুন কিছু জানলে নিজের আগের মতটাই বদলে ফেলি। কখনো কখনো নিজের কথার সঙ্গেই নিজে দ্বিমত হয়ে যাই। সব প্রশ্নের উত্তর জানা সম্ভব নয়, আর সবকিছু এখনই বুঝে ফেলার দরকারও নেই, অন্তত আজ অবধি তেমনটাই মনে হয়েছে।',
  'তাই A Flowing Absurdist কোনো শেষ হয়ে যাওয়া পরিচয় নয়। বরং কিছু অসমাপ্ত কাজ, ভুল বোঝা, নতুন করে শেখা আর যেসব প্রশ্নকে ছেড়ে দিতে পারিনি, তাদের একটি চলমান নথি। স্রোতটা শেষ পর্যন্ত কোথায় নিয়ে যাবে, তা আমি জানি না। আপাতত সেটাকে মাপার জন্য নতুন কোনো সমীকরণও খুঁজছি না।',
] as const;

export const EDUCATION: EducationEntry[] = [
  {
    index: '01',
    degree: 'B.Tech',
    field: 'Mechanical Engineering',
    graduationYear: '2025',
  },
];

/**
 * Confidentiality rule:
 * Always refer to the employer exclusively as "PPS".
 * Do not expand the name or publish client details, commercial values,
 * or identifiable project information.
 */
export const EMPLOYMENT: EmploymentEntry[] = [
  {
    index: '01',
    organization: 'PPS',
    period: 'August 2026 – Present',
    heading: 'Industrial Application Engineering',
    scope: [
      'Industrial pump applications',
      'Technical enquiry evaluation',
      'Application understanding',
      'B2B techno-commercial coordination',
      'Proposal development',
      'Turnkey system coordination',
    ],
    note: 'Secondary employment record. Mechanical Engineering remains the primary academic and intellectual identity.',
  },
];
