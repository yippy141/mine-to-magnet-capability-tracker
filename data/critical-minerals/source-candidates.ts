import type { SourceType } from "./sources";

export type ResearchPackStatus =
  | "staged"
  | "partially-ingested"
  | "ingested"
  | "archived";

export type ResearchPackOrigin =
  | "chatgpt"
  | "gemini"
  | "manual"
  | "mixed";

export type ResearchPack = {
  id: string;
  title: string;
  dateReceived: string;
  generatedBy: ResearchPackOrigin;
  fileName?: string;
  status: ResearchPackStatus;
  notes: string;
};

export type SourceCandidateVerificationStatus =
  | "unreviewed"
  | "verified"
  | "duplicate"
  | "deferred"
  | "discarded";

export type SourceCandidate = {
  id: string;
  title: string;
  publisher: string;
  url?: string;
  sourceType: SourceType;
  language?: string;
  jurisdiction?: string[];
  discoveredInPackIds: string[];
  candidateForEntities: string[];
  verificationStatus: SourceCandidateVerificationStatus;
  verificationNotes?: string;
  existingSourceId?: string;
  lastChecked?: string;
};

export const researchPacks: ResearchPack[] = [
  {
    id: "pack-initiative-status",
    title:
      "Current public-source status of Pax Silica and related critical-minerals initiatives",
    dateReceived: "2026-05-13",
    generatedBy: "mixed",
    status: "staged",
    notes:
      "Lead pack for official initiative sources. Do not treat generated text as public evidence.",
  },
  {
    id: "pack-concentration-metrics",
    title: "Rare-earth mine-to-magnet concentration metrics",
    dateReceived: "2026-05-13",
    generatedBy: "mixed",
    status: "partially-ingested",
    notes:
      "Lead pack for IEA and USGS metrics. Verify exact figures against public source documents before promotion.",
  },
  {
    id: "pack-workforce",
    title:
      "Workforce constraints in rare earths and adjacent mining-metallurgy talent systems",
    dateReceived: "2026-05-13",
    generatedBy: "mixed",
    status: "partially-ingested",
    notes:
      "Lead pack for DOE, NETL, and National Academies workforce sources.",
  },
];

