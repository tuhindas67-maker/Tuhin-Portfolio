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
  'I am Tuhin Das, a mechanical engineer, writer, teacher, perfumer and a self-described flowing absurdist.',
  'My curiosity has never been confined to one discipline.',
  'Mechanical engineering gave me a language to understand the physical world: mechanics, fluid flow, heat, energy, pressure, motion and the behaviour of systems under real constraints.',
  'But my interests extend far beyond the boundaries of engineering.',
  'Psychology and philosophy fascinate me because they offer ways to examine consciousness, memory, perception, identity, human behaviour, belief and existence.',
  'Literature offers another language for these questions. I write in Bengali and English, exploring psychological fiction, philosophical storytelling, personal reflections and literary experiments.',
  'Perfumery introduced me to another kind of architecture: the structure of scent, material behaviour, volatility, proportion and memory.',
  'I have been fascinated by astronomy and astrophysics since childhood. My curiosity also extends to classical physics, quantum mechanics, cosmology, complex systems and philosophical thought experiments.',
  'I enjoy coffee, experimentation, music, audio technology and following questions that exist beyond the boundaries of any formal syllabus.',
  'I do not see these interests as disconnected identities. They are different ways of observing, questioning and interpreting the world.',
  'This website is a record of those explorations: the things I have made, the things I have written, the things I continue to study, and the questions that remain open.',
] as const;

export const BIOGRAPHY_BENGALI = [
  'আমি তুহিন দাস। শিক্ষাগত পরিচয়ে যন্ত্রপ্রকৌশলী; লেখালিখি, শিক্ষকতা, পারফিউমারি, মনস্তত্ত্ব ও দর্শনের প্রতি সমান কৌতূহলী একজন মানুষ।',
  'আমার আগ্রহের একটা বড় অংশ জুড়ে রয়েছে এমন কিছু বিষয়, যাদের আপাতদৃষ্টিতে একে অপরের সঙ্গে কোনও সম্পর্ক নেই। একদিকে প্রবাহ, তাপ, শক্তি, বলবিদ্যা ও যন্ত্রের আচরণ; অন্যদিকে মানুষের স্মৃতি, চেতনা, উপলব্ধি, অস্তিত্ব ও অর্থ খোঁজার প্রবণতা।',
  'যন্ত্রপ্রকৌশল আমাকে বাস্তবতার পরিমাপযোগ্য দিকগুলো বুঝতে শিখিয়েছে। সাহিত্য ও দর্শন বরং আমাকে সেই প্রশ্নগুলোর সামনে দাঁড় করিয়েছে, যাদের উত্তর সবসময় কোনও নির্দিষ্ট সমীকরণে পাওয়া যায় না।',
  'বাংলা ও ইংরেজি, দুই ভাষাতেই লিখি। স্বাধীনভাবে পড়াশোনা করি, নতুন কিছু নিয়ে পরীক্ষা করি, কফি ভালোবাসি, আর বিভিন্ন বিষয়ের মধ্যে অপ্রত্যাশিত সংযোগ খুঁজে পেতে ভালোবাসি।',
  'A Flowing Absurdist সেই সমস্ত কাজ, আগ্রহ, উপলব্ধি এবং প্রশ্নেরই একটি ব্যক্তিগত পরিসর।',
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
