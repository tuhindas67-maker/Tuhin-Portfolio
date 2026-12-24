export interface OlfactoryNoteTier {
  tier: string;
  phase: string;
  notes: string[];
}

export interface AtelierStudy {
  code: string;
  name: string;
  summary: string;
  photoUrl?: string;
}

export const ATELIER = {
  name: 'O⁶ Atelier',
  founder: 'Tuhin Das',
  logoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_4.16.30_AM_da85c3f8.jpeg',
  logoAlt: 'O⁶ Atelier crest logo',
  credo: ['NO COPYING.', 'NO NOISE.', 'NO SHORTCUTS.'] as const,
  credoLine: 'No copying. No noise. No shortcuts.',
  intro:
    'An independent perfumery project built around original formulation, olfactory architecture, thoughtful material selection, and patient experimentation.',
  disciplines: [
    'Fragrance structure',
    'Top, heart and base',
    'Pairing',
    'Balance',
    'Precision',
    'Volatility',
    'Evaporation',
    'Olfactory memory',
    'Material behaviour',
    'Original formulation',
  ],
  origin: {
    heading: 'What Began as a Hobby Became an Obsession.',
    paragraphs: [
      'In January 2023, I enrolled in a six-month online Italian perfumery course.',
      'We studied structure: top, heart, base. Pairing. Balance. Precision. The architecture of scent.',
      'One day it was my turn to present a formulation.',
      'I chose to go niche. Sophisticated. Unapologetically refined.',
      'After hearing it, my mentor said:',
      "'Tuhin, mark my words, you will never run out of ideas. You will create something that is truly your own.'",
      'Life changed.',
      'I lost Kiki.',
      'I almost walked away from perfumery.',
      "But I didn't.",
      'Instead, I studied the market. Indian houses, overhyped clones, marketing noise. I learned how illusion is sometimes sold as luxury.',
      'And I decided:',
      'If I build, I build from scratch.',
      'No copying. No noise. No shortcuts.',
      "That's how O⁶ Atelier was born.",
    ],
  },
  hush: {
    name: 'HUSH',
    concentration: 'Extrait de Parfum — 25%',
    volume: '30 ml',
    variant: 'Eau Lactée',
    edition: 'Limited Edition',
    releaseLabel: 'First Brand Release',
    /**
     * Founder-editable availability status.
     * Keep set to an informational status until explicitly ready to sell.
     * Never create a fake checkout or claim pricing/inventory without owner input.
     */
    availabilityStatus: 'Currently not open for public orders.',
    photoUrl: '',
    pyramid: [
      {
        tier: 'Top Notes',
        phase: 'Opening',
        notes: ['Bergamot', 'Grapefruit', 'Ginger', 'Pink pepper'],
      },
      {
        tier: 'Heart Notes',
        phase: 'Evolution',
        notes: ['Orris', 'Lavender', 'Clary sage', 'Jasmine sambac'],
      },
      {
        tier: 'Base Notes',
        phase: 'Settling',
        notes: ['Vetiver', 'Tonka bean', 'Sandalwood'],
      },
    ] as OlfactoryNoteTier[],
    founderNarrative: [
      'The first statement.',
      'Opening with brightness.',
      'Evolving into depth.',
      'Settling into quiet power.',
      'An Extrait de Parfum at 25% concentration.',
      'Intimate projection. Lasting presence.',
      'The blush tone mirrors the heart of the fragrance, soft, steady, and assured. A quiet strength beneath restraint.',
      'Built for those who understand subtle dominance.',
      'Not loud.',
      'Not trendy.',
      'Just unforgettable.',
    ],
  },
  /** Additional studies may be appended here as they are created. */
  additionalStudies: [] as AtelierStudy[],
} as const;
