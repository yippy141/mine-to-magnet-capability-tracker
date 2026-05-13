export type PolicyEvent = {
  id: string;
  date: string;
  title: string;
  eventType:
    | "china-export-control"
    | "china-licensing-update"
    | "allied-policy"
    | "financing"
    | "project-milestone"
    | "workforce"
    | "market-signal";
  geography: string[];
  affectedMaterials?: string[];
  affectedStages?: string[];
  summary: string;
  currentStatus: "active" | "suspended" | "superseded" | "announced" | "operational" | "unclear";
  statusAsOf: string;
  watchPoint: string;
  confidence: "high" | "medium" | "low";
  claimIds: string[];
  sourceIds: string[];
};

export const policyEvents: PolicyEvent[] = [
  {
    id: "event-china-april-2025-medium-heavy-ree-controls",
    date: "2025-04-04",
    title: "China announces controls on medium and heavy rare-earth items",
    eventType: "china-export-control",
    geography: ["china", "global"],
    affectedMaterials: ["samarium", "gadolinium", "terbium", "dysprosium", "lutetium", "scandium", "yttrium"],
    affectedStages: ["stage-separation-oxides", "stage-metals-alloys", "stage-sintered-magnets"],
    summary:
      "The active rare-earth licensing constraint for this tracker: controls on selected medium and heavy rare-earth items raise the urgency of non-China separation and magnet supply.",
    currentStatus: "active",
    statusAsOf: "2026-05-13",
    watchPoint: "License approval timing, shipment volumes, and whether downstream magnet users can qualify alternative feedstock.",
    confidence: "high",
    claimIds: ["claim-china-export-controls-2025-apr"],
    sourceIds: ["src-mofcom-china-export-2025-04"],
  },
];
