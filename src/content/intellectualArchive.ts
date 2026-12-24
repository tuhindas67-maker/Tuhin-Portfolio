export type EpistemicStatus =
  | 'Established Concept'
  | 'Ongoing Debate'
  | 'Research Interest'
  | 'Open Question'
  | 'Reading Note'
  | 'Personal Reflection'
  | 'Cultural Narrative';

export interface ArchiveEntry {
  id: string;
  title: string;
  status: EpistemicStatus;
  summary: string;
  detail: string;
  limitation?: string;
  crossRef?: {
    label: string;
    href: string;
  };
}

export interface CrossReferenceLink {
  label: string;
  href: string;
  note: string;
}

export const PSYCHOLOGY_COGNITIVE_SCIENCE = {
  code: 'A',
  id: 'collection-psychology',
  title: 'Psychology & Cognitive Science',
  disclaimer:
    'Areas of personal intellectual interest only — not evidence of clinical training, psychological diagnosis, or academic credentials.',
  entries: [
    {
      id: 'dunning-kruger-effect',
      title: 'Dunning–Kruger Effect',
      status: 'Ongoing Debate',
      summary:
        'A proposed cognitive bias in which lower-performing individuals tend to overestimate their competence in a given task, originally studied by David Dunning and Justin Kruger (1999).',
      detail:
        'While metacognitive difficulty in evaluating one’s own skill is widely discussed, statistical critics have demonstrated that part of the classic visual curve can emerge from regression to the mean and autocorrelation in self-assessment data.',
      limitation:
        'Popular online summaries often caricature it as general stupidity. The original research addresses task-specific competence estimation, not overall intelligence.',
      crossRef: {
        label: 'Metacognition',
        href: '#metacognition',
      },
    },
    {
      id: 'zeigarnik-effect',
      title: 'Zeigarnik Effect',
      status: 'Ongoing Debate',
      summary:
        'The observation, associated with Bluma Zeigarnik’s 1927 memory experiments, that interrupted or unfinished tasks can remain more accessible in memory than completed ones.',
      detail:
        'Later replications produced mixed results, showing that the effect depends heavily on motivation, ego involvement, task structure, and testing conditions rather than occurring automatically.',
      limitation:
        'Often repeated as a guaranteed productivity trick, whereas empirical findings are conditional and not universally replicated.',
    },
    {
      id: 'metacognition',
      title: 'Metacognition',
      status: 'Established Concept',
      summary:
        'Awareness, monitoring, and evaluation of one’s own thinking, knowledge, memory reliability, and uncertainty.',
      detail:
        'Well-established in cognitive and educational psychology as an important factor in learning, error checking, and distinguishing genuine comprehension from familiarity.',
      limitation:
        'Monitoring one’s thoughts does not make reasoning immune to bias; overconfident introspection can still mislead.',
      crossRef: {
        label: 'Philosophy & Epistemology',
        href: '#collection-philosophy',
      },
    },
    {
      id: 'maladaptive-daydreaming',
      title: 'Maladaptive Daydreaming',
      status: 'Research Interest',
      summary:
        'A proposed psychological phenomenon describing extensive, immersive daydreaming that becomes distressing or interferes with daily functioning.',
      detail:
        'Coined by Eli Somer (2002) and studied in ongoing clinical and cognitive research alongside attention, dissociation, and emotion regulation.',
      limitation:
        'Not currently listed as a standalone formal disorder in DSM-5-TR or ICD-11. Vivid daydreaming alone is not pathological.',
    },
    {
      id: 'neuroplasticity',
      title: 'Neuroplasticity',
      status: 'Established Concept',
      summary:
        'The capacity of neural circuits to adapt in structure and functional connectivity across development, learning, experience, and recovery from injury.',
      detail:
        'One of the foundational principles of modern neuroscience, demonstrating that adult brains remain capable of meaningful change within biological constraints.',
      limitation:
        'Popular wellness claims frequently exaggerate it into limitless overnight self-transformation; plasticity is real, gradual, and bounded.',
    },
  ] as ArchiveEntry[],
};

