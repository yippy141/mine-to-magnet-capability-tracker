# 03 Data Model Deltas

## Add SourceCandidate

```ts
export type SourceCandidate = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  sourceType:
    | "official"
    | "institutional-data"
    | "company"
    | "academic"
    | "think-tank"
    | "news"
    | "professional-association"
    | "signal";
  language?: string;
  jurisdiction?: string[];
  discoveredInPackIds: string[];
  candidateForEntities: string[];
  verificationStatus: "unreviewed" | "verified" | "duplicate" | "deferred" | "discarded";
  verificationNotes?: string;
  lastChecked?: string;
};
```

## Strengthen Source

Add optional fields:

```ts
canonicalUrl: string;
archivedUrl?: string;
locator?: string;
evidenceExcerpt?: string;
sourceLanguage?: string;
jurisdiction?: string[];
lastChecked: string;
```

## Strengthen Claim

Add optional fields:

```ts
publicUse: "ready" | "internal-only" | "needs-verification" | "discarded";
caveat?: string;
sourcePackIds?: string[];
```

## Strengthen InitiativeCapabilityAssessment

Add:

```ts
diagnosis: string;
watchPoints: string[];
whatWouldChangeAssessment: string[];
counterargument?: string;
whatRemainsUnclear?: string[];
publicTransparency: "high" | "medium" | "low";
```

Consider changing operating evidence to:

```ts
implementationStatus:
  | "rumored"
  | "announced"
  | "launched"
  | "financed"
  | "active-tool"
  | "pilot"
  | "commercial-scale"
  | "independent-confirmation";
```

This separates official launch from physical capacity.

## Add HeroMetric

```ts
export type HeroMetric = {
  id: string;
  eyebrow: string;
  value: string;
  label: string;
  asOfDate: string;
  claimIds: string[];
  sourceIds: string[];
  caveat?: string;
};
```

## Add ResearchPack metadata

```ts
export type ResearchPack = {
  id: string;
  title: string;
  dateReceived: string;
  generatedBy: "chatgpt" | "gemini" | "manual" | "mixed";
  fileName: string;
  status: "staged" | "partially-ingested" | "ingested" | "archived";
  notes: string;
};
```

