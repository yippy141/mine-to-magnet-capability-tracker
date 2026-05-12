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
    category: "other",
    leadActors: ["United States (analyst framing)", "Allied economies"],
    geography: ["us", "allies"],
    summary:
      "Analytical framing — used in commentary rather than as a chartered program — for a U.S.-led alliance approach to critical-minerals and advanced-materials supply chains. Tracked here as a frame to test against real instruments, not as a confirmed initiative.",
    sourceIds: ["src-signal-pax-silica-framing"],
    claimIds: ["claim-pax-silica-lead"],
    confidence: "low",
  },
  {
    id: "init-project-vault",
    name: "Project Vault",
    category: "stockpile",
    leadActors: [
      "U.S. Department of Defense (working name, unconfirmed)",
    ],
    geography: ["us"],
    summary:
      "Working name referenced in editorial research for a U.S. stockpile-related effort touching rare-earth oxides, metals, or finished magnets. Primary documentation pending; treat scope and parameters as unverified until cited against a public DLA or DoD source.",
    sourceIds: ["src-dla-strategic-materials"],
    claimIds: [],
    confidence: "low",
  },
  {
    id: "init-forge",
    name: "FORGE",
    category: "other",
    leadActors: ["U.S. government (program owner pending)"],
    geography: ["us"],
    summary:
      "Working name tracked in editorial research, expected to relate to manufacturing or workforce capacity for critical materials. Primary documentation pending; do not characterize scope, authority, or funding without a citable source.",
    sourceIds: ["src-doe-critical-materials"],
    claimIds: ["claim-workforce-policy-gap"],
    confidence: "low",
  },
  {
    id: "init-critical-minerals-ministerial",
    name: "Critical Minerals Ministerial",
    category: "diplomatic",
    leadActors: [
      "U.S. Department of State",
      "Minerals Security Partnership members",
    ],
    geography: ["us", "allies"],
    summary:
      "Recurring ministerial-level convening of partner economies coordinating on rare-earth and other critical-mineral supply chains, hosted within the Minerals Security Partnership framework. Diplomatic in instrument; conversion to operating capacity depends on downstream investment and workforce instruments.",
    sourceIds: ["src-state-msp"],
    claimIds: ["claim-downstream-bottleneck"],
    confidence: "medium",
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
    geography: ["us"],
    summary:
      "DOE-aligned workforce-mapping effort intended to make critical-materials career pathways legible to students, educators, and employers. Tracks against the question of whether workforce instruments are keeping pace with financing and diplomatic instruments. Primary page URL to be confirmed.",
    sourceIds: ["src-doe-critical-materials"],
    claimIds: ["claim-us-mining-eng-decline", "claim-workforce-policy-gap"],
    confidence: "low",
  },
];
