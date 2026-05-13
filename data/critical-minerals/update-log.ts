export type UpdateLogEntry = {
  date: string;
  title: string;
  notes: string[];
};

export const updateLog: UpdateLogEntry[] = [
  {
    date: "2026-05-11",
    title: "Pass 1: evidence backbone seeded",
    notes: [
      "Created data/critical-minerals/ with the eight files specified in docs/DATA_MODEL.md: sources, claims, initiatives, supply-chain-stages, capabilities, roles, assessments, update-log.",
      "Seeded a small set of citable entries to exercise every schema field at least once. Volumes are deliberately small for review and will expand in later passes.",
      "Initiatives seeded: Pax Silica, Project Vault, FORGE, Critical Minerals Ministerial, China April 2025 rare-earth export controls, and the DOE Critical Materials Career Map.",
      "Treated 'Pax Silica' as analyst framing rather than a chartered program. Flagged 'Project Vault', 'FORGE', and the DOE Career Map as working or partially-cited entries; their confidence and evidenceStatus reflected that initial source state.",
      "No UI changes in this pass. No new dependencies. Static TypeScript only, per AGENTS.md.",
    ],
  },
  {
    date: "2026-05-13",
    title: "Pass 2: official initiative sources promoted",
    notes: [
      "Promoted official public sources for Pax Silica, Pax Silica Fund, Project Vault, FORGE, the 2026 Critical Minerals Ministerial, the DOE Critical Materials Career Map, and NETL workforce development.",
      "Separated official launch or funding intent from operating-capacity evidence. Project Vault, FORGE, and the Pax Silica Fund still carry caveats where public implementation details remain limited.",
      "Added the Pax Silica Fund and NETL workforce-development portfolio as separate initiatives, with concise claims and source links.",
    ],
  },
  {
    date: "2026-05-13",
    title: "Pass 3: hero metrics replaced",
    notes: [
      "Replaced rounded homepage metrics with four exact IEA and National Academies figures.",
      "Added a dedicated hero-metrics data file so the homepage renders metric cards from static TypeScript data.",
      "Promoted IEA Rare Earth Elements 2026 and the National Academies mineral-resources workforce workshop as public source records for the new hero claims.",
    ],
  },
];
