export interface ManuscriptEntry {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  author: string;
  status: 'Unpublished';
  genre?: string;
  description: string;
  editorialNote?: string;
  /** Optional authentic author cover image path. */
  coverImageUrl?: string;
}

/**
 * Neither manuscript has been commercially published as of 22 December 2026.
 * Do not add fabricated publication dates, ISBNs, bookstore links, or downloads.
 */
export const UNPUBLISHED_MANUSCRIPTS: ManuscriptEntry[] = [
  {
    id: 'nilkanther-ghran',
    label: 'Manuscript A',
    title: 'নীলকান্তের ঘ্রাণ',
    subtitle: 'একটি মনস্তাত্ত্বিক ও দার্শনিক রূপকথা',
    author: 'তুহিন দাস',
    status: 'Unpublished',
    description:
      'A psychological and philosophical literary work exploring nature, memory, consciousness, scepticism, love and the unknown.',
    editorialNote:
      'Remains unpublished. Selected short excerpts appear below with attribution.',
    coverImageUrl:
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.04.33_AM__1__bd901e23.jpeg',
  },
  {
    id: '11-03',
    label: 'Manuscript B',
    title: '১১:০৩',
    subtitle: 'শেষ রোগীর ডায়েরি ও রাতের শেষ রাউন্ড',
    author: 'তুহিন দাস',
    status: 'Unpublished',
    genre: 'Psychological Horror / Dark Fiction',
    description:
      'A fictional psychological horror narrative exploring perception, consciousness, grief, memory, uncertainty and the limits of rational explanation.',
    editorialNote:
      'Characters and clinical events in this manuscript are explicitly fictional.',
    coverImageUrl:
      '/assets/aistudio/WhatsApp_Image_2026-12-22_at_10.04.33_AM_c1aa1c68.jpeg',
  },
];
