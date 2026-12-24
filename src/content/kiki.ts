export interface MemorialRecord {
  slug: string;
  title: string;
  dates: string;
  label: string;
  /**
   * Drop in Kiki's real photograph path here (for example: '/assets/kiki.jpeg').
   * Leave undefined until a genuine photograph is available — never use stock or AI imagery.
   */
  photoUrl?: string;
  photoAlt: string;
  openingParagraphs: string[];
  songLeadIn: string;
  songLyric: string;
  songFollowUp: string;
  closingParagraphs: string[];
  closingQuote: string;
}

export const KIKI_MEMORIAL: MemorialRecord = {
  slug: 'kiki-a-bond-unbroken',
  title: 'Kiki: A Bond Unbroken',
  dates: 'March 2023 – August 2023',
  label: 'Personal Archive · In Memory',
  photoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_3.13.11_AM_7d9ced92.jpeg',
  photoAlt: 'Kiki: A Bond Unbroken — August 13, 2023 memorial photograph',
  openingParagraphs: [
    'In March 2023, a friend told me about a kitten abandoned outside his house. Unable to care for it, he asked for help. I took the tiny kitten in, and she instantly became the center of my world. Reminding me of Jiji from “Kiki’s Delivery Service,” I named her Kiki.',
    'Days turned into weeks, and Kiki and I formed an unbreakable bond. Her playful spirit and sapphire eyes held a depth of trust and love that filled my heart. It was as if she were saying, “Dada, I’m so happy to be with you.”',
    'During a difficult personal period, Kiki became my solace. I would sing to her while petting her soft fur. Despite falling ill, she recovered with renewed energy and an even stronger affection for me, showing me “petting aggression.” She’d wait patiently for my “baba” to return home each night. She was the most extraordinary companion I’d ever known.',
  ],
  songLeadIn:
    'Then, on August 7th, everything changed. Kiki became gravely ill, requiring intensive care. Five agonizing days later, on August 12th, as I sang a Kabir Suman song to her, my voice faltered. The line:',
  songLyric: 'দেখা হবে তোমায় আমায় অন্য গানের ভোরে',
  songFollowUp: 'brought tears to my eyes. That night, Kiki suffered immensely.',
  closingParagraphs: [
    'The next day, we rushed to her side as her condition worsened. In our arms, she bled from her nose and collapsed. We watched helplessly as the life left her beautiful body. Kiki died, leaving an irreparable void in my heart. Amidst the chaos of grief, the words of the song I sang to her echoed in my mind.',
    'She left us with a permanent scar.',
    'All that I cherished has either vanished or been cruelly plucked from my grasp.',
  ],
  closingQuote: 'She has gone. She was beautiful, like the wind.',
};