export const BARNUM_FEATURE = {
  id: 'barnum-effect',
  title: 'Barnum Statement · Barnum Effect · Forer Effect',
  status: 'Established Concept' as EpistemicStatus,
  originNote: 'Bertram R. Forer (1949) · Term popularised by Paul Meehl',
  lead:
    'The tendency to rate vague, widely applicable personality descriptions as uniquely tailored and remarkably accurate for oneself.',
  points: [
    {
      heading: 'Broadly Applicable Descriptions',
      body:
        'Statements framed in dualities, flattery, or near-universal human tensions (such as wanting acceptance while valuing independence) fit most readers across vastly different lives.',
    },
    {
      heading: 'Confirmation Bias & Selective Interpretation',
      body:
        'When a description sounds plausible, people disproportionately recall confirming memories and mentally bend ambiguous phrasing to fit personal experience while overlooking misses.',
    },
    {
      heading: 'Relevance to Astrology, Readings & Pseudoscience',
      body:
        'Explains why horoscopes, cold readings, generic personality profiles, and vague spiritual assertions can feel uncannily precise even when identical text is handed to everyone.',
    },
    {
      heading: 'Evidence, Falsifiability & Intellectual Humility',
      body:
        'Evaluating a claim requires checking whether it could meaningfully fail, whether it offers specific testable predictions, and whether it outperforms chance or generic baselines.',
    },
  ],
  canEstablish:
    'That perceived personal accuracy is unreliable as evidence for an extraordinary claim when a statement lacks specificity, falsifiability, and controlled comparison.',
  cannotEstablish:
    'On its own, the Barnum Effect does not disprove religion, spirituality, or every model of personality. It identifies a flaw in a particular kind of subjective validation, not a universal refutation of all belief systems or empirical psychometric tools.',
};

