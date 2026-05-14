export type PolicyEventStatus =
  | "active"
  | "suspended"
  | "superseded"
  | "announced"
  | "operational"
  | "unclear";

export type PolicyEventType =
  | "china-export-control"
  | "china-licensing-update"
  | "allied-policy"
  | "allied-financing"
  | "workforce";

export type PolicyEvent = {
  id: string;
  date: string;
  title: string;
  eventType: PolicyEventType;
  geography: string[];
  affectedMaterials: string[];
  affectedStages: string[];
  summary: string;
  currentStatus: PolicyEventStatus;
  statusAsOf: string;
  watchPoint: string;
  confidence: "high" | "medium" | "low";
  claimIds: string[];
  sourceIds: string[];
};

export const events: PolicyEvent[] = [
  {
    id: "event-china-gallium-germanium-controls-2023",
    date: "2023-07-03",
    title: "China announces gallium and germanium export controls",
    eventType: "china-export-control",
    geography: ["china", "global"],
    affectedMaterials: ["gallium", "germanium"],
    affectedStages: [],
    summary:
      "MOFCOM and GACC announced export licensing for gallium- and germanium-related items, placing compound-semiconductor and infrared-material inputs into the dual-use licensing frame.",
    currentStatus: "active",
    statusAsOf: "2026-05-13",
    watchPoint:
      "Track whether approvals, denials, or country-specific treatment change the practical availability of gallium and germanium materials.",
    confidence: "high",
    claimIds: [
      "claim-application-gallium-compound-semiconductors",
      "claim-application-germanium-materials",
    ],
    sourceIds: ["src-mofcom-gallium-germanium-export-controls-2023"],
  },
  {
    id: "event-china-graphite-controls-2023",
    date: "2023-10-20",
    title: "China adjusts graphite export controls",
    eventType: "china-export-control",
    geography: ["china", "global"],
    affectedMaterials: ["graphite"],
    affectedStages: [],
    summary:
      "MOFCOM and GACC moved selected high-specification graphite items into export licensing, widening the materials-control pattern beyond rare earths.",
    currentStatus: "active",
    statusAsOf: "2026-05-13",
    watchPoint:
      "Watch for overlap between graphite licensing, battery-anode supply, and any future rare-earth-related October-package revival.",
    confidence: "high",
    claimIds: [],
    sourceIds: ["src-mofcom-graphite-export-controls-2023"],
  },
  {
    id: "event-china-antimony-superhard-controls-2024",
    date: "2024-08-15",
    title: "China controls antimony and superhard-material items",
    eventType: "china-export-control",
    geography: ["china", "global"],
    affectedMaterials: ["antimony", "superhard materials"],
    affectedStages: [],
    summary:
      "MOFCOM and GACC announced controls on antimony-related items and selected superhard-material equipment and technologies, adding another defense- and photonics-relevant materials family to the licensing regime.",
    currentStatus: "active",
    statusAsOf: "2026-05-13",
    watchPoint:
      "Track whether antimony and superhard-material licensing remains a baseline control or becomes more country-specific.",
    confidence: "high",
    claimIds: [],
    sourceIds: ["src-mofcom-antimony-superhard-controls-2024"],
  },
  {
    id: "event-china-february-2025-critical-minerals-controls",
    date: "2025-02-04",
    title: "China adds tungsten, tellurium, bismuth, molybdenum, and indium controls",
    eventType: "china-export-control",
    geography: ["china", "global"],
    affectedMaterials: [
      "tungsten",
      "tellurium",
      "bismuth",
      "molybdenum",
      "indium",
    ],
    affectedStages: [],
    summary:
      "Chinese official sources reported export controls on five critical-mineral families and related technologies, including tellurium and indium items relevant to photonics and compound semiconductors.",
    currentStatus: "active",
    statusAsOf: "2026-05-13",
    watchPoint:
      "Watch whether adjacent photonics and semiconductor materials become linked operationally with rare-earth licensing pressure.",
    confidence: "high",
    claimIds: [
      "claim-application-indium-compounds-transparent-conductors",
      "claim-application-tellurium-ir-ao-radiation",
    ],
    sourceIds: ["src-scio-2025-w-te-bi-mo-in-export-controls"],
  },
  {
    id: "event-china-april-2025-medium-heavy-ree-controls",
    date: "2025-04-04",
    title: "China controls selected medium and heavy rare-earth items",
    eventType: "china-export-control",
    geography: ["china", "global"],
    affectedMaterials: [
      "samarium",
      "gadolinium",
      "terbium",
      "dysprosium",
      "lutetium",
      "scandium",
      "yttrium",
    ],
    affectedStages: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    summary:
      "MOFCOM and GACC Announcement No. 18 introduced licensing for samarium, gadolinium, terbium, dysprosium, lutetium, scandium, yttrium, and related items, including selected SmCo and Dy/Tb-containing NdFeB permanent magnet materials.",
    currentStatus: "active",
    statusAsOf: "2026-05-13",
    watchPoint:
      "Track license processing, customs implementation, and whether downstream magnet users can obtain reliable non-Chinese separated oxides, metals, alloys, powders, and finished magnets.",
    confidence: "high",
    claimIds: [
      "claim-china-export-controls-2025-apr",
      "claim-china-april-2025-magnet-materials-listed",
    ],
    sourceIds: [
      "src-mofcom-china-export-2025-04",
      "src-mofcom-china-export-2025-04-en",
    ],
  },
  {
    id: "event-china-october-2025-ree-goods-package",
    date: "2025-10-09",
    title: "China announces broader rare-earth goods and equipment controls",
    eventType: "china-export-control",
    geography: ["china", "global"],
    affectedMaterials: [
      "rare-earth equipment",
      "rare-earth raw materials",
      "holmium",
      "erbium",
      "thulium",
      "europium",
      "ytterbium",
    ],
    affectedStages: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
      "stage-recycling",
    ],
    summary:
      "Announcements No. 56 and No. 57 added rare-earth equipment, input materials, and additional medium/heavy rare-earth items. Announcement No. 70 later suspended implementation from November 10, 2025 through November 10, 2026.",
    currentStatus: "suspended",
    statusAsOf: "2026-05-13",
    watchPoint:
      "The policy signal matters even while suspended: monitor whether the suspension expires, is extended, or is replaced with narrower active controls.",
    confidence: "high",
    claimIds: ["claim-china-october-2025-package-suspended"],
    sourceIds: [
      "src-mofcom-rare-earth-equipment-materials-2025-10",
      "src-mofcom-additional-hree-controls-2025-10",
      "src-mofcom-october-controls-suspension-2025-11",
    ],
  },
  {
    id: "event-china-october-2025-extraterritorial-technology-package",
    date: "2025-10-09",
    title: "China announces rare-earth extraterritorial and technology controls",
    eventType: "china-export-control",
    geography: ["china", "global"],
    affectedMaterials: ["rare-earths", "rare-earth technology"],
    affectedStages: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
      "stage-recycling",
    ],
    summary:
      "Announcements No. 61 and No. 62 created extraterritorial rare-earth and rare-earth technology control templates. Announcement No. 70 later suspended implementation from November 10, 2025 through November 10, 2026.",
    currentStatus: "suspended",
    statusAsOf: "2026-05-13",
    watchPoint:
      "Watch whether this suspended legal template returns, because it would matter for non-Chinese projects using Chinese-origin content, technology, or know-how.",
    confidence: "high",
    claimIds: ["claim-china-october-2025-package-suspended"],
    sourceIds: [
      "src-mofcom-rare-earth-extraterritorial-controls-2025-10",
      "src-mofcom-rare-earth-technology-controls-2025-10",
      "src-mofcom-october-controls-suspension-2025-11",
    ],
  },
  {
    id: "event-us-pax-silica-launch-2025",
    date: "2025-12-11",
    title: "State Department launches Pax Silica",
    eventType: "allied-policy",
    geography: ["us", "allies"],
    affectedMaterials: ["critical minerals", "rare-earths"],
    affectedStages: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    summary:
      "The State Department described Pax Silica as a U.S.-led initiative for secure technology supply chains, including critical minerals and energy inputs.",
    currentStatus: "announced",
    statusAsOf: "2026-05-13",
    watchPoint:
      "Watch for public project lists, committed financing, partner obligations, or operating-capacity evidence rather than diplomatic framing alone.",
    confidence: "high",
    claimIds: ["claim-pax-silica-official"],
    sourceIds: ["src-state-pax-silica-initiative"],
  },
  {
    id: "event-us-project-vault-launch-2026",
    date: "2026-02-02",
    title: "EXIM approves Project Vault financing",
    eventType: "allied-financing",
    geography: ["us"],
    affectedMaterials: ["critical minerals", "rare-earths"],
    affectedStages: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-metals-alloys",
    ],
    summary:
      "EXIM announced long-term financing for Project Vault and the U.S. Strategic Critical Minerals Reserve. Public materials support the reserve-financing structure, not inventory, drawdown, or operating-capacity details.",
    currentStatus: "announced",
    statusAsOf: "2026-05-13",
    watchPoint:
      "Watch for public disclosure of eligible materials, reserve rules, storage arrangements, and whether stockpiling links to actual downstream conversion capacity.",
    confidence: "high",
    claimIds: ["claim-project-vault-official"],
    sourceIds: ["src-exim-project-vault-launch", "src-exim-project-vault"],
  },
  {
    id: "event-us-critical-minerals-ministerial-forge-2026",
    date: "2026-02-04",
    title: "Critical Minerals Ministerial celebrates FORGE launch",
    eventType: "allied-policy",
    geography: ["us", "allies", "global"],
    affectedMaterials: ["critical minerals", "rare-earths"],
    affectedStages: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    summary:
      "State Department materials support the launch of FORGE as a market-coordination forum. The tracker does not treat price floors, tariff structures, or binding procurement mechanics as established unless future official sources state them.",
    currentStatus: "announced",
    statusAsOf: "2026-05-13",
    watchPoint:
      "Watch for a charter, work plan, budget, project list, or binding market instruments that can be tied to operating capacity.",
    confidence: "high",
    claimIds: ["claim-forge-launched"],
    sourceIds: ["src-state-critical-minerals-ministerial-2026"],
  },
];
