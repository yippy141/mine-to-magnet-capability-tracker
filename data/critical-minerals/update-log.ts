export type UpdateLogEntry = {
  date: string;
  title: string;
  notes: string[];
};

export const updateLog: UpdateLogEntry[] = [
  {
    date: "2026-05-11",
    title: "Initial source register and claim base established.",
    notes: [
      "Sources, claims, initiatives, supply-chain stages, capabilities, roles, and assessments seeded with citable entries that exercise every field at least once.",
      "Initiatives covered: PAx Silica, Project Vault, FORGE, the Critical Minerals Ministerial, China's April 2025 rare-earth export controls, and the DOE Critical Materials Career Map.",
      "PAx Silica recorded as analyst framing rather than a chartered program. Project Vault, FORGE, and the DOE Career Map marked as working entries with confidence and evidence-status reflecting their initial source state.",
    ],
  },
  {
    date: "2026-05-13",
    title: "Allied initiatives anchored to primary public sources.",
    notes: [
      "Promoted official sources for PAx Silica, the PAx Silica Fund, Project Vault, FORGE, the 2026 Critical Minerals Ministerial, the DOE Critical Materials Career Map, and NETL workforce development.",
      "Separated official launch and funding-intent evidence from operating-capacity evidence. Project Vault, FORGE, and the PAx Silica Fund retain caveats where public implementation detail remains limited.",
      "Added the PAx Silica Fund and NETL workforce-development portfolio as separate initiatives with concise claims and source links.",
    ],
  },
  {
    date: "2026-05-13",
    title: "Headline metrics anchored to IEA and National Academies figures.",
    notes: [
      "Rounded homepage metrics replaced with four exact figures drawn from IEA Rare Earth Elements 2026 and the National Academies mineral-resources workforce workshop.",
      "Promoted those two reports as public source records underwriting the new hero claims.",
    ],
  },
  {
    date: "2026-05-15",
    title: "Homepage rebuilt around lens-based entry points.",
    notes: [
      "Hero rewritten around the V4 promise: where rare-earth de-risking becomes real and where it still breaks.",
      "Persona-driven Select your lens entry points added for buyers, policy readers, project watchers, and workforce readers.",
      "Stage heat strip, watch points, and project snapshot brought forward as compact reads; longer policy matrix and chain views moved to dedicated tracker and chain pages.",
      "Six curated insight modules added, each tied back to underlying claims and public sources.",
      "Source register search and project filters added; applications domain-intensity matrix now renders as cards under 1100px.",
    ],
  },
];