export const COGNITIVE_BIASES = {
  code: 'B',
  id: 'collection-biases',
  title: 'Cognitive Biases, Heuristics & Systems',
  intro:
    'Mental shortcuts, decision traps, and practical rules of thumb. Heuristics are useful lenses with clear boundaries — not universal laws of nature.',
  entries: [
    {
      id: 'sunk-cost-fallacy',
      title: 'Sunk Cost Fallacy',
      status: 'Established Concept',
      summary:
        'Continuing an endeavour primarily because of past investments of time, money, or effort that cannot be recovered, rather than evaluating future costs and benefits.',
      detail:
        'Closely studied in behavioural economics alongside loss aversion and escalation of commitment.',
      limitation:
        'Past investment can legitimately signal learning, reputation, or switching costs; the fallacy applies strictly when irrecoverable history overrides forward-looking assessment.',
    },
    {
      id: 'occams-razor',
      title: "Occam's Razor",
      status: 'Established Concept',
      summary:
        'A methodological heuristic recommending that, between competing explanations with equal predictive and explanatory power, the one introducing fewer unnecessary assumptions be preferred provisionally.',
      detail:
        'Central to scientific modelling and epistemology as a tie-breaker against ungrounded complexity.',
      limitation:
        'It is not proof that reality is always simple. When evidence demands a more complex mechanism, simplicity must yield to data.',
      crossRef: {
        label: 'Philosophy & Epistemology',
        href: '#collection-philosophy',
      },
    },
    {
      id: 'goodharts-law',
      title: "Goodhart's Law",
      status: 'Established Concept',
      summary:
        'Charles Goodhart’s observation (later summarised by Marilyn Strathern) that when a measure becomes a target, it tends to cease functioning as a reliable measure.',
      detail:
        'Appears across economics, institutional governance, education metrics, and software incentives whenever actors optimise the indicator instead of the underlying goal.',
      limitation:
        'It does not mean measurement is useless — rather that metrics require context, rotating checks, and qualitative judgement.',
    },
    {
      id: 'hicks-law',
      title: "Hick's Law",
      status: 'Established Concept',
      summary:
        'In cognitive psychology and human-computer interaction, reaction time tends to increase logarithmically with the number and complexity of equally likely choices.',
      detail:
        'Formulated by William Edmund Hick and Ray Hyman (1952) using controlled stimulus-response tasks.',
      limitation:
        'Breaks down when choices are deeply familiar, clearly categorised, or scanned hierarchically rather than evaluated from scratch.',
    },
    {
      id: 'pareto-principle',
      title: 'Pareto Principle',
      status: 'Research Interest',
      summary:
        'An empirical observation of skewed distributions — often expressed informally as roughly 80% of effects arising from 20% of causes.',
      detail:
        'Named after Vilfredo Pareto’s study of income distribution and later popularised in quality management by Joseph Juran.',
      limitation:
        'Not a universal natural ratio. Exact proportions vary widely across systems, and some distributions are nearly uniform rather than heavy-tailed.',
    },
    {
      id: 'hanlons-razor',
      title: "Hanlon's Razor",
      status: 'Open Question',
      summary:
        'A folk heuristic advising against attributing to malice what can adequately be explained by oversight, incompetence, or misunderstanding.',
      detail:
        'Useful for tempering premature paranoia and knee-jerk hostility in everyday interpretation.',
      limitation:
        'Not an excuse to ignore systemic incentives, deliberate abuse of power, or documented bad-faith conduct where evidence supports intent.',
    },
    {
      id: 'parkinsons-law',
      title: "Parkinson's Law",
      status: 'Reading Note',
      summary:
        'Cyril Northcote Parkinson’s satirical 1955 observation that work tends to expand to fill the time allotted for its completion.',
      detail:
        'Originally framed as a sharp commentary on bureaucratic growth and administrative expansion.',
      limitation:
        'A memorable institutional observation, not a quantitative law of human productivity. Under-allocating time can equally degrade quality and judgement.',
    },
  ] as ArchiveEntry[],
};

export const PHILOSOPHY_CROSS_REFS: CrossReferenceLink[] = [
  {
    label: 'Metacognition',
    href: '#metacognition',
    note: 'Monitoring knowledge, uncertainty, and limits of introspection.',
  },
  {
    label: "Occam's Razor",
    href: '#occams-razor',
    note: 'Parsimony as a methodological preference rather than a dogma.',
  },
  {
    label: 'Barnum Effect',
    href: '#barnum-effect',
    note: 'Subjective validation, falsifiability, and claims to personal truth.',
  },
  {
    label: 'Cognitive biases',
    href: '#collection-biases',
    note: 'Systematic distortions affecting judgement and belief.',
  },
  {
    label: 'The limits of knowledge',
    href: '#collection-physics-time',
    note: 'Physical models, cosmological speculation, and epistemic restraint.',
  },
];

