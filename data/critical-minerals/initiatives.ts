export type Initiative = {
  id: string;
  name: string;
  shortName?: string;
  category:
    | "stockpile"
    | "diplomatic"
    | "investment"
    | "price-floor"
    | "export-control"
    | "workforce"
    | "other";
  leadActors: string[];
  startDate?: string;
  geography: string[];
  summary: string;
  sourceIds: string[];
  claimIds: string[];
  confidence: "high" | "medium" | "low";
};

export const initiatives: Initiative[] = [
  {
    id: "init-pax-silica",
    name: "Pax Silica",
    shortName: "Pax Silica",
    category: "diplomatic",
    leadActors: ["U.S. Department of State", "Pax Silica partner economies"],
    startDate: "2025-12-11",
    geography: ["us", "allies"],
    summary:
      "Official State Department initiative for coordinating secure technology supply chains across trusted partners, including critical minerals, energy inputs, advanced manufacturing, semiconductors, AI infrastructure, and logistics. It is a diplomatic and commercial coordination framework; public evidence of mine-to-magnet operating capacity remains separate.",
    sourceIds: ["src-state-pax-silica-initiative"],
    claimIds: ["claim-pax-silica-official"],
    confidence: "medium",
  },
  {
    id: "init-pax-silica-fund",
    name: "Pax Silica Fund",
    category: "investment",
    leadActors: ["U.S. Department of State", "U.S. Congress"],
    startDate: "2026-03-26",
    geography: ["us", "allies"],
    summary:
      "State Department-announced fund initiative intended, working with Congress, to allocate $250 million in foreign-assistance funding for critical minerals extraction, processing, infrastructure, and manufacturing assets supporting secure semiconductor supply chains. Treat as an announced funding intent until appropriations, obligations, and project recipients are public.",
    sourceIds: ["src-state-pax-silica-fund"],
    claimIds: ["claim-pax-silica-fund-intent"],
    confidence: "medium",
  },
  {
    id: "init-project-vault",
    name: "Project Vault",
    category: "stockpile",
    leadActors: ["Export-Import Bank of the United States", "VaultCo"],
    geography: ["us"],
    summary:
      "EXIM-backed supply-chain security initiative establishing the U.S. Strategic Critical Minerals Reserve through a public-private partnership. Public documentation supports the financing-backed reserve structure, but not inventory composition, storage locations, drawdown rules, or downstream conversion capacity.",
    sourceIds: ["src-exim-project-vault"],
    claimIds: ["claim-project-vault-official"],
    confidence: "medium",
  },
  {
    id: "init-forge",
    name: "FORGE",
    category: "diplomatic",
    leadActors: [
      "U.S. Department of State",
      "Critical Minerals Ministerial participants",
    ],
    startDate: "2026-02-04",
    geography: ["us", "allies", "global"],
    summary:
      "Forum on Resource Geostrategic Engagement launched at the 2026 Critical Minerals Ministerial as a successor to the Minerals Security Partnership. Official public materials support the launch and broad market-coordination framing, while charter, budget, public project list, work plan, and binding pricing mechanics remain unclear.",
    sourceIds: ["src-state-critical-minerals-ministerial-2026"],
    claimIds: ["claim-forge-launched", "claim-workforce-policy-gap"],
    confidence: "medium",
  },
  {
    id: "init-critical-minerals-ministerial",
    name: "Critical Minerals Ministerial",
    category: "diplomatic",
    leadActors: [
      "U.S. Department of State",
      "Critical Minerals Ministerial participants",
    ],
    startDate: "2026-02-04",
    geography: ["us", "allies"],
    summary:
      "State Department-hosted ministerial convening of more than 50 countries and the European Commission to coordinate on critical-mineral and rare-earth supply chains. Diplomatic coordination is real, but conversion to operating capacity depends on financing, project execution, downstream capability, and workforce instruments.",
    sourceIds: ["src-state-critical-minerals-ministerial-2026", "src-state-msp"],
    claimIds: ["claim-forge-launched", "claim-downstream-bottleneck"],
    confidence: "high",
  },
  {
    id: "init-china-ree-export-controls-2025",
    name: "China April 2025 Rare-Earth Export Controls",
    shortName: "China REE Export Controls (Apr 2025)",
    category: "export-control",
    leadActors: ["Ministry of Commerce of the People's Republic of China"],
    startDate: "2025-04-04",
    geography: ["china", "global"],
    summary:
      "Expanded Chinese export-licensing regime on several medium and heavy rare-earth elements announced in April 2025. Materially sharpens the strategic case for non-Chinese separations and magnet capacity and increases short-term supply uncertainty for allied buyers.",
    sourceIds: ["src-mofcom-china-export-2025-04"],
    claimIds: [
      "claim-china-export-controls-2025-apr",
      "claim-china-refining-share",
    ],
    confidence: "high",
  },
  {
    id: "init-doe-critical-materials-career-map",
    name: "DOE Critical Materials Career Map",
    category: "workforce",
    leadActors: ["U.S. Department of Energy"],
    startDate: "2025-12-17",
    geography: ["us"],
    summary:
      "DOE workforce tool that maps roles, skills, and career pathways across the domestic critical-materials sector for educators, job seekers, employers, policymakers, and workforce-development professionals. It improves workforce legibility but does not by itself fund training seats or certify placement throughput.",
    sourceIds: [
      "src-doe-critical-materials-career-map",
      "src-critical-materials-career-map-live",
    ],
    claimIds: [
      "claim-doe-career-map-launched",
      "claim-us-mining-eng-decline",
      "claim-workforce-policy-gap",
    ],
    confidence: "high",
  },
  {
    id: "init-netl-cmm-workforce-development",
    name: "NETL Critical Minerals & Materials Workforce Development",
    shortName: "NETL CMM Workforce Development",
    category: "workforce",
    leadActors: [
      "National Energy Technology Laboratory",
      "U.S. Department of Energy",
    ],
    geography: ["us"],
    summary:
      "NETL portfolio that connects critical-minerals and materials workforce needs with academic research support, student and fellow participation, and CORE-CM regional coalition work. It is relevant to upstream and midstream workforce formation, but public materials do not show rare-earth-specific plant staffing throughput.",
    sourceIds: ["src-netl-cmm-workforce-development"],
    claimIds: [
      "claim-netl-cmm-workforce-portfolio",
      "claim-workforce-policy-gap",
    ],
    confidence: "high",
  },
];
