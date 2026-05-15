# 05 - How to Use More Deep Research

## Yes, incorporate more research - but not more prose

The deep research packs are valuable because they contain taxonomies, source leads, project candidates, and cross-domain insight. They should not be pasted into the public app as long paragraphs.

## Use them this way

### Concentration metrics pack
Use for:
- hero metrics
- 2035 ex-China coverage numbers
- mine/refine/magnet step-up graphic
- metric caveats about all-REE vs magnet-REE denominators

Create insight:

> Downstream concentration rises as the chain moves from mined output to refining and magnets.

### Project/facility pack
Use for:
- project candidates
- operating evidence classifications
- candidate watchlist
- platform logic: full chain is rare; multi-site systems matter

Create insight:

> Non-China capacity is real but narrow, and full mine-to-magnet integration remains rare.

### Workforce pack
Use for:
- `The Who Layer`
- country evidence cards
- workforce metric indicators
- role-to-training ladder

Create insight:

> The workforce issue is layered: small specialist roles, replacement demand, practical training gaps, and remote operating locations.

### Photonics/applications pack
Use for:
- applications page
- material family taxonomy
- public-company examples
- domain intensity matrix

Create insight:

> AI hardware exposure is often in optical interconnects, power conversion, coatings, and actuator systems - not only the GPU die.

### China export-control timeline pack
Use for:
- timeline page
- scenario cards
- active vs suspended distinction
- licensing as an operational bottleneck

Create insight:

> April 2025 controls are the live rare-earth shock; October 2025 is the suspended template for a broader, more extraterritorial control architecture.

### Initiatives pack
Use for:
- policy architecture map
- official vs implementation-visible distinction
- Pax Silica / Project Vault / FORGE status updates

Create insight:

> The architecture is becoming official faster than its operating mechanisms are becoming visible.

## Do not ingest these claims without extra checking

- FORGE has enforceable price floors and tariffs.
- Pax Silica has an explicit workforce mechanism because it references talent or India.
- Project Vault has a funded workforce mechanism because it protects jobs.
- Project Vault inventories, locations, or drawdown rules are operationally known.
- Any exact Pax Silica membership count without as-of-date and official source.
- Large economic-at-risk numbers without keeping the original source definition.
- Dramatic words: catastrophic, absolute, weaponization, impossible, unassailable.

## Add an `Insight` type

```ts
export type Insight = {
  id: string;
  title: string;
  dek: string;
  body: string;
  visualType: "metric-step" | "stage-risk" | "mapless-geography" | "matrix" | "timeline";
  relatedPage: "/tracker" | "/projects" | "/applications" | "/workforce" | "/timeline" | "/chain";
  claimIds: string[];
  sourceIds: string[];
  confidence: "high" | "medium" | "low";
};
```