export const SOCIETY_POWER_BELONGING = {
  id: 'society-power-belonging',
  sectionLabel: 'Philosophy & Inquiry · Essay',
  title: 'Society, Power & Belonging',
  essayTitle: 'The Manufacture of Belonging',
  essaySubtitle:
    'Religion, caste, power, dissent and the cost of asking questions.',
  paragraphs: [
    'I have often wondered how much of what we call identity is genuinely chosen, and how much is inherited before we are even old enough to question it.',
    'We are born into families, communities, languages, social structures and belief systems that already have names for us. Before we develop an understanding of ourselves, the world has often assigned us a place within it. These inherited identities can offer belonging, continuity and a sense of shared history. But they can also become instruments through which boundaries are drawn, hierarchies are preserved and independent thought is discouraged.',
    'The problem, in my view, begins when belonging becomes conditional upon intellectual obedience.',
    'Religion, as a personal conviction or cultural inheritance, is not automatically a political problem. Nor should an individual\'s faith be treated as evidence of their political position, moral character or intellectual capacity. The concern arises when religious identity is mobilised as a measure of citizenship, when majoritarian sentiment is used to justify unequal treatment, or when questioning an influential belief is portrayed as an offence against an entire community.',
    'A similar question must be asked of caste.',
    'Caste hierarchy is not merely an abstract social classification or a historical curiosity. It is connected to inherited privilege, exclusion, access to opportunity and the distribution of social power. Its persistence deserves scrutiny not because people should be reduced to their caste identities, but because institutions and social arrangements can reproduce inequality long after their origins have been normalised or forgotten.',
    'It is worth examining who benefits from these arrangements, whose experiences are treated as authoritative, and whose grievances are dismissed as inconvenient.',
    'Power, however, does not operate through inherited identity alone. It also operates through wealth, institutional influence, political access, control over information and the ability to shape public narratives. Those who possess disproportionate influence can sometimes present their interests as the interests of everyone else. The language of collective welfare can then become difficult to distinguish from the preservation of particular advantages.',
    'This is why public scrutiny matters.',
    'A democratic society cannot depend solely on the goodwill of those who exercise authority. It requires institutions that can be questioned, decisions that can be examined, and citizens who are free to disagree without being compelled to demonstrate loyalty first.',
    'Criticism of a government is not automatically criticism of a country. Questioning a policy is not an act of hostility towards fellow citizens. Demanding accountability does not amount to rejecting the idea of a nation.',
    'National interest, state authority, political allegiance and democratic accountability are related, but they are not interchangeable concepts.',
    'A government is an institution entrusted with public responsibilities. It is neither identical to the country nor beyond examination. The legitimacy of public authority must remain connected to its conduct, its decisions and the consequences of its policies. Treating criticism as disloyalty only weakens the distinction between public service and unquestioned power.',
    'The same scrutiny must apply to every political organisation, institution, religious authority, social movement and ideological position. No group should receive immunity simply because its supporters consider its intentions noble or its identity historically significant.',
    'But questioning power also requires intellectual discipline.',
    'Disagreement should not become an excuse for inventing allegations, attributing motives without evidence or treating entire communities as uniform political actors. A criticism that cannot distinguish between an institution and the people associated with it risks reproducing the very simplifications it claims to oppose.',
    'Evidence matters. Context matters. The difference between a documented fact, a reasonable interpretation and a personal judgement matters.',
    'An argument does not become stronger merely because it is emotionally satisfying. Nor does an opinion become factual because it is repeated frequently or supported by a large crowd.',
    'Mass persuasion can create an impression of certainty where uncertainty remains. Repetition can make an assertion feel familiar enough to be accepted without examination. Collective identity can make disagreement uncomfortable, particularly when questioning a shared belief is interpreted as abandoning the people who hold it.',
    'This is where independent reasoning becomes important.',
    'I do not believe that the answer is to replace one unquestioned allegiance with another. That would simply reproduce the same intellectual dependence under a different name. The point is not to demand that everyone arrive at identical conclusions. It is to preserve the conditions under which people can examine ideas, challenge assumptions, revise their positions and disagree without surrendering their dignity.',
    'I am interested in the mechanisms through which belonging is manufactured, how social narratives become powerful, and why people sometimes surrender their capacity to question in exchange for the security of collective acceptance.',
    'Perhaps the most important question is not whether we belong somewhere, but what we are expected to surrender in order to remain there.',
    'If belonging requires silence, if identity requires obedience, or if citizenship requires the suspension of reason, then the price of acceptance deserves to be questioned.',
    'To me, the right to question is not an inconvenience to democracy. It is one of its necessary conditions.',
  ],
};

