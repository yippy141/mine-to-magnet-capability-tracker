export type Claim = {
  id: string;
  text: string;
  claimType:
    | "fact"
    | "estimate"
    | "interpretation"
    | "forecast"
    | "risk"
    | "lead";
  geography?: string[];
  minerals?: string[];
  stageIds?: string[];
  relatedInitiativeIds?: string[];
  relatedRoleIds?: string[];
  relatedCapabilityIds?: string[];
  confidence: "high" | "medium" | "low";
  evidenceStatus:
    | "primary-confirmed"
    | "secondary-supported"
    | "partially-supported"
    | "unverified-lead"
    | "contested";
  sourceIds: string[];
  asOfDate: string;
  notes?: string;
};

export const claims: Claim[] = [
  {
    id: "claim-china-refining-share",
    text: "China accounts for the large majority — on the order of 85 to 90 percent — of global rare-earth separation and refining capacity, with concentration even higher in heavy rare earths.",
    claimType: "fact",
    geography: ["china", "global"],
    minerals: ["rare-earths"],
    stageIds: ["stage-cracking-leaching", "stage-separation-oxides"],
    relatedInitiativeIds: ["init-china-ree-export-controls-2025"],
    relatedRoleIds: ["role-separations-engineer"],
    relatedCapabilityIds: [
      "cap-solvent-extraction-scaleup",
      "cap-hydrometallurgical-process-control",
    ],
    confidence: "high",
    evidenceStatus: "primary-confirmed",
    sourceIds: ["src-usgs-mcs-rare-earths"],
    asOfDate: "2026-05-11",
    notes:
      "Exact share fluctuates year to year. Cite the most recent USGS MCS edition when quoting publicly.",
  },
  {
    id: "claim-china-sintered-magnet-share",
    text: "China manufactures roughly nine out of every ten sintered NdFeB permanent magnets globally, with capacity concentrated in a small number of provinces.",
    claimType: "estimate",
    geography: ["china", "global"],
    minerals: ["ndfeb"],
    stageIds: ["stage-powder-production", "stage-sintered-magnets"],
    relatedInitiativeIds: ["init-china-ree-export-controls-2025"],
    relatedCapabilityIds: ["cap-powder-metallurgy", "cap-magnet-qa"],
    confidence: "medium",
    evidenceStatus: "secondary-supported",
    sourceIds: ["src-csis-critical-minerals"],
    asOfDate: "2026-05-11",
    notes:
      "Widely cited in industry analyst coverage. Replace with primary tonnage citation when available.",
  },
  {
    id: "claim-us-mining-eng-decline",
    text: "U.S. undergraduate enrollment and degree completions in mining engineering and related extractive-metallurgy fields have declined substantially over recent decades, narrowing the long-run domestic talent pipeline for rare-earth and magnet supply chains.",
    claimType: "estimate",
    geography: ["us"],
    minerals: ["rare-earths"],
    relatedRoleIds: ["role-mining-engineer-ree", "role-metallurgist-magnet"],
    relatedCapabilityIds: ["cap-skilled-operator-pipeline"],
    confidence: "medium",
    evidenceStatus: "secondary-supported",
    sourceIds: ["src-doe-critical-materials"],
    asOfDate: "2026-05-11",
    notes:
      "Direction of the trend is widely reported; specific magnitudes vary by source. Use a primary education-statistics citation before quoting a number.",
  },
  {
    id: "claim-downstream-bottleneck",
    text: "The binding constraint on Western mine-to-magnet capacity is downstream of mining — separations, metallization, alloying, powder, and sintered-magnet manufacturing — not ore availability.",
    claimType: "interpretation",
    geography: ["us", "allies"],
    minerals: ["rare-earths", "ndfeb"],
    stageIds: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-powder-production",
      "stage-sintered-magnets",
    ],
    relatedCapabilityIds: [
      "cap-solvent-extraction-scaleup",
      "cap-metal-alloy-conversion",
      "cap-powder-metallurgy",
      "cap-magnet-qa",
    ],
    confidence: "medium",
    evidenceStatus: "secondary-supported",
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
    asOfDate: "2026-05-11",
  },
  {
    id: "claim-china-export-controls-2025-apr",
    text: "On 4 April 2025, China imposed expanded export-license requirements covering several medium and heavy rare-earth elements, citing dual-use considerations.",
    claimType: "fact",
    geography: ["china", "global"],
    minerals: ["rare-earths"],
    stageIds: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    relatedInitiativeIds: ["init-china-ree-export-controls-2025"],
    confidence: "high",
    evidenceStatus: "primary-confirmed",
    sourceIds: ["src-mofcom-china-export-2025-04"],
    asOfDate: "2026-05-11",
    notes:
      "Confirm against the official Chinese-language MOFCOM bulletin and English-language wire coverage when quoting specific element coverage.",
  },
  {
    id: "claim-workforce-policy-gap",
    text: "U.S. and allied policy architecture for rare earths — financing, diplomacy, stockpiles, demand guarantees — is moving faster than the workforce and tacit-process architecture needed to convert it into operating capacity.",
    claimType: "risk",
    geography: ["us", "allies"],
    minerals: ["rare-earths", "ndfeb"],
    stageIds: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-powder-production",
      "stage-sintered-magnets",
    ],
    relatedInitiativeIds: [
      "init-doe-critical-materials-career-map",
      "init-forge",
    ],
    relatedRoleIds: [
      "role-separations-engineer",
      "role-sintering-operator",
      "role-plant-commissioning-lead",
    ],
    relatedCapabilityIds: [
      "cap-skilled-operator-pipeline",
      "cap-process-tacit-knowhow",
      "cap-plant-commissioning",
    ],
    confidence: "medium",
    evidenceStatus: "partially-supported",
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
    asOfDate: "2026-05-11",
  },
  {
    id: "claim-pax-silica-lead",
    text: "'Pax Silica' appears in analyst commentary as shorthand for a U.S.-led critical-minerals and advanced-materials alliance framework, but is not a formally chartered program.",
    claimType: "lead",
    geography: ["us", "allies"],
    minerals: ["rare-earths"],
    relatedInitiativeIds: ["init-pax-silica"],
    confidence: "low",
    evidenceStatus: "unverified-lead",
    sourceIds: ["src-signal-pax-silica-framing"],
    asOfDate: "2026-05-11",
    notes:
      "Track as a framing concept rather than as an initiative until a primary citation is identified.",
  },
];
