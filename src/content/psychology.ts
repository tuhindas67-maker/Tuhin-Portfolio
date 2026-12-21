export const PSYCHOLOGY_PHILOSOPHY = {
  title: 'Mind, Meaning & the Absurd',
  subtitle:
    'An enthusiast’s space for psychology, philosophy, belief, disbelief, and the human experience of uncertainty.',
  note:
    'Personal intellectual interest only — no formal psychology, clinical, or academic philosophy qualifications are claimed, and no political memberships or affiliations are implied.',
  intro: [
    'Engineering measures constraints outside the skull. Psychology and philosophy turn attention inward — toward how memory rearranges the past, how perception edits the world before thought arrives, and why conscious beings search persistently for meaning inside an indifferent universe.',
    'This section holds room for contemplative reading, scepticism, absurdism, and future essays without flattening lived complexity into self-help advice.',
  ],
  coordinates: [
    {
      label: 'Absurdism',
      description:
        'Acknowledging the tension between the human desire for inherent meaning and the silence of the universe — and choosing to remain awake inside it.',
    },
    {
      label: 'Atheism',
      description:
        'A personal philosophical stance grounded in disbelief in deities and comfort with naturalistic explanations alongside honest unknowns.',
    },
    {
      label: 'Radical Socialism',
      description:
        'A personal political and ethical orientation toward structural equity and collective dignity, stated as an independent self-description without organisational affiliation.',
    },
  ],
  themes: {
    psychology: [
      'Human perception',
      'Memory',
      'Consciousness',
      'Cognitive processes',
      'Identity',
      'Human behaviour',
      'Grief',
      'Emotional complexity',
    ],
    philosophy: [
      'Existential questions',
      'Absurdism',
      'Scepticism',
      'Epistemology',
      'Ethics',
      'Belief and disbelief',
      'Rationality and human experience',
    ],
  },
} as const;

export interface PhilosophyEssay {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string[];
}

/** Keep empty until original essays are written. */
export const PHILOSOPHY_ESSAYS: PhilosophyEssay[] = [];
