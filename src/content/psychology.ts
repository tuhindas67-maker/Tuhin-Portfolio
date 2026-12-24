export const PSYCHOLOGY_PHILOSOPHY = {
  title: 'Mind, Meaning & the Absurd',
  subtitle:
    'An enthusiast’s space for psychology, philosophy, belief, disbelief, and the human experience of uncertainty.',
  note:
    'Personal intellectual interest only — no formal psychology, clinical, or academic philosophy qualifications are claimed, and no political memberships or affiliations are implied.',
  intro: [
    'Engineering measures constraints outside the skull. Psychology and philosophy turn attention inward — toward how memory rearranges the past, how perception edits the world before thought arrives, and why conscious beings search persistently for meaning inside an indifferent universe.',
    'This section holds room for contemplative reading, scepticism, absurdism, and essays without flattening lived complexity into self-help advice.',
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
  subtitle?: string;
  displayTitle?: string;
  displaySubtitle?: string;
  category?: string;
  descriptor?: string;
  language?: 'English' | 'Bengali' | 'Bilingual';
  date: string;
  excerpt: string;
  body: string[];
  signature?: string;
}

export const PHILOSOPHY_ESSAYS: PhilosophyEssay[] = [
  {
    slug: 'somewhere-between-connection-and-withdrawal',
    title: 'Somewhere Between Connection and Withdrawal',
    subtitle: 'Personal reflection',
    displayTitle: 'The Imperfect Business of Being Human',
    displaySubtitle: 'Somewhere Between Connection and Withdrawal',
    category: 'Essays & Reflections',
    descriptor:
      'An occasional examination of contradiction, perception, social distance, curiosity, attachment and the unfinished ideas we carry about ourselves.',
    language: 'English',
    date: '2026',
    excerpt:
      'With each passing day, I\'m finding myself more disappointed in people. And yes, I\'ve probably been a disappointment to someone too, perhaps to someone I\'ve spoken to only once in this little life of mine.',
    body: [
      'With each passing day, I\'m finding myself more disappointed in people. And yes, I\'ve probably been a disappointment to someone too, perhaps to someone I\'ve spoken to only once in this little life of mine.',
      'Yes, perhaps this is what I\'m trying to say... The less we know about our surroundings, the less we realise how little we actually know about people. And the more we get to know them, the more complicated everything becomes.',
      'I\'ve done bad things as well as good ones. I\'ve been cold, but I\'ve also been kind and empathetic. I\'ve failed to understand people, and perhaps I\'ve been misunderstood too. I don\'t think I\'m an exception to any of this.',
      'Our brains never stop processing, and our thoughts keep shifting. Sometimes I feel like I don\'t want to talk to anyone anymore. Just withdraw and remain somewhere within myself, away from all the noise. And yet, somehow, I find myself talking to a complete stranger about something as specific as an IEM. Like that unexpected encounter with the guy I met on the street, who happened to be wearing one. Curiosity gets the better of me, I suppose. And somehow, I find myself talking to people again.',
      'But I always feel like I\'m carrying something that has no name. Something that was once granted to me, yet somehow snatched and stripped away. I don\'t know what it is. I don\'t even know whether I can explain it properly.',
      'There\'s a photograph in my gallery. A little stick figure searching for something inside a fridge. The caption says, "There\'s nothing in the fridge that can fill the void."',
      'It\'s been a long way, somewhere between craving genuine connections, exclusivity, intimacy and companionship, and slowly drifting away from the so-called social circus. Sometimes I wonder whether I\'m looking for a person, a feeling, or simply a place where I don\'t have to keep explaining myself.',
      'I often see a figure without any facial structure. I only know her name. "Duti" or "Dyuti"? I don\'t know. It\'s been many years now. It still happens, though not as often as it used to. Somehow, medications have helped, but not completely. She\'s the one who has seen me fail and succeed. She\'s the one who has ever loved me "platonically".',
      'She once told me that every person is in the process of making themselves better. No one is perfect, and no one can be completely compatible with someone else. There will always be slight flaws, mismatches, arguments, and things we might never fully understand about each other. But we\'ve got to work through them with honest and healthy communication.',
      'Yet, we keep craving that rebellious thing called love.',
      'Some love the idea of being loved, some genuinely love someone, and some manage to experience both. Maybe the distinction isn\'t always that simple either.',
      'Once, I saw myself resting my head on her lap, and she asked me what I wanted to be.',
      'I didn\'t say that I wanted to become a better and more experienced engineer, or a more intelligent person. I told her I wanted to be a good father.',
      'Not because I want to impose my unfinished ideas upon someone. Not because I want to take control or decide what another person should become. But because I want to be her first teacher. I want her to question me about everything around her. And if I don\'t know the answer, we\'ll search for it together.',
      'I don\'t want to have all the answers. I just want her to know that not having an answer isn\'t something to be ashamed of.',
      'Perhaps that\'s one of the silliest ambitions I\'ve ever had. Or perhaps it\'s the one thing I\'ve been most certain about.',
      'But the question remains.',
      'Who can I share these silly ambitions with?',
      'Who can I finally call my home?',
    ],
    signature: '© Tuhin \'26',
  },
];
