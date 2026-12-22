export interface ProjectMetaField {
  label: string;
  value: string;
}

export interface ProjectProperty {
  property: string;
  value: string;
  unit?: string;
  note?: string;
}

export interface ProjectParameterRow {
  parameter: string;
  symbol: string;
  range: string;
  context: string;
}

export interface ProjectResultTableRow {
  cuttingSpeed: string;
  maxTemp: string;
  heatFlux: string;
}

export interface ProjectFigure {
  id: string;
  figureNumber: string;
  reportPage: string;
  title: string;
  src: string;
  alt: string;
  classification:
    | 'Schematic from Submitted Report'
    | 'Conceptual / Report Illustration'
    | 'Illustrative Figure Reproduced from Submitted Report';
  caption: string;
}

export interface ProjectReference {
  number: number;
  citation: string;
  doi?: string;
}

export interface EngineeringProject {
  slug: string;
  category: 'Academic Projects';
  subCategory: 'Final-Year Project';
  status: 'Submitted B.Tech Project · June 2025';
  title: string;
  shortTitle: string;
  tagline: string;
  abstract: string;
  editorialOverview: string[];
  academicMetadata: ProjectMetaField[];
  acknowledgementNote: string;
  problemStatement: {
    summary: string;
    objectives: string[];
    scope: string[];
  };
  materials: {
    workpiece: {
      name: string;
      designation: string;
      rationale: string;
      properties: ProjectProperty[];
    };
    tool: {
      name: string;
      designation: string;
      gradesNote: string;
      properties: ProjectProperty[];
    };
  };
  methodology: {
    workflowSteps: string[];
    formulationChoice: string;
    modellingNotes: { heading: string; detail: string }[];
    thermoMechanical: {
      summary: string;
      heatSources: string[];
      thermalBoundaries: string[];
    };
    wearModel: {
      title: string;
      equation: string;
      equationLabel: string;
      variables: { symbol: string; meaning: string }[];
      note: string;
    };
    postProcessing: string[];
    iterationProtocol: string;
  };
  machiningParameters: {
    note: string;
    rows: ProjectParameterRow[];
  };
  validationSetupProposed: {
    heading: string;
    framingNote: string;
    items: { label: string; detail: string }[];
  };
  softwareIdentified: {
    note: string;
    rows: { software: string; purpose: string }[];
  };
  reportedResults: {
    heading: string;
    methodologicalNote: string;
    stressSummary: string[];
    temperatureSummary: string[];
    heatPartition: { sink: string; share: string }[];
    table41Caption: string;
    table41: ProjectResultTableRow[];
    chipFormation: string[];
    parameterImpacts: { heading: string; points: string[] }[];
    coolingComparison: { condition: string; reportedOutcome: string }[];
    validationComparison: {
      quantitative: string[];
      qualitative: string[];
      errorSources: { source: string; impact: string }[];
    };
    optimisation: {
      bestCase: { parameter: string; value: string }[];
      outcome: string;
      tradeOffs: string[];
    };
    empiricalEquations: { label: string; equation: string }[];
    chapter5Highlights: string[];
  };
  engineeringInsights: {
    intro: string;
    connections: { domain: string; insight: string }[];
  };
  limitations: { title: string; detail: string }[];
  futureDirections: { title: string; items: string[] }[];
  figures: ProjectFigure[];
  references: ProjectReference[];
  featuredFigureId: string;
}

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    slug: 'fem-analysis-cbn-tool-wear',
    category: 'Academic Projects',
    subCategory: 'Final-Year Project',
    status: 'Submitted B.Tech Project · June 2025',
    title: 'FEM Analysis for Tool Wear (CBN) at Optimum Machining Parameters',
    shortTitle: 'FEM Analysis of CBN Tool Wear',
    tagline:
      'A B.Tech final-year study examining coupled thermo-mechanical finite element modelling, Archard wear formulation, and parameter optimisation for Cubic Boron Nitride tools machining hardened AISI 52100 bearing steel.',
    abstract:
      'Submitted in partial fulfilment of the Bachelor of Technology in Mechanical Engineering (June 2025), this report investigates the application of the Finite Element Method (FEM) to analyse stress, temperature, chip formation, and wear progression in Cubic Boron Nitride (CBN) cutting tools. The study frames a combined numerical and proposed experimental workflow aimed at balancing wear mitigation, cutting stability, and machining productivity.',
    editorialOverview: [
      'Machining hardened steels places severe coupled loads on a cutting edge: intense plastic deformation in the primary shear zone, high contact pressure and sliding friction along the rake and flank faces, and rapid temperature rises that can shift wear from mechanical abrasion toward thermally activated diffusion.',
      'This final-year B.Tech report explores how finite element simulation can be structured to study those coupled phenomena specifically for Cubic Boron Nitride (CBN) tooling on hardened AISI 52100 bearing steel (60 HRC) — connecting fundamental mechanics, heat transfer, material constitutive behaviour, and tribological wear modelling within a single academic framework.',
      'Presented here as an academic case study, the page documents the methodology, physical parameters, illustrative report figures, and results recorded in the June 2025 submission — while keeping a transparent boundary between what the report designates as proposed experimental validation, what appears in its discussion chapters, and what lies ahead as future work.',
    ],
    academicMetadata: [
      { label: 'Qualification', value: 'Bachelor of Technology in Mechanical Engineering' },
      { label: 'Author', value: 'Tuhin Das (Roll / Reg. 26300722060)' },
      { label: 'Institution', value: 'Regent Education and Research Foundation Group of Institutions, Barrackpore, West Bengal, India' },
      { label: 'University Affiliation', value: 'Maulana Abul Kalam Azad University of Technology (MAKAUT)' },
      { label: 'Supervisor', value: 'Dr. Banarsi Pandey, Assistant Professor (Department of Mechanical Engineering)' },
      { label: 'Submission', value: 'June 2025' },
      { label: 'Project Classification', value: 'B.Tech Final-Year Academic Project (Not independently funded industrial research)' },
    ],
    acknowledgementNote:
      'Departmental guidance also acknowledged Mr. Puspendu Chandra Chandra (Head of Department, Mechanical Engineering) along with department faculty and project group members.',
    problemStatement: {
      summary:
        'Despite CBN being second only to diamond in hardness and chemically inert to ferrous alloys, tool wear remains a primary constraint on productivity, dimensional integrity, and tooling cost in hard turning. Empirical trials alone struggle to isolate the interacting effects of cutting speed, feed rate, depth of cut, heat generation, friction, and constitutive hardening.',
      objectives: [
        'Structure a Finite Element Method (FEM) model for simulating machining with Cubic Boron Nitride (CBN) cutting tools and hardened ferrous workpieces.',
        'Examine stress, strain, and temperature distributions within the CBN tool and workpiece cutting zone.',
        'Evaluate dominant wear mechanisms (abrasive, adhesive, and diffusion) and wear progression under varying machining parameters and cooling conditions.',
        'Outline a controlled experimental validation procedure for comparing predicted flank and crater wear rates and patterns.',
        'Identify machining parameter combinations balancing reduced tool wear with practical material removal rates and surface finish.',
        'Outline a framework integrating FEM analysis into tool-life management, predictive maintenance, and parameter selection.',
      ],
      scope: [
        '2D orthogonal (and optionally 3D oblique/turning) cutting model formulations using commercial FEM packages.',
        'Hardened steel / bearing steel machining with primary focus on AISI 52100 (60 HRC).',
        'Variation of cutting speed, feed rate, depth of cut, and thermal boundary conditions representing dry, wet, or cryogenic cooling.',
        'Steady-state cutting conditions as the primary study boundary, excluding transient vibrations and runout unless noted.',
        'Explicit recognition in Chapter 1 (§1.13) that full experimental execution may extend beyond the immediate scope of a theoretical exposition.',
      ],
    },
    materials: {
      workpiece: {
        name: 'AISI 52100 Bearing Steel',
        designation: 'Hardened · 60 HRC',
        rationale:
          'A chromium-alloyed bearing steel widely machined with CBN tooling in automotive and aerospace precision-finishing applications.',
        properties: [
          { property: 'Hardness', value: '60', unit: 'HRC' },
          { property: 'Density', value: '7.85', unit: 'g/cm³' },
          { property: "Young's Modulus", value: '210', unit: 'GPa' },
          { property: 'Thermal Conductivity', value: '42', unit: 'W/m·K' },
          {
            property: 'Constitutive Plasticity Model',
            value: 'Johnson–Cook Plasticity Model',
            note: 'Captures large strain, high strain-rate deformation, and thermal softening (parameters A, B, n, m referenced).',
          },
        ],
      },
      tool: {
        name: 'Cubic Boron Nitride (CBN)',
        designation: 'Superhard Synthetic Tool Material',
        gradesNote:
          'The methodology distinguishes CBN-L (low CBN content for finishing hardened steels) and CBN-H (high CBN content for roughing and more demanding cuts).',
        properties: [
          {
            property: 'Hardness',
            value: '3,500',
            unit: 'HV',
            note: 'Ch. 1 (§1.5) additionally notes CBN hardness in the approximate range of 40–45 GPa.',
          },
          { property: 'Fracture Toughness', value: '4.5', unit: 'MPa·√m' },
          { property: 'Thermal Conductivity', value: '130', unit: 'W/m·K' },
          { property: 'Coefficient of Thermal Expansion', value: '4.5 × 10⁻⁶', unit: '/°C' },
          {
            property: 'Thermal Stability (Background)',
            value: 'Up to ~1,370–1,400',
            unit: '°C',
            note: 'Ch. 1 (§1.5) cites ~1,370°C; Ch. 2 (§2.3.1) cites up to 1,400°C. Chemically inert to ferrous materials compared with diamond.',
          },
        ],
      },
    },
    methodology: {
      workflowSteps: [
        'Workpiece & Tool Selection',
        'FEM Model Development',
        'Coupled Simulation',
        'Experimental Validation (Proposed Setup)',
        'Parameter Optimisation',
      ],
      formulationChoice: 'Lagrangian formulation with adaptive remeshing',
      modellingNotes: [
        {
          heading: 'Geometric Modelling',
          detail:
            'Simplified 2D orthogonal cutting model for computational efficiency, with 3D turning modelling identified where computational resources permit more realistic chip flow.',
        },
        {
          heading: 'Mesh Generation & Refinement',
          detail:
            'Fine element discretisation (~10 μm element size) concentrated near the workpiece cutting zone, transitioning to a coarser mesh away from the contact interface. Adaptive remeshing handles severe element distortion and chip separation.',
        },
        {
          heading: 'Material Behaviour Assumptions',
          detail:
            'Elasto-plastic Johnson–Cook formulation applied to the workpiece to incorporate strain hardening, strain-rate sensitivity, and thermal softening. The CBN tool is modelled under a rigid-body assumption because elastic deformation is negligible relative to workpiece plasticity.',
        },
        {
          heading: 'Lagrangian vs. Eulerian Formulation',
          detail:
            'The Lagrangian approach tracks material deformation naturally and supports chip formation history; the Eulerian approach uses a fixed mesh suited to steady-state analysis. The report selects a Lagrangian formulation combined with adaptive remeshing.',
        },
        {
          heading: 'Boundary Constraints',
          detail:
            'Workpiece fixed at one end under orthogonal cutting assumptions, with prescribed cutting velocity imposed along the cutting direction.',
        },
      ],
      thermoMechanical: {
        summary:
          'Because tool wear accelerates sharply with interface temperature, the methodology couples mechanical deformation directly with heat generation and conduction across the tool, chip, and workpiece.',
        heatSources: [
          'Plastic deformation in the primary shear zone (~70% of generated heat).',
          'Sliding friction along the tool–chip interface (~30% of generated heat).',
        ],
        thermalBoundaries: [
          'Convection cooling applied at exposed surfaces where wet or cryogenic conditions are considered.',
          'Thermal contact conductance governing heat transfer across the tool–chip interface.',
        ],
      },
      wearModel: {
        title: "Archard's Wear Model (Chapter 3, §3.5.3)",
        equation: 'Ẇ = k · (p · v) / H',
        equationLabel: 'Differential sliding wear-rate formulation reported in the submission',
        variables: [
          { symbol: 'Ẇ', meaning: 'Wear rate (listed as mm³/N·m in Ch. 3, §3.5.3 of the submitted report)' },
          { symbol: 'k', meaning: 'Empirical wear coefficient calibrated against experimental data' },
          { symbol: 'p', meaning: 'Normal contact pressure at the tool–workpiece / tool–chip interface' },
          { symbol: 'v', meaning: 'Local sliding velocity' },
          { symbol: 'H', meaning: 'Hardness of the cutting tool material' },
        ],
        note: 'Chapter 2 (§2.4.3) earlier prints the simplified literature form W = k · (Fn / H) alongside v as sliding velocity; Chapter 3 (§3.5.3) adopts the local pressure–velocity form shown above for FEM post-processing.',
      },
      postProcessing: [
        'Von Mises stress fields in the tool and workpiece cutting zone.',
        'Equivalent plastic strain distribution across the chip formation zone.',
        'Peak tool temperatures critical for thermally activated diffusion wear.',
        'Heat partitioning fractions between chip, tool, and workpiece.',
        'Flank wear progression against cutting time and crater wear depth along the rake face.',
      ],
      iterationProtocol:
        'Model refinement compares FEM wear predictions against experimental measurements, iteratively adjusting the empirical wear coefficient (k) in Archard’s model until prediction error falls below 10%.',
    },
    machiningParameters: {
      note: 'Chapter 3 (§3.4) defines the following study parameter matrix. For context, Chapter 1 (§1.10.2) notes a broader typical CBN industrial feed range of 0.05–0.3 mm/rev and finishing depths up to 0.8 mm.',
      rows: [
        {
          parameter: 'Cutting Speed',
          symbol: 'Vc',
          range: '100–300 m/min',
          context: 'High-speed machining regime for CBN tools',
        },
        {
          parameter: 'Feed Rate',
          symbol: 'f',
          range: '0.05–0.2 mm/rev',
          context: 'Study window balancing productivity and tool life',
        },
        {
          parameter: 'Depth of Cut',
          symbol: 'ap',
          range: '0.1–0.5 mm',
          context: 'Finishing to semi-roughing hard turning range',
        },
        {
          parameter: 'Cutting Fluid Condition',
          symbol: '—',
          range: 'Dry (baseline)',
          context: 'Wet and cryogenic cooling considered as additional thermal boundary cases',
        },
      ],
    },
    validationSetupProposed: {
      heading: 'Experimental Validation Setup (Proposed in Chapter 3, §3.7)',
      framingNote:
        'Important integrity note: Chapter 3 explicitly titles this configuration as a proposed experimental validation setup. No claim is made on this page of personal operation of CNC machinery, Kistler dynamometers, optical microscopes, or SEM instruments.',
      items: [
        { label: 'Machine Tool', detail: 'CNC lathe (e.g., HAAS ST-20)' },
        { label: 'Force Measurement', detail: 'Kistler dynamometer measuring cutting force components (Fx, Fy, Fz)' },
        { label: 'Workpiece Geometry', detail: 'Hardened AISI 52100 steel bars (Ø50 mm × 200 mm)' },
        { label: 'CBN Insert Designation', detail: 'SNGA 120408 (ISO designation)' },
        { label: 'Tool Holder', detail: 'PCLNR 2525M12' },
        {
          label: 'Wear Metrology',
          detail: 'Optical microscopy for flank wear (ISO 3685), Scanning Electron Microscopy (SEM) for wear mechanisms, and 3D profilometry for crater wear depth',
        },
        { label: 'Primary Tracking Metric', detail: 'Maximum flank wear land width (VBmax) plotted against machining time' },
      ],
    },
    softwareIdentified: {
      note: 'The following packages are listed in Chapter 3 (§3.9) as software identified in the submitted methodology. Listing them reflects the report documentation rather than a claim of certified proficiency across every tool.',
      rows: [
        { software: 'ANSYS / ABAQUS', purpose: 'FEM modeling & coupled thermo-mechanical simulation' },
        { software: 'Deform-3D', purpose: 'Machining-specific finite element simulation' },
        { software: 'MATLAB', purpose: 'Data analysis & wear model calibration' },
        { software: 'ImageJ', purpose: 'Wear measurement from microscopy images' },
      ],
    },
    reportedResults: {
      heading: 'Results Reported in the Submitted Project Report',
      methodologicalNote:
        'Methodological transparency note: In the submitted June 2025 PDF, Chapter 1 (§1.13) and Chapter 3 (§3.7) frame experimental validation as a proposed setup, whereas Chapters 4 and 5 present quantitative comparisons between FEM outputs and experimental measurements. That internal discrepancy requires verification against the original project records; accordingly, all values below are reproduced faithfully as reported in the submitted document and are not represented as independently verified experimental findings.',
      stressSummary: [
        'Maximum principal stresses of 400–600 MPa concentrated at the tool nose radius.',
        'Shear stress peaks of 750–900 MPa along the primary shear zone.',
        'Compressive stresses dominating the tool–chip contact interface region.',
        'Progressive stress intensification with increasing cutting speed and non-linear distributions driven by work hardening.',
      ],
      temperatureSummary: [
        'Maximum tool temperatures reported in the range of 800–1,100 °C depending on cutting parameters.',
        'Steep thermal gradients exceeding 500 °C/mm near the cutting edge.',
      ],
      heatPartition: [
        { sink: 'Carried away by chips', share: '60–70%' },
        { sink: 'Conducted into the tool', share: '20–25%' },
        { sink: 'Conducted into the workpiece', share: '10–15%' },
      ],
      table41Caption: 'Table 4.1 — Reported temperature and heat-flux variation with cutting speed (report p. 37)',
      table41: [
        { cuttingSpeed: '100', maxTemp: '820', heatFlux: '15.2' },
        { cuttingSpeed: '200', maxTemp: '950', heatFlux: '28.7' },
        { cuttingSpeed: '300', maxTemp: '1,080', heatFlux: '42.3' },
      ],
      chipFormation: [
        'Segmented chip formation reported at elevated cutting speeds (>250 m/min).',
        'Chip compression ratios spanning 1.8–2.6.',
        'Secondary shear zone thickness increasing with feed rate.',
        'Chip curl radius decreasing as cutting speed rises.',
      ],
      parameterImpacts: [
        {
          heading: 'Effect of Cutting Speed (§4.2.1)',
          points: [
            'Reported wear rate increased by 180% when cutting speed rose from 100 to 300 m/min.',
            'Transition point noted near 220 m/min where diffusion wear surpassed abrasive wear as the dominant mechanism.',
            'Balanced operating range identified at 180–220 m/min.',
          ],
        },
        {
          heading: 'Effect of Feed Rate (§4.2.2)',
          points: [
            'Flank wear progression reported as linear with feed rate.',
            'Crater wear exhibited parabolic growth with increasing feed.',
            'Best compromise reported at 0.12 mm/rev across the evaluated conditions.',
          ],
        },
        {
          heading: 'Effect of Depth of Cut (§4.2.3)',
          points: [
            'Minimal impact reported under finishing cuts (<0.3 mm).',
            'Significant wear influence emerging above 0.4 mm (roughing regime).',
            'Stable cutting value reported as 0.25 mm.',
          ],
        },
      ],
      coolingComparison: [
        { condition: 'Dry cutting (baseline)', reportedOutcome: 'Highest wear rate — 0.012 mm/min' },
        { condition: 'Wet machining', reportedOutcome: '35% reported wear reduction relative to dry' },
        { condition: 'Cryogenic cooling', reportedOutcome: '50% reported improvement over dry cutting' },
      ],
      validationComparison: {
        quantitative: [
          'Flank wear (VBmax) after 15 minutes: FEM reported 0.18 mm versus experimental figure of 0.21 mm (the report notes a 16.7% difference).',
          'Crater depth agreement reported within 12% across evaluated cases.',
          'Chapter 5 (§5.1) summarises overall prediction accuracy as within approximately 15%.',
        ],
        qualitative: [
          'Reported abrasive grooves on the flank face matching predicted contact zones.',
          'Crater wear locations corresponding to simulated peak rake-face temperature regions.',
          'Comparable notch wear formation along the depth-of-cut boundary.',
        ],
        errorSources: [
          { source: 'Material property assumptions in FEM', impact: '5–8%' },
          { source: 'Wear coefficient (k) variations during cutting', impact: '10–12%' },
          { source: 'Measurement uncertainties', impact: '3–5%' },
        ],
      },
      optimisation: {
        bestCase: [
          { parameter: 'Cutting Speed (Vc)', value: '195 m/min' },
          { parameter: 'Feed Rate (f)', value: '0.10 mm/rev' },
          { parameter: 'Depth of Cut (ap)', value: '0.20 mm' },
        ],
        outcome: 'Reported predicted tool-life improvement: 2.3× relative to baseline conditions.',
        tradeOffs: [
          'Productivity versus tool-life Pareto front conceptualised.',
          'Surface finish constraints capping maximum permissible feed rate.',
          'Machine power requirements influencing upper cutting-speed selection.',
        ],
      },
      empiricalEquations: [
        { label: 'Flank wear progression (§4.5.1)', equation: 'VB = 0.008 · e^(0.015 · Vc) · t^0.78' },
        { label: 'Crater wear progression (§4.5.1)', equation: 'KT = 0.0043 · T^1.2 · f^0.9' },
      ],
      chapter5Highlights: [
        'Abrasive wear identified as dominant below ~200 m/min; diffusion wear noted as critical at higher cutting speeds.',
        'Crater wear showed stronger sensitivity to interface temperature than flank wear.',
        'Chapter 5 additionally notes a 23% cost reduction through extended tool life in simulated production runs.',
      ],
    },
    engineeringInsights: {
      intro:
        'A machining zone is small enough to fit inside a single millimetre, yet it pulls almost every core mechanical engineering discipline into simultaneous interaction:',
      connections: [
        {
          domain: 'Thermodynamics & Heat Transfer',
          insight:
            'Mechanical work invested in shearing metal converts largely into thermal energy — partitioned unevenly between chip, tool, and workpiece according to thermal conductivity and steep boundary gradients.',
        },
        {
          domain: 'Contact Mechanics & Tribology',
          insight:
            'At the rake and flank faces, intense compressive stress meets high sliding velocity. Archard’s relation formalises how pressure, relative motion, and material hardness govern cumulative wear volume.',
        },
        {
          domain: 'Materials Science & Metallurgy',
          insight:
            'Choosing CBN over carbide or diamond reflects chemical reactivity as much as hardness: diamond graphitises against hot iron, while CBN retains hardness and chemical inertness against ferrous alloys at high temperatures.',
        },
        {
          domain: 'Fluid Mechanics & Thermal Boundary Conditions',
          insight:
            'Dry, wet, and cryogenic regimes alter convective heat extraction across the cutting zone — balancing lower interface temperatures against the risk of thermal shock on brittle superhard edges.',
        },
        {
          domain: 'Numerical Methods (FEM)',
          insight:
            'Discretising continuum plasticity, friction, and conduction into finite elements makes coupled fields visible before metal is ever cut — provided constitutive inputs and empirical coefficients remain grounded.',
        },
      ],
    },
    limitations: [
      {
        title: 'Material Scope',
        detail: 'Restricted to hardened AISI 52100 bearing steel (60 HRC); other alloys, cast irons, or superalloys exhibit different constitutive and chemical wear behaviour.',
      },
      {
        title: '2D Model Constraints',
        detail: 'Simplified 2D orthogonal cutting geometry cannot capture full 3D oblique chip flow, nose-radius ploughing, or edge-chamfer geometry effects completely.',
      },
      {
        title: 'Empirical Wear Coefficient Calibration',
        detail: 'Archard’s wear coefficient (k) depends strongly on tool grade, coating, and contact temperature and requires dedicated experimental calibration rather than universal constants.',
      },
      {
        title: 'Omitted Dynamic Effects',
        detail: 'Steady-state assumptions exclude machine-tool chatter, spindle runout, intermittent impact shock, and fixture compliance.',
      },
    ],
    futureDirections: [
      {
        title: 'Advanced Wear Physics',
        items: [
          'Molecular dynamics modelling for nanoscale wear and bonding mechanisms.',
          'Oxidation wear models integrated for high-temperature cutting regimes.',
        ],
      },
      {
        title: 'FEM + Machine Learning Integration',
        items: [
          'Hybrid FEM–AI surrogate models for real-time tool-wear estimation.',
          'Neural-network-assisted multi-objective parameter optimisation.',
        ],
      },
      {
        title: 'Multi-Scale Modelling',
        items: [
          'Macro-scale FEM coupled with micro-scale grain-level effects and nano-scale coating degradation.',
        ],
      },
      {
        title: 'Broader Materials & Cutting Conditions',
        items: [
          'Nickel-based superalloys such as Inconel 718.',
          'Additively manufactured metals with anisotropic microstructures.',
          'Interrupted cutting conditions involving cyclic thermal and mechanical shock.',
        ],
      },
      {
        title: 'Economic & Sustainability Analysis',
        items: [
          'Cost–benefit models weighing CBN insert savings against coolant/cryogenic expenditure, energy consumption, and throughput.',
        ],
      },
    ],
    featuredFigureId: 'fig-3-1',
    figures: [
      {
        id: 'fig-1-1',
        figureNumber: 'Figure 1.1',
        reportPage: 'Report p. 1 (PDF p. 10)',
        title: 'Primary Tool Wear Zones (Crater, Flank & Notch Wear)',
        src: '/images/projects/fem-cbn/fig-1-1-tool-wear.png',
        alt: 'Schematic showing crater wear on the rake face, flank wear on the flank face, and notch wear along the cutting edge',
        classification: 'Schematic from Submitted Report',
        caption:
          'Reproduced from the submitted B.Tech report (original caption: “Crater wear is more predominant in tungsten carbide tools”). Illustrates the geometric location of rake-face crater wear, flank wear, notch wear, and chip flow direction (CFD) referenced throughout the study.',
      },
      {
        id: 'fig-1-2',
        figureNumber: 'Figure 1.2',
        reportPage: 'Report p. 4 (PDF p. 13)',
        title: 'Finite Element Method — Conceptual Breakdown',
        src: '/images/projects/fem-cbn/fig-1-2-fem-concept.png',
        alt: 'Conceptual diagram breaking down Finite Element Method into Finite, Element, and Method',
        classification: 'Conceptual / Report Illustration',
        caption:
          'Conceptual schematic reproduced from the submitted B.Tech report outlining discretisation from an infinite-DOF continuum into finite nodes and elements.',
      },
      {
        id: 'fig-1-4',
        figureNumber: 'Figure 1.4',
        reportPage: 'Report p. 6 (PDF p. 15)',
        title: 'C-80° CBN Insert Geometry Parameters',
        src: '/images/projects/fem-cbn/fig-1-4-cbn-geometry.png',
        alt: 'Technical drawing showing geometric dimensions D1, D2, S1, T, Re, alpha1, and alpha2 of a C-80 degree CBN cutting insert',
        classification: 'Schematic from Submitted Report',
        caption:
          'Geometric schematic reproduced from the submitted B.Tech report (listed under “Physical Properties of C.B.N.”) illustrating nominal insert dimensions, nose radius (Re), chamfer width (T), and clearance angles.',
      },
      {
        id: 'fig-1-7',
        figureNumber: 'Figure 1.7',
        reportPage: 'Report p. 9 (PDF p. 18)',
        title: 'Hard Turning Configuration',
        src: '/images/projects/fem-cbn/fig-1-7-hard-turning.png',
        alt: 'Line drawing of a cylindrical hard turning setup showing workpiece, cutting speed direction, cutting tool, chip, and cooling nozzle',
        classification: 'Schematic from Submitted Report',
        caption:
          'Schematic reproduced from the submitted B.Tech report depicting cylindrical hard turning with single-point tool engagement, chip removal, and directed cooling nozzle standoff.',
      },
      {
        id: 'fig-1-9',
        figureNumber: 'Figure 1.9',
        reportPage: 'Report p. 19 (PDF p. 28)',
        title: 'Interrupted Cutting Illustration',
        src: '/images/projects/fem-cbn/fig-1-9-interrupted-cutting.png',
        alt: 'Illustration of interrupted cutting using a broaching tool showing cyclic engagement between previous cut and current cut',
        classification: 'Conceptual / Report Illustration',
        caption:
          'Illustrative diagram reproduced from the submitted B.Tech report demonstrating cyclic engagement, shock loading, and thermal cycling characteristic of interrupted cutting operations.',
      },
      {
        id: 'fig-3-1',
        figureNumber: 'Figure 3.1',
        reportPage: 'Report p. 30 (PDF p. 39)',
        title: 'Rake & Flank Faces with Invariable and Variable Chamfered Edges',
        src: '/images/projects/fem-cbn/fig-3-1-chamfered-edge.png',
        alt: 'Four-panel report figure showing rake face crater wear and flank face VBmax wear on invariable and variable chamfered tool edges with 200 micrometer scale bars',
        classification: 'Illustrative Figure Reproduced from Submitted Report',
        caption:
          'Reproduced from Chapter 3 (§3.2.2) of the submitted B.Tech report as an illustrative reference showing crater wear and flank wear land width (VBmax) across invariable and variable chamfered tool edges. Not presented as original SEM output generated in this archive.',
      },
      {
        id: 'fig-3-2',
        figureNumber: 'Figure 3.2',
        reportPage: 'Report p. 31 (PDF p. 40)',
        title: 'Plastic Strain & Temperature — CEL vs. Lagrangian Comparison',
        src: '/images/projects/fem-cbn/fig-3-2-fem-formulation.png',
        alt: 'Four-panel FEM illustration comparing Coupled Eulerian-Lagrangian (CEL) and Lagrangian plastic strain and temperature distributions during chip formation',
        classification: 'Illustrative Figure Reproduced from Submitted Report',
        caption:
          'Illustrative figure reproduced from Chapter 3 (§3.3.3) of the submitted B.Tech report contrasting plastic strain and temperature contours under CEL versus Lagrangian formulations. Not presented as independently re-run ANSYS/ABAQUS simulation output.',
      },
      {
        id: 'fig-3-3',
        figureNumber: 'Figure 3.3',
        reportPage: 'Report p. 33 (PDF p. 42)',
        title: 'Geometrical Wear Indicators & Tool Face Mapping',
        src: '/images/projects/fem-cbn/fig-3-3-thermo-mechanical.png',
        alt: 'Multi-panel reference figure defining ISO tool wear indicators KT, KB, KM, VB, and notch wear alongside rake and flank face wear mapping',
        classification: 'Illustrative Figure Reproduced from Submitted Report',
        caption:
          'Reproduced from Chapter 3 (§3.5.2, “Coupled Thermo-Mechanical Analysis”) of the submitted B.Tech report illustrating standard flank and crater wear indicators (VB, VBmax, KT, KB, KM) and rake/flank face wear zones.',
      },
      {
        id: 'fig-3-4',
        figureNumber: 'Figure 3.4',
        reportPage: 'Report p. 33 (PDF p. 42)',
        title: 'Archard Sliding Contact Schematic',
        src: '/images/projects/fem-cbn/fig-3-4-archard-wear.png',
        alt: 'Two-panel contact mechanics diagram showing sliding direction, normal load P, indentation depth delta, radii RI and RII, and domain length',
        classification: 'Schematic from Submitted Report',
        caption:
          'Contact-mechanics schematic reproduced from Chapter 3 (§3.5.3) of the submitted B.Tech report illustrating sliding contact geometry, normal loading (P), penetration depth (δ), and domain length underpinning Archard’s wear law.',
      },
      {
        id: 'fig-3-5',
        figureNumber: 'Figure 3.5',
        reportPage: 'Report p. 34 (PDF p. 43)',
        title: 'Residual Stress-XX vs. Depth Below Machined Surface',
        src: '/images/projects/fem-cbn/fig-3-5-stress-strain.png',
        alt: 'Four-panel report plot showing subsurface residual Stress-XX in MPa versus depth from the machined surface for flank wear states VB=0.3 mm and VB=0.6 mm',
        classification: 'Illustrative Figure Reproduced from Submitted Report',
        caption:
          'Illustrative figure reproduced from Chapter 3 (§3.6.1, “Stress and Strain Distribution Analysis”) of the submitted B.Tech report depicting subsurface Stress-XX profiles against depth for VB = 0.3 mm and VB = 0.6 mm.',
      },
    ],
    references: [
      {
        number: 1,
        citation:
          'Abukhshim, N. A., Mativenga, P. T., & Sheikh, M. A. (2006). Heat generation and temperature prediction in metal cutting: A review and implications for high-speed machining. International Journal of Machine Tools and Manufacture, 46(7-8), 782-800.',
        doi: 'https://doi.org/10.1016/j.ijmachtools.2005.07.024',
      },
      {
        number: 2,
        citation:
          'Arrazola, P. J., Özel, T., Umbrello, D., Davies, M., & Jawahir, I. S. (2013). Recent advances in modelling of metal machining processes. CIRP Annals, 62(2), 695-718.',
        doi: 'https://doi.org/10.1016/j.cirp.2013.05.006',
      },
      {
        number: 3,
        citation: 'Davim, J. P. (Ed.). (2011). Machining of hard materials. Springer.',
        doi: 'https://doi.org/10.1007/978-1-84996-450-0',
      },
      {
        number: 4,
        citation:
          'Grzesik, W. (2008). Advanced machining processes of metallic materials: Theory, modelling, and applications. Elsevier.',
      },
      {
        number: 5,
        citation:
          'Johnson, G. R., & Cook, W. H. (1983). A constitutive model and data for metals subjected to large strains, high strain rates and high temperatures. Proceedings of the 7th International Symposium on Ballistics, 541-547.',
      },
      {
        number: 6,
        citation:
          'Özel, T., & Zeren, E. (2007). Finite element modeling of stresses induced by high-speed machining with round edge cutting tools. International Journal of Machine Tools and Manufacture, 47(5), 868-878.',
        doi: 'https://doi.org/10.1016/j.ijmachtools.2006.08.005',
      },
      {
        number: 7,
        citation: 'Shaw, M. C. (2005). Metal cutting principles (2nd ed.). Oxford University Press.',
      },
      {
        number: 8,
        citation: 'Trent, E. M., & Wright, P. K. (2000). Metal cutting (4th ed.). Butterworth-Heinemann.',
      },
      {
        number: 9,
        citation:
          'Umbrello, D. (2008). Finite element simulation of conventional and high-speed machining of Ti6Al4V alloy. Journal of Materials Processing Technology, 196(1-3), 79-87.',
        doi: 'https://doi.org/10.1016/j.jmatprotec.2007.05.007',
      },
      {
        number: 10,
        citation:
          'Zhang, Y., Mabrouki, T., Nelias, D., & Gong, Y. (2018). Chip formation in orthogonal cutting considering interface limiting shear stress and damage evolution based on fracture energy approach. Finite Elements in Analysis and Design, 141, 1-13.',
        doi: 'https://doi.org/10.1016/j.finel.2018.01.001',
      },
      {
        number: 11,
        citation:
          'Attanasio, A., Ceretti, E., & Giardini, C. (2008). 3D finite element modeling of tool wear in turning. Proceedings of the 11th CIRP International Workshop on Modeling of Machining Operations, 1-10.',
      },
      {
        number: 12,
        citation:
          'Marusich, T. D., & Ortiz, M. (1995). Modelling and simulation of high-speed machining. International Journal for Numerical Methods in Engineering, 38(21), 3675-3694.',
      },
      {
        number: 13,
        citation:
          'Kalpakjian, S., & Schmid, S. R. (2014). Manufacturing engineering and technology (7th ed.). Pearson.',
      },
      {
        number: 14,
        citation: 'Childs, T. H. C. (2020). Metal machining: Theory and applications. Butterworth-Heinemann.',
      },
      {
        number: 15,
        citation:
          'Chen, L. (2015). Finite element modeling and optimization of tool wear in hard turning with CBN tools (Doctoral dissertation). University of Michigan.',
      },
      {
        number: 16,
        citation:
          'Kishawy, H. A. (1998). Machining of hardened steels: Modeling and optimization (PhD thesis). McMaster University.',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): EngineeringProject | undefined {
  return ENGINEERING_PROJECTS.find((project) => project.slug === slug);
}