export const PHYSICS_COSMOLOGY_TIME = {
  code: 'D',
  id: 'collection-physics-time',
  title: 'Physics, Cosmology & the Nature of Time',
  intro:
    'Separating established thermodynamics and mathematics from speculative cosmological models and human subjective experience.',
  entries: [
    {
      id: 'big-bounce',
      title: 'The Big Bounce',
      status: 'Ongoing Debate',
      summary:
        'A family of speculative cosmological models suggesting the expanding universe may have emerged from the contraction of a prior phase rather than an absolute beginning singularity.',
      detail:
        'Explored in approaches such as loop quantum cosmology and certain cyclic frameworks, though observational signatures remain contested and unconfirmed.',
      limitation:
        'Cyclic cosmology and bounce scenarios have NOT been experimentally established; they remain theoretical proposals under investigation.',
    },
    {
      id: 'cosmological-models-time',
      title: 'Cosmological Models & Time',
      status: 'Open Question',
      summary:
        'Compares how time behaves across competing theoretical frameworks — from classical general relativity to semiclassical and quantum-gravity proposals.',
      detail:
        'Several fundamental equations exhibit mathematical time-reversal symmetry, creating deep tension with cosmological evolution and macroscopic irreversibility.',
    },
    {
      id: 'linear-experience-of-time',
      title: 'Why Time Is Experienced as Linear',
      status: 'Open Question',
      summary:
        'Examines why conscious experience unfolds irreversibly from remembered past toward uncertain future.',
      detail:
        'Likely involves an interplay of low-entropy cosmological initial conditions, thermodynamic irreversibility, memory formation, and neural prediction rather than a single settled explanation.',
    },
    {
      id: 'thermodynamic-arrow-of-time',
      title: 'The Thermodynamic Arrow of Time',
      status: 'Established Concept',
      summary:
        'The macroscopic asymmetry defined by the tendency of isolated systems to evolve toward higher entropy over time, in contrast to time-symmetric microscopic laws.',
      detail:
        'Distinguishing the thermodynamic arrow from mathematical time symmetry and cosmological boundary conditions helps prevent conceptual confusion.',
    },
    {
      id: 'entropy-irreversibility',
      title: 'Entropy and Irreversibility',
      status: 'Established Concept',
      summary:
        'Statistical and classical thermodynamics linking microstate multiplicity, energy dispersal, and irreversible processes in closed and real systems.',
      detail:
        'ΔS ≥ 0 for an isolated system (∮ δQ / T ≤ 0 for cyclic processes). Foundational both to engineering heat engines and to questions about cosmic directionality.',
      crossRef: {
        label: 'Engineering → Thermodynamics',
        href: '/engineering#thermodynamics',
      },
    },
    {
      id: 'three-times',
      title: 'Physical, Cosmological & Psychological Time',
      status: 'Established Concept',
      summary:
        'Separating three distinct usages of the word “time”: the parameter t in physical equations, cosmic expansion history, and subjective human duration.',
      detail:
        'Conflating these three domains frequently produces misleading claims in popular science and philosophy.',
    },
  ] as ArchiveEntry[],
  clausiusCrossRef: {
    title: 'Clausius–Clapeyron Equation',
    equation: 'dP / dT = L / (T · ΔV)',
    note:
      'Governs phase-equilibrium coexistence curves (vapour pressure, boiling, latent heat). Primarily archived under Engineering → Thermodynamics.',
    href: '/engineering#thermodynamics',
  },
};

