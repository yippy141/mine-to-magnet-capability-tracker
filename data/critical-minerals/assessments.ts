export type InitiativeCapabilityAssessment = {
  id: string;
  initiativeId: string;
  announcedInstrument:
    | "stockpile"
    | "loan"
    | "mou"
    | "price-floor"
    | "trade-zone"
    | "grant"
    | "workforce-program"
    | "investment-fund"
    | "export-control"
    | "other";
  claimedOutcome: string;
  stageIds: string[];
  requiredCapabilityIds: string[];
  workforceMechanism:
    | "none-found"
    | "implicit"
    | "explicit"
    | "funded"
    | "operational";
  operatingEvidence:
    | "none"
    | "announced"
    | "pilot"
    | "commercial-scale"
    | "independent-confirmation";
  riskLevel: "low" | "medium" | "high" | "very-high";
  riskNote: string;
  confidence: "high" | "medium" | "low";
  claimIds: string[];
  sourceIds: string[];
};

export const assessments: InitiativeCapabilityAssessment[] = [
  {
    id: "asmt-pax-silica",
    initiativeId: "init-pax-silica",
    announcedInstrument: "other",
    claimedOutcome:
      "A U.S.-led alliance posture across critical minerals and advanced materials, framed in commentary rather than chartered as a formal program.",
    stageIds: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    requiredCapabilityIds: [
      "cap-solvent-extraction-scaleup",
      "cap-powder-metallurgy",
      "cap-magnet-qa",
      "cap-process-tacit-knowhow",
    ],
    workforceMechanism: "none-found",
    operatingEvidence: "none",
    riskLevel: "high",
    riskNote:
      "Framing without an instrument behind it cannot produce capacity. Tracked here to test whether real programs eventually attach to the label.",
    confidence: "low",
    claimIds: ["claim-pax-silica-lead"],
    sourceIds: ["src-signal-pax-silica-framing"],
  },
  {
    id: "asmt-project-vault",
    initiativeId: "init-project-vault",
    announcedInstrument: "stockpile",
    claimedOutcome:
      "Stockpile-style holdings of rare-earth oxides, metals, or finished magnets to buffer U.S. supply against disruption.",
    stageIds: ["stage-separation-oxides", "stage-metals-alloys", "stage-sintered-magnets"],
    requiredCapabilityIds: [
      "cap-magnet-qa",
      "cap-ehs-permitting",
    ],
    workforceMechanism: "none-found",
    operatingEvidence: "announced",
    riskLevel: "high",
    riskNote:
      "Stockpiles buffer time but do not produce capacity. Without paired investment in separations, alloys, and magnets, the buffer expires before domestic capacity stands up.",
    confidence: "low",
    claimIds: [],
    sourceIds: ["src-dla-strategic-materials"],
  },
  {
    id: "asmt-forge",
    initiativeId: "init-forge",
    announcedInstrument: "other",
    claimedOutcome:
      "Expected to support manufacturing or workforce capacity for critical materials; scope and instrument pending primary documentation.",
    stageIds: [
      "stage-metals-alloys",
      "stage-powder-production",
      "stage-sintered-magnets",
    ],
    requiredCapabilityIds: [
      "cap-skilled-operator-pipeline",
      "cap-process-tacit-knowhow",
      "cap-plant-commissioning",
    ],
    workforceMechanism: "implicit",
    operatingEvidence: "announced",
    riskLevel: "high",
    riskNote:
      "Until program authority, funding, and delivery mechanism are documented, treat workforce impact as unverified. Re-rate when primary citation is in hand.",
    confidence: "low",
    claimIds: ["claim-workforce-policy-gap"],
    sourceIds: ["src-doe-critical-materials"],
  },
  {
    id: "asmt-critical-minerals-ministerial",
    initiativeId: "init-critical-minerals-ministerial",
    announcedInstrument: "mou",
    claimedOutcome:
      "Coordinated allied posture on critical-mineral supply chains, including rare earths, through recurring ministerial-level engagement.",
    stageIds: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-sintered-magnets",
    ],
    requiredCapabilityIds: [
      "cap-solvent-extraction-scaleup",
      "cap-magnet-qa",
      "cap-ehs-permitting",
    ],
    workforceMechanism: "implicit",
    operatingEvidence: "announced",
    riskLevel: "medium",
    riskNote:
      "Diplomatic coordination is real and useful but does not by itself convert into operating plants. Risk is over-attribution of capacity gains to coordination.",
    confidence: "medium",
    claimIds: ["claim-downstream-bottleneck"],
    sourceIds: ["src-state-msp"],
  },
  {
    id: "asmt-china-ree-export-controls-2025",
    initiativeId: "init-china-ree-export-controls-2025",
    announcedInstrument: "export-control",
    claimedOutcome:
      "Tighter Chinese licensing of medium and heavy rare-earth exports, narrowing allied access to several magnet-critical elements.",
    stageIds: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    requiredCapabilityIds: [
      "cap-solvent-extraction-scaleup",
      "cap-metal-alloy-conversion",
      "cap-powder-metallurgy",
      "cap-magnet-qa",
    ],
    workforceMechanism: "none-found",
    operatingEvidence: "independent-confirmation",
    riskLevel: "very-high",
    riskNote:
      "Tracked from the allied perspective: this is the shock that the rest of the matrix is responding to. It raises urgency for downstream capacity but does not, by itself, create it.",
    confidence: "high",
    claimIds: [
      "claim-china-export-controls-2025-apr",
      "claim-china-refining-share",
    ],
    sourceIds: ["src-mofcom-china-export-2025-04"],
  },
  {
    id: "asmt-doe-critical-materials-career-map",
    initiativeId: "init-doe-critical-materials-career-map",
    announcedInstrument: "workforce-program",
    claimedOutcome:
      "Make critical-materials career pathways legible to students, educators, and employers, supporting the long-run workforce pipeline.",
    stageIds: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-powder-production",
      "stage-sintered-magnets",
    ],
    requiredCapabilityIds: [
      "cap-skilled-operator-pipeline",
      "cap-process-tacit-knowhow",
    ],
    workforceMechanism: "explicit",
    operatingEvidence: "announced",
    riskLevel: "medium",
    riskNote:
      "Career mapping is useful upstream of workforce supply but does not by itself fund seats, instructors, or apprenticeships. Watch for paired funding instruments.",
    confidence: "low",
    claimIds: ["claim-us-mining-eng-decline", "claim-workforce-policy-gap"],
    sourceIds: ["src-doe-critical-materials"],
  },
];
