export interface EngineeringDiscipline {
  id: string;
  code: string;
  title: string;
  equationLabel: string;
  equation: string;
  secondaryEquation?: {
    label: string;
    equation: string;
    note: string;
    crossRef?: {
      label: string;
      href: string;
    };
  };
  note: string;
  topics: string[];
  highlightedGroup?: {
    title: string;
    items: string[];
    caption?: string;
  };
}

export const ENGINEERING_IDENTITY = {
  designation: 'Mechanical Engineer',
  degree: 'B.Tech in Mechanical Engineering',
  graduationYear: '2025',
  intro:
    'Mechanical engineering provides a disciplined vocabulary for the physical world — fluid flow, energy, heat, pressure, motion, and real-world system constraints. What follows maps academic foundations and ongoing areas of technical interest separately from secondary industrial employment.',
} as const;

export const ENGINEERING_DISCIPLINES: EngineeringDiscipline[] = [
  {
    id: 'fluid-mechanics',
    code: 'A',
    title: 'Fluid Mechanics',
    equationLabel: 'Bernoulli equation (steady, incompressible, inviscid streamline)',
    equation: 'P / (ρg) + v² / (2g) + z = const',
    note: 'Governing behaviour of fluids at rest and in motion, from conservation laws to real viscous losses inside practical piping and pump systems.',
    topics: [
      'Fluid statics',
      'Fluid dynamics',
      'Continuity equation',
      'Conservation of mass, momentum and energy',
      "Bernoulli's principle",
      'Viscous flow',
      'Laminar and turbulent flow',
      'Reynolds number',
      'Boundary-layer theory',
      'Hydrodynamic behaviour',
      'Pressure losses',
      'Flow resistance',
      'Practical fluid systems',
    ],
  },
  {
    id: 'thermodynamics',
    code: 'B',
    title: 'Thermodynamics',
    equationLabel: 'First law (closed system) · Clausius inequality',
    equation: 'dU = δQ − δW   ·   ∮ δQ / T ≤ 0',
    secondaryEquation: {
      label: 'Clausius–Clapeyron equation (phase equilibrium)',
      equation: 'dP / dT = L / (T · ΔV)',
      note: 'Relates the slope of a phase-coexistence curve (pressure vs. temperature) to latent heat L and specific volume change ΔV across phase transitions.',
      crossRef: {
        label: 'Cross-reference: Physics, Cosmology & Time',
        href: '/mind-meaning-absurd#collection-physics-time',
      },
    },
    note: 'Energy conversion, irreversibility, entropy, and the theoretical and practical cycles governing heat engines, refrigeration, and power systems.',
    topics: [
      'Zeroth law',
      'First law',
      'Second law',
      'Entropy',
      'Irreversibility',
      'Thermodynamic properties',
      'Thermodynamic processes',
      'Energy conversion',
      'Heat engines',
      'Refrigeration and heat pumps',
    ],
    highlightedGroup: {
      title: 'Thermodynamic Cycles of Particular Interest',
      items: ['Brayton cycle', 'Carnot cycle', 'Reversed Carnot cycle'],
      caption: 'Reference cycle: Brayton cycle (ideal constant-pressure gas-turbine cycle).',
    },
  },
  {
    id: 'heat-transfer',
    code: 'C',
    title: 'Heat Transfer',
    equationLabel: "Fourier's law of conduction (1D steady state)",
    equation: 'q = −k · A · (dT / dx)',
    note: 'Mechanisms by which thermal energy moves across boundaries and through solids and fluids under steady-state and transient conditions.',
    topics: [
      'Conduction',
      'Convection',
      'Radiation',
      'Thermal resistance',
      'Heat exchangers',
      'Transient heat transfer',
      'Steady-state heat transfer',
    ],
  },
  {
    id: 'classical-physics',
    code: 'D',
    title: 'Classical Physics',
    equationLabel: "Newton's second law (constant mass)",
    equation: 'F = m · a   ·   W = ∫ F · ds',
    note: 'Macroscopic foundations linking force, motion, energy, oscillation, wave propagation, and the response of engineering materials.',
    topics: [
      'Classical mechanics',
      'Newtonian mechanics',
      'Motion and forces',
      'Energy and work',
      'Oscillations',
      'Waves',
      'Material behaviour',
      'Applied physics',
    ],
  },
];

export interface TechnicalNote {
  index: string;
  title: string;
  area: string;
  date: string;
  summary: string;
  body?: string;
}

/** Keep empty until real technical notes are written by Tuhin Das. */
export const TECHNICAL_NOTES: TechnicalNote[] = [];