export const HISTORY_ARCHAEOLOGY = {
  code: 'E',
  id: 'collection-history',
  title: 'History & Archaeology',
  entry: {
    id: 'lost-city-of-troy',
    title: 'The Lost City of Troy',
    status: 'Reading Note' as EpistemicStatus,
    subtitle: 'Myth, excavation, and the discipline of historical evidence',
    layers: [
      {
        label: 'Literary Account',
        body:
          'Homer’s Iliad and later classical epics preserve a rich poetic narrative of war, diplomacy, and Bronze Age memory — written centuries after the events they describe.',
      },
      {
        label: 'Archaeological Site (Hisarlik)',
        body:
          'Excavations at Hisarlik in northwestern Turkey (initiated by Frank Calvert and Heinrich Schliemann, later refined with modern stratigraphy) uncovered a multi-layered Bronze Age settlement spanning Troy I through IX.',
      },
      {
        label: 'Myth vs. Evidence',
        body:
          'Archaeology confirms a strategically situated, fortified Late Bronze Age city that experienced destruction layers and probable regional conflict, alongside possible links to Hittite records referencing Wilusa.',
      },
      {
        label: 'Limits of Conclusion',
        body:
          'Surviving strata cannot verify individual legendary figures, divine interventions, or poetic plot details as literal historical fact.',
      },
    ],
  },
};

export const JAPANESE_CONCEPTS = {
  code: 'F',
  id: 'collection-culture',
  title: 'Language, Culture & Japanese Concepts',
  note:
    'Brief linguistic notes distinguishing actual cultural usage from simplified online slogans. None of these terms describe every Japanese person uniformly.',
  concepts: [
    {
      id: 'shikata-ga-nai',
      term: 'Shikata ga nai',
      script: '仕方がない',
      gloss: '“It cannot be helped” / “There is no other way”',
      context:
        'An everyday expression acknowledging circumstances genuinely outside one’s control, used practically or stoically depending on context.',
      nuance:
        'Distinct from apathy or fatalistic resignation; in historical and personal usage it can coexist with quiet endurance and practical adaptation.',
    },
    {
      id: 'enryo',
      term: 'Enryō',
      script: '遠慮',
      gloss: 'Restraint / hesitation / consideration before imposing',
      context:
        'Refers to polite self-restraint, holding back from asking directly or declining modestly out of consideration for social harmony and another person’s burden.',
      nuance:
        'Unlike simple shyness, it operates as a relational calibration — and can also create unspoken misunderstandings when expectations differ.',
    },
    {
      id: 'yutori',
      term: 'Yutori',
      script: 'ゆとり',
      gloss: 'Margin / breathing room / unhurried spaciousness',
      context:
        'Used literally and figuratively for room to spare — in time, money, schedule, or mental composure (and famously debated in Japanese educational policy as yutori kyōiku).',
      nuance:
        'Not merely a minimalist decor aesthetic or productivity slogan; it carries specific social and policy history.',
    },
    {
      id: 'kintsugi',
      term: 'Kintsugi',
      script: '金継ぎ',
      gloss: 'Gold joinery — urushi lacquer ceramic repair',
      context:
        'A traditional craft technique repairing broken pottery with lacquer dusted with powdered gold, silver, or platinum, making the repair part of the object’s visible history.',
      nuance:
        'While frequently adapted abroad as a general metaphor for resilience, it is first a demanding, material craft with aesthetic lineage rooted in tea culture.',
    },
  ],
};

