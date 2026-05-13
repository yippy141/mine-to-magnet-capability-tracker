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
    id: "claim-iea-2024-china-mined-magnet-ree-share",
    text: "China accounted for 60 percent of global mined production of magnet rare earths in 2024.",
    claimType: "fact",
    geography: ["china", "global"],
    minerals: ["rare-earths", "ndfeb"],
    stageIds: ["stage-mining"],
    relatedInitiativeIds: ["init-china-ree-export-controls-2025"],
    relatedCapabilityIds: ["cap-ehs-permitting"],
    confidence: "high",
    evidenceStatus: "primary-confirmed",
    sourceIds: ["src-iea-rare-earth-elements-2026"],
    asOfDate: "2026-05-13",
    notes:
      "Hero metric from IEA Rare Earth Elements 2026. Magnet rare earths refers to the magnet-relevant rare-earth subset used in the IEA metric.",
  },
  {
    id: "claim-iea-2024-china-refined-magnet-ree-share",
    text: "China accounted for 91 percent of global refined output of magnet rare earths in 2024.",
    claimType: "fact",
    geography: ["china", "global"],
    minerals: ["rare-earths", "ndfeb"],
    stageIds: ["stage-separation-oxides"],
    relatedInitiativeIds: ["init-china-ree-export-controls-2025"],
    relatedRoleIds: ["role-separations-engineer"],
    relatedCapabilityIds: [
      "cap-solvent-extraction-scaleup",
      "cap-hydrometallurgical-process-control",
    ],
    confidence: "high",
    evidenceStatus: "primary-confirmed",
    sourceIds: ["src-iea-rare-earth-elements-2026"],
    asOfDate: "2026-05-13",
    notes:
      "Hero metric from IEA Rare Earth Elements 2026. Use instead of rounded older refining-share estimates when quoting the 2024 figure.",
  },
  {
    id: "claim-iea-2024-china-sintered-magnet-share",
    text: "China accounted for 94 percent of global sintered permanent magnet production in 2024.",
    claimType: "fact",
    geography: ["china", "global"],
    minerals: ["ndfeb"],
    stageIds: ["stage-sintered-magnets"],
    relatedInitiativeIds: ["init-china-ree-export-controls-2025"],
    relatedRoleIds: ["role-sintering-operator", "role-magnet-qa-engineer"],
    relatedCapabilityIds: ["cap-powder-metallurgy", "cap-magnet-qa"],
    confidence: "high",
    evidenceStatus: "primary-confirmed",
    sourceIds: ["src-iea-rare-earth-elements-2026"],
    asOfDate: "2026-05-13",
    notes:
      "Hero metric from IEA Rare Earth Elements 2026. This updates the earlier rough 'nine out of ten' framing with a 2024 figure.",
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
    sourceIds: [
      "src-doe-critical-materials",
      "src-nasem-mineral-resources-workforce",
    ],
    asOfDate: "2026-05-11",
    notes:
      "Direction of the trend is widely reported; specific magnitudes vary by source. Use a primary education-statistics citation before quoting a number.",
  },
  {
    id: "claim-nasem-us-mining-engineering-undergrads-2023",
    text: "U.S. mining-engineering undergraduate enrollment was 590 in spring 2023, down from 1,449 in 2015.",
    claimType: "fact",
    geography: ["us"],
    minerals: ["rare-earths"],
    stageIds: ["stage-mining", "stage-beneficiation"],
    relatedRoleIds: ["role-mining-engineer-ree", "role-metallurgist-magnet"],
    relatedCapabilityIds: ["cap-skilled-operator-pipeline"],
    confidence: "high",
    evidenceStatus: "primary-confirmed",
    sourceIds: ["src-nasem-mineral-resources-workforce"],
    asOfDate: "2026-05-13",
    notes:
      "Hero metric from the National Academies mineral resources workforce workshop proceedings.",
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
      "init-netl-cmm-workforce-development",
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
    sourceIds: [
      "src-doe-critical-materials",
      "src-doe-critical-materials-career-map",
      "src-netl-cmm-workforce-development",
      "src-csis-critical-minerals",
    ],
    asOfDate: "2026-05-11",
  },
  {
    id: "claim-pax-silica-official",
    text: "Pax Silica is now documented by the U.S. Department of State as a U.S.-led initiative to coordinate secure technology supply chains, including critical minerals and energy inputs, across trusted partners.",
    claimType: "fact",
    geography: ["us", "allies"],
    minerals: ["rare-earths"],
    relatedInitiativeIds: ["init-pax-silica"],
    confidence: "high",
    evidenceStatus: "primary-confirmed",
    sourceIds: ["src-state-pax-silica-initiative"],
    asOfDate: "2026-05-13",
    notes:
      "Official existence and broad scope are confirmed; membership counts and project-level implementation should be verified against current official releases before quoting.",
  },
  {
    id: "claim-pax-silica-fund-intent",
    text: "The U.S. Department of State announced that it intends, working with Congress, to allocate $250 million in foreign-assistance funding for a Pax Silica Fund focused on critical minerals, processing, infrastructure, and manufacturing assets supporting secure semiconductor supply chains.",
    claimType: "fact",
    geography: ["us", "allies"],
    minerals: ["rare-earths"],
    stageIds: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    relatedInitiativeIds: ["init-pax-silica-fund"],
    confidence: "high",
    evidenceStatus: "primary-confirmed",
    sourceIds: ["src-state-pax-silica-fund"],
    asOfDate: "2026-05-13",
    notes:
      "This is an announced intent to allocate funding while working with Congress, not evidence that funds have been appropriated, obligated, or tied to specific projects.",
  },
  {
    id: "claim-project-vault-official",
    text: "EXIM describes Project Vault as a supply-chain security initiative establishing the U.S. Strategic Critical Minerals Reserve, with approved long-term financing of up to $10 billion.",
    claimType: "fact",
    geography: ["us"],
    minerals: ["rare-earths"],
    stageIds: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    relatedInitiativeIds: ["init-project-vault"],
    confidence: "high",
    evidenceStatus: "primary-confirmed",
    sourceIds: ["src-exim-project-vault"],
    asOfDate: "2026-05-13",
    notes:
      "EXIM confirms the financing-backed reserve initiative; public details on inventory, locations, drawdown rules, and downstream conversion capacity remain limited.",
  },
  {
    id: "claim-forge-launched",
    text: "The U.S. Department of State says the 2026 Critical Minerals Ministerial celebrated the launch of FORGE, the Forum on Resource Geostrategic Engagement, as a successor to the Minerals Security Partnership.",
    claimType: "fact",
    geography: ["us", "allies", "global"],
    minerals: ["rare-earths"],
    stageIds: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    relatedInitiativeIds: ["init-forge", "init-critical-minerals-ministerial"],
    confidence: "high",
    evidenceStatus: "primary-confirmed",
    sourceIds: ["src-state-critical-minerals-ministerial-2026"],
    asOfDate: "2026-05-13",
    notes:
      "Official launch is confirmed. Public official documentation still leaves charter, budget, public project list, work plan, and binding pricing mechanics unclear.",
  },
  {
    id: "claim-doe-career-map-launched",
    text: "DOE's Advanced Materials and Manufacturing Technologies Office launched a public Critical Materials Career Map to show roles, skills, and career pathways for the domestic critical-materials workforce.",
    claimType: "fact",
    geography: ["us"],
    minerals: ["rare-earths"],
    relatedInitiativeIds: ["init-doe-critical-materials-career-map"],
    relatedRoleIds: ["role-mining-engineer-ree", "role-metallurgist-magnet"],
    relatedCapabilityIds: ["cap-skilled-operator-pipeline"],
    confidence: "high",
    evidenceStatus: "primary-confirmed",
    sourceIds: [
      "src-doe-critical-materials-career-map",
      "src-critical-materials-career-map-live",
    ],
    asOfDate: "2026-05-13",
    notes:
      "The tool is live and public. It should not be read as evidence that training seats, apprenticeships, or placements have increased.",
  },
  {
    id: "claim-netl-cmm-workforce-portfolio",
    text: "NETL describes a critical-minerals and materials workforce-development portfolio that includes academic research support and CORE-CM regional coalition work.",
    claimType: "fact",
    geography: ["us"],
    minerals: ["rare-earths"],
    stageIds: ["stage-mining", "stage-beneficiation", "stage-separation-oxides"],
    relatedInitiativeIds: ["init-netl-cmm-workforce-development"],
    relatedCapabilityIds: ["cap-skilled-operator-pipeline"],
    confidence: "high",
    evidenceStatus: "primary-confirmed",
    sourceIds: ["src-netl-cmm-workforce-development"],
    asOfDate: "2026-05-13",
    notes:
      "Use as evidence of an official workforce-development portfolio, not as direct evidence of rare-earth plant staffing capacity.",
  },
];
