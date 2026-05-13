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
    status: "staged",
    notes:
      "Lead pack for IEA and USGS metrics. Verify exact figures against public source documents before promotion.",
  },
  {
    id: "pack-workforce",
    title:
      "Workforce constraints in rare earths and adjacent mining-metallurgy talent systems",
    dateReceived: "2026-05-13",
    generatedBy: "mixed",
    status: "staged",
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
    verificationStatus: "unreviewed",
    verificationNotes:
      "Candidate official page surfaced by research packs. Verify page availability and scope before promoting.",
  },
  {
    id: "cand-state-pax-silica-fund",
    title: "Pax Silica Fund release",
    publisher: "U.S. Department of State",
    sourceType: "official",
    language: "en",
    jurisdiction: ["us", "allies"],
    discoveredInPackIds: ["pack-initiative-status"],
    candidateForEntities: ["init-pax-silica", "pax-silica-fund"],
    verificationStatus: "unreviewed",
    verificationNotes:
      "Exact canonical release URL still needs verification before any funding figure is promoted.",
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
    verificationStatus: "unreviewed",
    verificationNotes:
      "Candidate official source for Project Vault and the U.S. Strategic Critical Minerals Reserve.",
  },
  {
    id: "cand-state-critical-minerals-ministerial",
    title:
      "United States Hosts Inaugural Critical Minerals Ministerial in Washington, D.C.",
    publisher: "U.S. Department of State",
    sourceType: "official",
    language: "en",
    jurisdiction: ["us", "allies"],
    discoveredInPackIds: ["pack-initiative-status"],
    candidateForEntities: ["init-critical-minerals-ministerial"],
    verificationStatus: "unreviewed",
    verificationNotes:
      "Candidate State release. Locate canonical State URL before promotion.",
  },
  {
    id: "cand-state-forge-ministerial",
    title: "FORGE-related Critical Minerals Ministerial source",
    publisher: "U.S. Department of State",
    sourceType: "official",
    language: "en",
    jurisdiction: ["us", "allies"],
    discoveredInPackIds: ["pack-initiative-status"],
    candidateForEntities: ["init-forge", "init-critical-minerals-ministerial"],
    verificationStatus: "unreviewed",
    verificationNotes:
      "Use only for official existence and launch details after the exact source text is verified.",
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
    verificationStatus: "unreviewed",
    verificationNotes:
      "Candidate source for the DOE Career Map. Verify whether separate live tool URL should also be added.",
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
    verificationStatus: "unreviewed",
    verificationNotes:
      "Candidate source for DOE/NETL workforce-development activity and caveats.",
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
    verificationStatus: "unreviewed",
    verificationNotes:
      "Candidate source for 2024 mine-to-magnet concentration metrics. Verify exact values before promotion.",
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
    verificationStatus: "unreviewed",
    verificationNotes:
      "Candidate source for mineral-resources workforce figures. Verify exact enrollment and completion figures before promotion.",
  },
];
