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
    announcedInstrument: "mou",
    claimedOutcome:
      "Coordinated trusted-partner supply-chain posture across critical minerals, energy inputs, advanced manufacturing, semiconductors, AI infrastructure, and logistics.",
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
    workforceMechanism: "implicit",
    operatingEvidence: "announced",
    riskLevel: "high",
    riskNote:
      "Official coordination can improve alignment, but it is not itself mine-to-magnet capacity. Watch for named projects, capital commitments, offtake terms, and workforce mechanisms tied to specific stages.",
    confidence: "medium",
    claimIds: ["claim-pax-silica-official"],
    sourceIds: ["src-state-pax-silica-initiative"],
  },
  {
    id: "asmt-pax-silica-fund",
    initiativeId: "init-pax-silica-fund",
    announcedInstrument: "investment-fund",
    claimedOutcome:
      "Foreign-assistance funding intended to support critical minerals extraction, processing, infrastructure, and manufacturing assets for secure semiconductor supply chains.",
    stageIds: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    requiredCapabilityIds: [
      "cap-solvent-extraction-scaleup",
      "cap-metal-alloy-conversion",
      "cap-powder-metallurgy",
      "cap-process-tacit-knowhow",
    ],
    workforceMechanism: "implicit",
    operatingEvidence: "announced",
    riskLevel: "high",
    riskNote:
      "The State Department announcement describes intended funding while working with Congress. Until appropriations, obligations, recipients, and project milestones are public, this is funding intent rather than deployed capacity.",
    confidence: "medium",
    claimIds: ["claim-pax-silica-fund-intent"],
    sourceIds: ["src-state-pax-silica-fund"],
  },
  {
    id: "asmt-project-vault",
    initiativeId: "init-project-vault",
    announcedInstrument: "stockpile",
    claimedOutcome:
      "A financing-backed strategic critical-minerals reserve intended to give U.S. manufacturers more stable access to essential raw materials during disruption.",
    stageIds: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    requiredCapabilityIds: ["cap-magnet-qa", "cap-ehs-permitting"],
    workforceMechanism: "none-found",
    operatingEvidence: "announced",
    riskLevel: "high",
    riskNote:
      "A reserve can buffer supply shocks, but it does not create separations, alloy, or magnet capacity by itself. Public details on inventory, locations, drawdown rules, and downstream conversion remain limited.",
    confidence: "medium",
    claimIds: ["claim-project-vault-official"],
    sourceIds: ["src-exim-project-vault"],
  },
  {
    id: "asmt-forge",
    initiativeId: "init-forge",
    announcedInstrument: "other",
    claimedOutcome:
      "A successor forum to the Minerals Security Partnership intended to coordinate allied action on critical-mineral market and supply-chain challenges.",
    stageIds: [
      "stage-mining",
      "stage-separation-oxides",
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
      "Official launch is documented, but public materials still do not disclose a charter, budget, public project list, work plan, or binding pricing mechanism. Treat capacity impact as unproven until those details appear.",
    confidence: "medium",
    claimIds: ["claim-forge-launched", "claim-workforce-policy-gap"],
    sourceIds: ["src-state-critical-minerals-ministerial-2026"],
  },
  {
    id: "asmt-critical-minerals-ministerial",
    initiativeId: "init-critical-minerals-ministerial",
    announcedInstrument: "mou",
    claimedOutcome:
      "A broad diplomatic push to align participating governments around critical-mineral and rare-earth supply-chain resilience.",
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
      "Diplomatic coordination is real and useful but does not by itself convert into operating plants. The risk is over-attributing future capacity gains to convening activity before project execution is visible.",
    confidence: "high",
    claimIds: ["claim-forge-launched", "claim-downstream-bottleneck"],
    sourceIds: ["src-state-critical-minerals-ministerial-2026", "src-state-msp"],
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
    workforceMechanism: "operational",
    operatingEvidence: "announced",
    riskLevel: "medium",
    riskNote:
      "The career map is a live workforce-legibility tool, not a training system. Watch for paired funding, curricula, apprenticeships, employer commitments, and placement throughput.",
    confidence: "high",
    claimIds: [
      "claim-doe-career-map-launched",
      "claim-us-mining-eng-decline",
      "claim-workforce-policy-gap",
    ],
    sourceIds: [
      "src-doe-critical-materials-career-map",
      "src-critical-materials-career-map-live",
    ],
  },
  {
    id: "asmt-netl-cmm-workforce-development",
    initiativeId: "init-netl-cmm-workforce-development",
    announcedInstrument: "workforce-program",
    claimedOutcome:
      "A DOE/NETL workforce-development portfolio supporting critical-minerals and materials skills through academic research, student and fellow participation, and CORE-CM coalition activity.",
    stageIds: ["stage-mining", "stage-beneficiation", "stage-separation-oxides"],
    requiredCapabilityIds: [
      "cap-skilled-operator-pipeline",
      "cap-hydrometallurgical-process-control",
      "cap-ehs-permitting",
    ],
    workforceMechanism: "funded",
    operatingEvidence: "announced",
    riskLevel: "medium",
    riskNote:
      "NETL's portfolio supports workforce formation, especially upstream and midstream, but public materials do not show rare-earth-specific operator throughput or commissioning experience for commercial mine-to-magnet plants.",
    confidence: "high",
    claimIds: [
      "claim-netl-cmm-workforce-portfolio",
      "claim-workforce-policy-gap",
    ],
    sourceIds: ["src-netl-cmm-workforce-development"],
  },
];
