export type Capability = {
  id: string;
  name: string;
  stageIds: string[];
  requiredRoleIds: string[];
  whyItMatters: string;
  failureMode: string;
  transferability: "low" | "medium" | "high";
  confidence: "high" | "medium" | "low";
  claimIds: string[];
  sourceIds: string[];
};

export const capabilities: Capability[] = [
  {
    id: "cap-solvent-extraction-scaleup",
    name: "Solvent-extraction scale-up",
    stageIds: ["stage-separation-oxides"],
    requiredRoleIds: [
      "role-separations-engineer",
      "role-hydromet-process-engineer",
    ],
    whyItMatters:
      "Industrial REE separation runs on long counter-current solvent-extraction trains tuned to a specific feedstock. Translating bench or pilot chemistry into stable, on-spec commercial trains is the central scale-up problem in non-Chinese separation.",
    failureMode:
      "Trains commission but cannot consistently hit oxide purity, recovery, or throughput targets, forcing extended ramp times or product downgrading.",
    transferability: "low",
    confidence: "high",
    claimIds: ["claim-china-refining-share", "claim-downstream-bottleneck"],
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
  },
  {
    id: "cap-hydrometallurgical-process-control",
    name: "Hydrometallurgical process control",
    stageIds: [
      "stage-cracking-leaching",
      "stage-separation-oxides",
      "stage-recycling",
    ],
    requiredRoleIds: ["role-hydromet-process-engineer"],
    whyItMatters:
      "Cracking, leaching, and recycle circuits are sensitive to feedstock variability, reagent quality, and impurity tracking. Stable process control determines whether a plant runs at nameplate or at a fraction of it.",
    failureMode:
      "Drift in reagent dosing, pH, or impurity removal compounds across stages, producing off-spec intermediates and unplanned downtime.",
    transferability: "medium",
    confidence: "high",
    claimIds: ["claim-downstream-bottleneck"],
    sourceIds: ["src-doe-critical-materials"],
  },
  {
    id: "cap-metal-alloy-conversion",
    name: "Metal and alloy conversion",
    stageIds: ["stage-metals-alloys"],
    requiredRoleIds: ["role-metallurgist-magnet"],
    whyItMatters:
      "Converting oxides to magnet-grade metals and strip-cast NdFeB alloy requires high-temperature electrolysis or calciothermic reduction and precise alloying. This step gates whether refined oxides translate into usable magnet feedstock.",
    failureMode:
      "Inconsistent metal purity or alloy microstructure that downstream powder and sintering processes cannot rescue.",
    transferability: "low",
    confidence: "medium",
    claimIds: ["claim-downstream-bottleneck"],
    sourceIds: ["src-doe-critical-materials"],
  },
  {
    id: "cap-powder-metallurgy",
    name: "Powder metallurgy for NdFeB",
    stageIds: ["stage-powder-production", "stage-sintered-magnets"],
    requiredRoleIds: ["role-metallurgist-magnet", "role-sintering-operator"],
    whyItMatters:
      "Hydrogen decrepitation, jet milling, aligned pressing, and vacuum sintering determine the magnetic properties of finished NdFeB magnets. Most of the global know-how sits inside a small number of Chinese and Japanese plants.",
    failureMode:
      "Magnets are produced but with substandard remanence, coercivity, or temperature stability for demanding end uses.",
    transferability: "low",
    confidence: "high",
    claimIds: [
      "claim-china-sintered-magnet-share",
      "claim-downstream-bottleneck",
    ],
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
  },
  {
    id: "cap-magnet-qa",
    name: "Magnet QA and customer qualification",
    stageIds: ["stage-sintered-magnets", "stage-component-integration"],
    requiredRoleIds: ["role-magnet-qa-engineer"],
    whyItMatters:
      "Automotive, defense, and industrial customers qualify magnet suppliers through long sampling, testing, and audit cycles. Without proven QA systems and qualification track record, capacity does not translate into shipments.",
    failureMode:
      "Plant can produce magnets but cannot pass customer qualification, blocking entry into design-locked supply chains.",
    transferability: "medium",
    confidence: "medium",
    claimIds: ["claim-china-sintered-magnet-share"],
    sourceIds: ["src-csis-critical-minerals"],
  },
  {
    id: "cap-norm-waste-management",
    name: "NORM and hazardous-waste management",
    stageIds: ["stage-mining", "stage-beneficiation", "stage-cracking-leaching"],
    requiredRoleIds: ["role-ehs-permitting-lead"],
    whyItMatters:
      "Many REE ores carry naturally occurring radioactive material (thorium, uranium) and generate hazardous tailings. Robust handling, disposal, and permitting is a precondition for operation, not an optional add-on.",
    failureMode:
      "Permitting delays, community opposition, or enforcement actions stall or shut down upstream operations.",
    transferability: "medium",
    confidence: "high",
    claimIds: [],
    sourceIds: ["src-usgs-mcs-rare-earths", "src-doe-critical-materials"],
  },
  {
    id: "cap-plant-commissioning",
    name: "Plant commissioning",
    stageIds: [
      "stage-cracking-leaching",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-powder-production",
      "stage-sintered-magnets",
    ],
    requiredRoleIds: ["role-plant-commissioning-lead"],
    whyItMatters:
      "Moving a built plant to stable, on-spec production requires experienced commissioning leads who have done it before on similar chemistry and at similar scale. The pool of such people outside China is small.",
    failureMode:
      "Capital is deployed and equipment is installed, but the plant lingers in extended ramp-up at fractional output and off-spec product.",
    transferability: "low",
    confidence: "medium",
    claimIds: ["claim-workforce-policy-gap"],
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
  },
  {
    id: "cap-skilled-operator-pipeline",
    name: "Skilled operator pipeline",
    stageIds: [
      "stage-beneficiation",
      "stage-cracking-leaching",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-powder-production",
      "stage-sintered-magnets",
    ],
    requiredRoleIds: [
      "role-skilled-trades-instrumentation",
      "role-sintering-operator",
    ],
    whyItMatters:
      "Plants need a steady inflow of trained operators, technicians, and maintenance trades. Pipeline thinness in metallurgy and process trades is a structural constraint on multi-plant buildouts.",
    failureMode:
      "Plants compete for the same small operator pool, driving wage inflation and turnover and degrading consistency.",
    transferability: "medium",
    confidence: "medium",
    claimIds: ["claim-us-mining-eng-decline", "claim-workforce-policy-gap"],
    sourceIds: ["src-doe-critical-materials"],
  },
  {
    id: "cap-ehs-permitting",
    name: "EHS and permitting capacity",
    stageIds: [
      "stage-mining",
      "stage-beneficiation",
      "stage-cracking-leaching",
      "stage-recycling",
    ],
    requiredRoleIds: ["role-ehs-permitting-lead"],
    whyItMatters:
      "Permitting timelines and EHS compliance are often the binding schedule risk for U.S. and allied projects, especially where NORM, water, or air permits are involved.",
    failureMode:
      "Project FID is reached but permitting drags add multi-year delay, eroding the strategic value of the capacity.",
    transferability: "medium",
    confidence: "high",
    claimIds: [],
    sourceIds: ["src-usgs-mcs-rare-earths", "src-csis-critical-minerals"],
  },
  {
    id: "cap-process-tacit-knowhow",
    name: "Tacit process know-how transfer",
    stageIds: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-powder-production",
      "stage-sintered-magnets",
    ],
    requiredRoleIds: [
      "role-separations-engineer",
      "role-metallurgist-magnet",
      "role-sintering-operator",
    ],
    whyItMatters:
      "A large share of operating know-how in REE separations and NdFeB manufacturing is tacit — captured in operators, supervisors, and engineers rather than in process documents. Transferring it to new sites is the harder problem behind 'we have the technology'.",
    failureMode:
      "Process documents transfer cleanly but plants underperform because the embodied judgment needed to run them did not.",
    transferability: "low",
    confidence: "medium",
    claimIds: ["claim-workforce-policy-gap", "claim-downstream-bottleneck"],
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
  },
];
