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
      "Treated 'Pax Silica' as analyst framing rather than a chartered program. Flagged 'Project Vault', 'FORGE', and the DOE Career Map as working or partially-cited entries with primary citations pending; their confidence and evidenceStatus reflect that.",
      "No UI changes in this pass. No new dependencies. Static TypeScript only, per AGENTS.md.",
    ],
  },
];