export const LITERATURE_INFLUENCES = {
  code: 'G',
  id: 'collection-literature',
  title: 'Literature & Personal Influences',
  entry: {
    id: 'edgar-allan-poe',
    category: 'Literary Essay',
    title: 'Why I Admire Edgar Allan Poe',
    subtitle:
      'On literary influence, analytical detection, psychological unease and the making of ১৮.৯ হার্জ.',
    relatedBookSlug: '18-9-hz',
    openingParagraphs: [
      'Edgar Allan Poe occupies an interesting place in my literary imagination, not simply because of the atmosphere surrounding his work, but because of the way he approached the construction of a story.',
      'His writing brings together psychological tension, narrative design, uncertainty and the careful arrangement of information. There is often a distance between what appears to be happening and what the reader is gradually invited to understand. That distance is part of what makes his work so compelling to revisit.',
      'My interest in Poe is also connected to my own writing. My Bengali psychological thriller, ১৮.৯ হার্জ, was written with an awareness of the literary legacy he helped shape. His influence was a point of inspiration, particularly through the tradition of psychological and analytical storytelling associated with his work. This does not make my book an imitation of Poe. Influence and imitation are not the same thing, and I regard that distinction as important.',
      'The three stories featuring Auguste Dupin are particularly significant:',
    ],
    dupinStories: [
      { title: 'The Murders in the Rue Morgue', year: '1841' },
      { title: 'The Mystery of Marie Rogêt', year: '1842–1843' },
      { title: 'The Purloined Letter', year: '1844' },
    ],
    closingParagraphs: [
      'Together, these stories are commonly discussed as the Dupin stories. They occupy an important position in the development of detective fiction and offer an enduring exploration of observation, inference and analytical reasoning.',
      'What interests me about Dupin is the distinction between merely receiving information and understanding what that information implies. An observation, by itself, does not necessarily provide an explanation. Its significance depends on context, relationships, overlooked details and the ability to reconsider an apparently obvious conclusion.',
      'That distinction has a wider relevance beyond detective fiction.',
      'People often mistake familiarity for understanding. We see something, assign it an interpretation and then become attached to that interpretation. Yet perception is not always reliable, and the first explanation is not necessarily the correct one. The process of examining an assumption can sometimes be more revealing than the assumption itself.',
      'Poe\'s work also demonstrates how atmosphere can become part of narrative construction. Unease does not always depend on an explicit threat. It can emerge through uncertainty, restricted information, an unstable sense of reality or the gradual recognition that something is not quite what it first appeared to be.',
      'I find that intersection between psychological experience and narrative structure particularly interesting.',
      'There is also something worth considering in the way mystery fiction engages the reader. A story does not merely reveal information; it manages the reader\'s expectations about information. What is withheld, what is emphasised, what appears incidental and what becomes significant all contribute to the experience of reading.',
      'For me, Poe remains an important literary influence because his work invites attention to both the architecture of a story and the uncertainty of human perception.',
      'His legacy is not limited to the history of detective fiction or Gothic literature. It also offers a way to think about the relationship between observation, interpretation, psychological experience and the stories we construct to make sense of the world.',
      'That relationship was part of the literary territory I wanted to explore when writing ১৮.৯ হার্জ.',
      'And perhaps that is one of the reasons I continue to return to his work: a good mystery does not merely ask what happened. It asks how we came to believe that we understood what happened in the first place.',
    ],
  },
};

export const RELATIONSHIP_NARRATIVES = {
  code: 'H',
  id: 'collection-narratives',
  title: 'Relationship Narratives & Belief',
  disclaimer:
    'Categorised under cultural and spiritual belief narratives — explicitly separate from established clinical or empirical psychology.',
  entry: {
    id: 'twin-flame-theory',
    title: 'Twin Flame Theory',
    status: 'Cultural Narrative' as EpistemicStatus,
    summary:
      'A popular spiritual and relationship narrative proposing two halves of a single shared soul experiencing intense attraction, conflict, separation, and eventual reunion.',
    points: [
      {
        label: 'Popular Origins & Terminology',
        body:
          'Although loosely echoing ancient mythic motifs such as Aristophanes’ speech in Plato’s Symposium, modern “twin flame” vocabulary largely consolidated within late-20th-century New Age communities and contemporary social media.',
      },
      {
        label: 'Narratives, Projection & Idealisation',
        body:
          'From a psychological perspective, intense relational conviction can overlap with projection, intermittent reinforcement, anxious attachment dynamics, and romantic idealisation — without requiring metaphysical explanations.',
      },
      {
        label: 'Why People Find It Meaningful',
        body:
          'Shared mythic language offers structure and significance during turbulent emotional attachment, making ambiguity or painful separation feel purposeful.',
      },
      {
        label: 'What Evidence Does & Does Not Support',
        body:
          'Twin flame theory is not an empirically established psychological construct or testable scientific theory. It cannot substantiate claims about destiny or excuse harmful relationship patterns.',
      },
    ],
  },
};
