export interface ConceptClassification {
  id: string;
  title: string;
  classification: string;
  summary: string;
  note: string;
}

export const BEYOND_SYLLABUS = {
  intro:
    'An independent interest archive covering subjects followed out of curiosity rather than formal academic obligation. No observatory visits, experimental research, or academic physics credentials are claimed.',
  astronomy: {
    code: 'I',
    title: 'Astronomy & Astrophysics',
    context: 'A long-standing personal interest since childhood.',
    description:
      'Reading and thinking around the scales, motions, and physical laws governing stars, gravity, and the evolution of the observable universe.',
    areas: [
      'Celestial mechanics',
      'Stellar evolution',
      'Cosmology',
      'Gravitational phenomena',
      'Large-scale structure',
      'The universe and its evolution',
    ],
  },
  quantum: {
    code: 'II',
    title: 'Quantum Mechanics',
    description:
      'An intellectual fascination with quantum phenomena and the philosophical questions arising around measurement, observation, and interpretation.',
    topics: [
      'Double-slit experiment',
      'Photon behaviour',
      'Quantum measurement',
      'Measurement problem',
      'Quantum entanglement',
      'Interpretations of quantum mechanics',
      'String theory',
    ],
    accuracyNote: {
      heading: 'Distinguishing physics from philosophical speculation',
      points: [
        {
          term: 'Physical measurement',
          explanation:
            'An irreversible physical interaction between a quantum system and an apparatus or environment (often involving decoherence) that yields a definite recorded outcome.',
        },
        {
          term: 'Observer in quantum mechanics',
          explanation:
            'In standard physics usage, an observer is any physical measuring device or interacting system capable of registering which-path or state information — it does not require a human mind.',
        },
        {
          term: 'Conscious observation as a philosophical question',
          explanation:
            'While the relationship between consciousness and physical reality remains an open subject in philosophy of mind and certain minority interpretations, conscious observation is not established as necessary for the double-slit interference result, and photons do not possess consciousness.',
        },
        {
          term: 'Speculative interpretations',
          explanation:
            'Framework proposals (such as string theory or competing interpretations of quantum mechanics) are distinct from experimentally confirmed phenomena and should be read with appropriate epistemic restraint.',
        },
      ],
    },
  },
  complexQuestions: {
    code: 'III',
    title: 'Paradoxes & Complex Questions',
    description:
      'Distinct problems, questions, hypotheses, and philosophical propositions — each classified according to what it actually is, rather than treated as equally established science.',
    items: [
      {
        id: 'three-body-problem',
        title: 'Three-body problem',
        classification: 'Mathematical problem in dynamical systems & classical mechanics',
        summary:
          'Not a paradox. Concerns predicting the motion of three mutually gravitating bodies under Newton’s laws, which lacks a general closed-form analytic solution for arbitrary initial conditions.',
        note: 'Known for sensitive dependence on initial conditions and chaotic trajectories in classical mechanics.',
      },
      {
        id: 'fermi-paradox',
        title: 'Fermi paradox',
        classification: 'Open question on extraterrestrial evidence',
        summary:
          'Addresses the tension between high probability estimates sometimes given for extraterrestrial life and the apparent absence of confirmed observational evidence of extraterrestrial civilisations.',
        note: 'Remains an unresolved empirical and statistical question.',
      },
      {
        id: 'dark-forest',
        title: 'Dark Forest hypothesis',
        classification: 'Speculative hypothesis',
        summary:
          'A speculative conjecture — widely popularised in fiction — about how hypothetical interstellar civilisations might behave under extreme uncertainty and asymmetric risk.',
        note: 'Not an established scientific theory or empirical finding.',
      },
      {
        id: 'grandfather-paradox',
        title: 'Grandfather paradox',
        classification: 'Thought experiment on time-travel causality',
        summary:
          'Examines logical consistency in hypothetical backward time travel, asking what follows if an action prevents the conditions that enabled the action itself.',
        note: 'Explores causality rather than demonstrated physical processes.',
      },
      {
        id: 'simulation-hypothesis',
        title: 'Simulation hypothesis',
        classification: 'Philosophical proposition',
        summary:
          'Proposes the idea that reality or subjective experience could be implemented as a computation running within a larger substrate.',
        note: 'A philosophical argument rather than an experimentally verified scientific theory.',
      },
    ] as ConceptClassification[],
  },
} as const;