export const sourceCandidates: SourceCandidate[] = [
  {
    id: "cand-state-pax-silica",
    title: "Pax Silica",
    publisher: "U.S. Department of State",
    url: "https://www.state.gov/pax-silica",
    sourceType: "official",
    language: "en",
    jurisdiction: ["us", "allies"],
    discoveredInPackIds: ["pack-initiative-status"],
    candidateForEntities: ["init-pax-silica"],
    verificationStatus: "verified",
    existingSourceId: "src-state-pax-silica-initiative",
    lastChecked: "2026-05-13",
    verificationNotes:
      "Promoted using the canonical State Department Pax Silica Initiative release.",
  },
  {
    id: "cand-state-pax-silica-fund",
    title: "Pax Silica Fund release",
    publisher: "U.S. Department of State",
    url: "https://www.state.gov/releases/office-of-the-spokesperson/2026/03/department-of-state-launches-pax-silica-fund/",
    sourceType: "official",
    language: "en",
    jurisdiction: ["us", "allies"],
    discoveredInPackIds: ["pack-initiative-status"],
    candidateForEntities: ["init-pax-silica", "pax-silica-fund"],
    verificationStatus: "verified",
    existingSourceId: "src-state-pax-silica-fund",
    lastChecked: "2026-05-13",
    verificationNotes:
      "Promoted as the official State Department Pax Silica Fund release.",
  },
  {
    id: "cand-exim-project-vault",
    title: "Fact Sheet: U.S. Strategic Critical Minerals Reserve",
    publisher: "Export-Import Bank of the United States",
    url: "https://www.exim.gov/news/fact-sheet/project-vault",
    sourceType: "official",
    language: "en",
    jurisdiction: ["us"],
    discoveredInPackIds: ["pack-initiative-status"],
    candidateForEntities: ["init-project-vault"],
    verificationStatus: "verified",
    existingSourceId: "src-exim-project-vault",
    lastChecked: "2026-05-13",
    verificationNotes:
      "Promoted as the official EXIM Project Vault and U.S. Strategic Critical Minerals Reserve source.",
  },
  {
    id: "cand-state-critical-minerals-ministerial",
    title:
      "United States Hosts Inaugural Critical Minerals Ministerial in Washington, D.C.",
    publisher: "U.S. Department of State",
    url: "https://www.state.gov/releases/office-of-the-spokesperson/2026/02/2026-critical-minerals-ministerial/",
    sourceType: "official",
    language: "en",
    jurisdiction: ["us", "allies"],
    discoveredInPackIds: ["pack-initiative-status"],
    candidateForEntities: ["init-critical-minerals-ministerial"],
    verificationStatus: "verified",
    existingSourceId: "src-state-critical-minerals-ministerial-2026",
    lastChecked: "2026-05-13",
    verificationNotes:
      "Promoted as the official 2026 Critical Minerals Ministerial fact sheet.",
  },
  {
    id: "cand-state-forge-ministerial",
    title: "FORGE-related Critical Minerals Ministerial source",
    publisher: "U.S. Department of State",
    url: "https://www.state.gov/releases/office-of-the-spokesperson/2026/02/2026-critical-minerals-ministerial/",
    sourceType: "official",
    language: "en",
    jurisdiction: ["us", "allies"],
    discoveredInPackIds: ["pack-initiative-status"],
    candidateForEntities: ["init-forge", "init-critical-minerals-ministerial"],
    verificationStatus: "verified",
    existingSourceId: "src-state-critical-minerals-ministerial-2026",
    lastChecked: "2026-05-13",
    verificationNotes:
      "Promoted for official FORGE launch context only; mechanics still require follow-up verification.",
  },
  {
    id: "cand-doe-critical-materials-career-map",
    title: "Just Launched: A Critical Materials Career Map",
    publisher: "U.S. Department of Energy",
    url: "https://www.energy.gov/cmm/articles/just-launched-critical-materials-career-map",
    sourceType: "official",
    language: "en",
    jurisdiction: ["us"],
    discoveredInPackIds: ["pack-initiative-status", "pack-workforce"],
    candidateForEntities: ["init-doe-critical-materials-career-map"],
    verificationStatus: "verified",
    existingSourceId: "src-doe-critical-materials-career-map",
    lastChecked: "2026-05-13",
    verificationNotes:
      "Promoted with the DOE announcement and separate live tool source.",
  },
  {
    id: "cand-netl-cmm-workforce-development",
    title: "Critical Minerals & Materials Workforce Development",
    publisher: "National Energy Technology Laboratory",
    url: "https://www.netl.doe.gov/resource-sustainability/critical-minerals-and-materials/workforce-development",
    sourceType: "official",
    language: "en",
    jurisdiction: ["us"],
    discoveredInPackIds: ["pack-workforce"],
    candidateForEntities: ["workforce", "critical-minerals-materials"],
    verificationStatus: "verified",
    existingSourceId: "src-netl-cmm-workforce-development",
    lastChecked: "2026-05-13",
    verificationNotes:
      "Promoted as the DOE/NETL workforce-development portfolio source.",
  },
  {
    id: "cand-iea-rare-earth-elements-2026",
    title: "Rare Earth Elements",
    publisher: "International Energy Agency",
    url: "https://www.iea.org/reports/rare-earth-elements",
    sourceType: "institutional-data",
    language: "en",
    jurisdiction: ["global"],
    discoveredInPackIds: ["pack-concentration-metrics"],
    candidateForEntities: ["rare-earths", "ndfeb", "hero-metrics"],
    verificationStatus: "verified",
    existingSourceId: "src-iea-rare-earth-elements-2026",
    lastChecked: "2026-05-13",
    verificationNotes:
      "Promoted for the 2024 hero concentration metrics.",
  },
  {
    id: "cand-usgs-rare-earths-2026",
    title: "Rare Earths Statistics and Information",
    publisher: "U.S. Geological Survey",
    url: "https://www.usgs.gov/centers/national-minerals-information-center/rare-earths-statistics-and-information",
    sourceType: "institutional-data",
    language: "en",
    jurisdiction: ["us", "global"],
    discoveredInPackIds: ["pack-concentration-metrics"],
    candidateForEntities: ["rare-earths", "heavy-rare-earths"],
    verificationStatus: "duplicate",
    existingSourceId: "src-usgs-mcs-rare-earths",
    verificationNotes:
      "Same public USGS landing page already exists in sources.ts. Verify 2026 rare-earth and heavy-rare-earth sheets before updating public claims.",
  },
  {
    id: "cand-nasem-mineral-resources-workforce",
    title:
      "Building Capacity for the U.S. Mineral Resources Workforce: Proceedings of a Workshop",
    publisher: "National Academies of Sciences, Engineering, and Medicine",
    url: "https://www.nationalacademies.org/publications/27733",
    sourceType: "institutional-data",
    language: "en",
    jurisdiction: ["us"],
    discoveredInPackIds: ["pack-workforce"],
    candidateForEntities: ["workforce", "mining-engineering-pipeline"],
    verificationStatus: "verified",
    existingSourceId: "src-nasem-mineral-resources-workforce",
    lastChecked: "2026-05-13",
    verificationNotes:
      "Promoted for the spring 2023 U.S. mining-engineering undergraduate enrollment metric.",
  },
];
