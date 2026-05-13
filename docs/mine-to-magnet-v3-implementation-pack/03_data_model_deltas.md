# 03 — Data Model Deltas

## 1. Release metadata

Create `data/critical-minerals/release.ts`:

```ts
export const release = {
  label: "V3 beta",
  date: "2026-05-13",
  scope: "Rare earths, NdFeB magnets, selected adjacent photonics / AI hardware exposures",
  note: "Static editorial snapshot. Not investment, legal, or procurement advice.",
};
```

Render this in header/footer/methodology instead of hard-coded V0 text.

## 2. Stronger Source type

Extend `Source`:

```ts
export type Source = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  canonicalUrl?: string;
  archivedUrl?: string;
  sourceType: SourceType;
  language?: string;
  translatedTitle?: string;
  datePublished?: string;
  dateAccessed: string;
  lastChecked?: string;
  locator?: string;
  evidenceExcerpt?: string;
  geography?: string[];
  minerals?: string[];
  stages?: string[];
  confidence: "high" | "medium" | "low";
  notes?: string;
};
```

Rules:
- `url` should be exact whenever possible.
- `locator` should identify page, section, paragraph, figure, table, or announcement number.
- `evidenceExcerpt` should be a short paraphrase, not a long quote.
- `language` helps surface non-English sources professionally.

## 3. Event/timeline data

Create `data/critical-minerals/events.ts`:

```ts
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
```

Start with 8–10 events:
- 2023 gallium/germanium controls
- 2023 graphite controls
- 2024 antimony/superhard materials controls
- 2025 February tungsten/tellurium/bismuth/molybdenum/indium controls
- 2025 April medium/heavy rare-earth controls
- 2025 October rare-earth equipment/technology/extraterritorial controls
- 2025 November suspension of most October package
- 2025 Pax Silica launch
- 2026 Project Vault launch
- 2026 Critical Minerals Ministerial / FORGE launch

## 4. Workforce metrics

Create `data/critical-minerals/workforce-metrics.ts`:

```ts
export type WorkforceMetric = {
  id: string;
  geography: string;
  metric: string;
  value: string;
  period: string;
  roleFamilies: string[];
  interpretation: string;
  caveat: string;
  evidenceStrength: "direct" | "proxy" | "programmatic" | "gap";
  confidence: "high" | "medium" | "low";
  claimIds: string[];
  sourceIds: string[];
};
```

Start with:
- U.S. mining engineering undergrads and graduates.
- BLS mining and geological engineers employment/openings.
- DOE Career Map.
- NETL workforce portfolio.
- Australia metallurgists / JSA / AusIMM.
- Canada MiHR hiring requirements.
- China rare-earth materials vocational standard.
- Japan resource-engineering / KIZUNA-style capacity-building sources.

## 5. Application intensity matrix

Extend `ApplicationExposure`:

```ts
export type ApplicationDomain =
  | "photonics"
  | "lasers"
  | "optical-components"
  | "semiconductor-tools"
  | "ai-data-centers"
  | "defense-electronics"
  | "manufacturing-exposure"
  | "recycling-end-of-life";

export type DomainRelevance = "core" | "significant" | "selective" | "indirect" | "minimal";

export type ApplicationExposure = {
  // existing fields...
  domainRelevance?: Partial<Record<ApplicationDomain, DomainRelevance>>;
  companyExamples?: {
    company: string;
    role: string;
    evidenceNote: string;
    sourceIds: string[];
  }[];
};
```

Do not overfill company examples in V3. Add 1–2 verified examples per family where sources are clean.

## 6. Project tracker improvements

Extend `RareEarthProject`:

```ts
export type RareEarthProject = {
  // existing fields...
  platformType?: "integrated" | "upstream" | "midstream" | "downstream" | "recycling" | "multi-site";
  nextMilestone?: string;
  lastChecked?: string;
  evidencePoints?: {
    label: string;
    evidenceType: "company" | "government" | "filing" | "independent";
    sourceIds: string[];
  }[];
  dependencies?: string[];
  candidateOnly?: boolean;
};
```

