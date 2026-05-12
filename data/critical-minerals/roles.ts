export type EvidenceStrength = "strong" | "partial" | "weak";

export type TalentRole = {
  id: string;
  title: string;
  roleFamily:
    | "separations"
    | "hydrometallurgy"
    | "metallurgy"
    | "magnet-manufacturing"
    | "operations"
    | "skilled-trades"
    | "ehs-permitting"
    | "quality"
    | "mining"
    | "commercial-policy";
  stageIds: string[];
  severity: "low" | "medium" | "high" | "very-high";
  evidenceBasis: {
    laborMarketData: EvidenceStrength;
    projectEvidence: EvidenceStrength;
    expertConsensus: EvidenceStrength;
    chinaConcentrationEvidence: EvidenceStrength;
  };
  rationale: string;
  uncertainty: string;
  sourceIds: string[];
  claimIds: string[];
};

export const roles: TalentRole[] = [
  {
    id: "role-separations-engineer",
    title: "Solvent-extraction separations engineer",
    roleFamily: "separations",
    stageIds: ["stage-separation-oxides"],
    severity: "very-high",
    evidenceBasis: {
      laborMarketData: "weak",
      projectEvidence: "partial",
      expertConsensus: "strong",
      chinaConcentrationEvidence: "strong",
    },
    rationale:
      "Commercial REE solvent-extraction is concentrated in China; the population of engineers who have personally tuned a working train at scale outside China is small.",
    uncertainty:
      "Hard to quantify because there is no clean labor-market classification for this role; estimates rely on expert interview and project case studies.",
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
    claimIds: ["claim-china-refining-share", "claim-downstream-bottleneck"],
  },
  {
    id: "role-hydromet-process-engineer",
    title: "Hydrometallurgical process engineer",
    roleFamily: "hydrometallurgy",
    stageIds: [
      "stage-cracking-leaching",
      "stage-separation-oxides",
      "stage-recycling",
    ],
    severity: "high",
    evidenceBasis: {
      laborMarketData: "partial",
      projectEvidence: "partial",
      expertConsensus: "strong",
      chinaConcentrationEvidence: "partial",
    },
    rationale:
      "Hydromet process engineers exist in adjacent industries (uranium, copper, nickel) but REE-specific experience — particularly with NORM handling and impurity tracking — is thinner.",
    uncertainty:
      "Adjacent-industry transferability is real but degree of crossover varies by project chemistry.",
    sourceIds: ["src-doe-critical-materials"],
    claimIds: ["claim-downstream-bottleneck"],
  },
  {
    id: "role-metallurgist-magnet",
    title: "Magnet-grade metallurgist",
    roleFamily: "metallurgy",
    stageIds: ["stage-metals-alloys", "stage-powder-production"],
    severity: "very-high",
    evidenceBasis: {
      laborMarketData: "weak",
      projectEvidence: "partial",
      expertConsensus: "strong",
      chinaConcentrationEvidence: "strong",
    },
    rationale:
      "Translating REE oxides into magnet-grade metals and strip-cast alloys requires hands-on experience that has been concentrated in China and Japan for decades.",
    uncertainty:
      "Some legacy U.S. and European expertise persists in research institutes; conversion to industrial scale is the open question.",
    sourceIds: ["src-doe-critical-materials"],
    claimIds: ["claim-us-mining-eng-decline", "claim-downstream-bottleneck"],
  },
  {
    id: "role-sintering-operator",
    title: "NdFeB sintering operator",
    roleFamily: "magnet-manufacturing",
    stageIds: ["stage-sintered-magnets"],
    severity: "high",
    evidenceBasis: {
      laborMarketData: "weak",
      projectEvidence: "partial",
      expertConsensus: "strong",
      chinaConcentrationEvidence: "strong",
    },
    rationale:
      "Sintering and heat-treatment operators carry tacit judgment about furnace behavior, alignment, and rejects that determines real magnet performance.",
    uncertainty:
      "Possible to train new operators given a working plant and experienced supervisors; the bottleneck is the supervisors.",
    sourceIds: ["src-csis-critical-minerals"],
    claimIds: [
      "claim-china-sintered-magnet-share",
      "claim-workforce-policy-gap",
    ],
  },
  {
    id: "role-magnet-qa-engineer",
    title: "Magnet QA and customer qualification engineer",
    roleFamily: "quality",
    stageIds: ["stage-sintered-magnets", "stage-component-integration"],
    severity: "high",
    evidenceBasis: {
      laborMarketData: "partial",
      projectEvidence: "partial",
      expertConsensus: "strong",
      chinaConcentrationEvidence: "partial",
    },
    rationale:
      "Customer qualification cycles for automotive and defense magnets are long and document-heavy; engineers who have shepherded a non-Chinese magnet through them are rare.",
    uncertainty:
      "QA discipline transfers from adjacent advanced-manufacturing sectors, but qualification track record does not.",
    sourceIds: ["src-csis-critical-minerals"],
    claimIds: ["claim-china-sintered-magnet-share"],
  },
  {
    id: "role-ehs-permitting-lead",
    title: "EHS and permitting lead",
    roleFamily: "ehs-permitting",
    stageIds: [
      "stage-mining",
      "stage-beneficiation",
      "stage-cracking-leaching",
      "stage-recycling",
    ],
    severity: "high",
    evidenceBasis: {
      laborMarketData: "partial",
      projectEvidence: "strong",
      expertConsensus: "strong",
      chinaConcentrationEvidence: "weak",
    },
    rationale:
      "Permitting delays and EHS gaps are repeatedly cited as binding schedule risks for U.S. REE projects, particularly where NORM and water permits intersect.",
    uncertainty:
      "Capacity sits in environmental consultancies as much as inside operators; project-specific exposure varies.",
    sourceIds: ["src-usgs-mcs-rare-earths", "src-doe-critical-materials"],
    claimIds: [],
  },
  {
    id: "role-plant-commissioning-lead",
    title: "Plant commissioning lead (REE/magnet)",
    roleFamily: "operations",
    stageIds: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-powder-production",
      "stage-sintered-magnets",
    ],
    severity: "very-high",
    evidenceBasis: {
      laborMarketData: "weak",
      projectEvidence: "partial",
      expertConsensus: "strong",
      chinaConcentrationEvidence: "strong",
    },
    rationale:
      "Bringing a built plant to stable, on-spec production is a specialty skill; the global pool with REE or magnet-specific experience is small and concentrated overseas.",
    uncertainty:
      "Adjacent-industry commissioning leads can transfer some skills, but feedstock-specific judgment must be relearned at each site.",
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
    claimIds: ["claim-workforce-policy-gap"],
  },
  {
    id: "role-skilled-trades-instrumentation",
    title: "Skilled trades and instrumentation technicians",
    roleFamily: "skilled-trades",
    stageIds: [
      "stage-beneficiation",
      "stage-cracking-leaching",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-powder-production",
      "stage-sintered-magnets",
    ],
    severity: "medium",
    evidenceBasis: {
      laborMarketData: "partial",
      projectEvidence: "partial",
      expertConsensus: "partial",
      chinaConcentrationEvidence: "weak",
    },
    rationale:
      "Process trades, controls, and instrumentation technicians are constrained across U.S. manufacturing broadly; REE plants compete with the rest of the reshoring buildout.",
    uncertainty:
      "Severity is industry-wide rather than REE-specific; local labor markets vary materially.",
    sourceIds: ["src-doe-critical-materials"],
    claimIds: ["claim-us-mining-eng-decline", "claim-workforce-policy-gap"],
  },
  {
    id: "role-mining-engineer-ree",
    title: "Mining engineer with REE experience",
    roleFamily: "mining",
    stageIds: ["stage-mining", "stage-beneficiation"],
    severity: "high",
    evidenceBasis: {
      laborMarketData: "strong",
      projectEvidence: "partial",
      expertConsensus: "strong",
      chinaConcentrationEvidence: "partial",
    },
    rationale:
      "Long-run decline in U.S. mining-engineering enrollment and a small REE-specific project base have shrunk the pipeline of engineers with directly applicable experience.",
    uncertainty:
      "Mining engineers from adjacent commodities can transfer with retraining; magnitude of retraining time is uncertain.",
    sourceIds: ["src-doe-critical-materials"],
    claimIds: ["claim-us-mining-eng-decline"],
  },
];
