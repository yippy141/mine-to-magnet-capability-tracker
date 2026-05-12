# Data Model - Mine-to-Magnet Capability Tracker

The data model should make the product evidence-led. The most important design decision is separating sources from claims.

## Core idea

A source is a document, website, report, filing, or signal.

A claim is a specific fact, estimate, interpretation, risk, forecast, or lead supported by one or more sources.

An assessment connects an initiative to the capabilities needed to turn it into operating capacity.

## Files

```txt
data/critical-minerals/
  sources.ts
  claims.ts
  initiatives.ts
  supply-chain-stages.ts
  capabilities.ts
  roles.ts
  assessments.ts
  update-log.ts
```

## sources.ts

```ts
export type SourceType =
  | "official"
  | "institutional-data"
  | "think-tank"
  | "company"
  | "news"
  | "academic"
  | "professional-association"
  | "signal";

export type Source = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  sourceType: SourceType;
  datePublished?: string;
  dateAccessed: string;
  geography?: string[];
  minerals?: string[];
  stages?: string[];
  confidence: "high" | "medium" | "low";
  notes?: string;
};

export const sources: Source[] = [];
```

## claims.ts

```ts
export type Claim = {
  id: string;
  text: string;
  claimType: "fact" | "estimate" | "interpretation" | "forecast" | "risk" | "lead";
  geography?: string[];
  minerals?: string[];
  stageIds?: string[];
  relatedInitiativeIds?: string[];
  relatedRoleIds?: string[];
  relatedCapabilityIds?: string[];
  confidence: "high" | "medium" | "low";
  evidenceStatus:
    | "primary-confirmed"
    | "secondary-supported"
    | "partially-supported"
    | "unverified-lead"
    | "contested";
  sourceIds: string[];
  asOfDate: string;
  notes?: string;
};

export const claims: Claim[] = [];
```

## initiatives.ts

```ts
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

export const initiatives: Initiative[] = [];
```

## supply-chain-stages.ts

```ts
export type SupplyChainStage = {
  id: string;
  name: string;
  order: number;
  description: string;
  keyOutputs: string[];
  capabilityIds: string[];
  claimIds: string[];
  sourceIds: string[];
};

export const supplyChainStages: SupplyChainStage[] = [];
```

## capabilities.ts

```ts
export type Capability = {
  id: string;
  name: string;
  stageIds: string[];
  requiredRoleIds: string[];
  whyItMatters: string;
  failureMode: string;
  transferability: "low" | "medium" | "high";
  confidence: "high" | "medium" | "low";
  claimIds: string[];
  sourceIds: string[];
};

export const capabilities: Capability[] = [];
```

## roles.ts

```ts
export type EvidenceStrength = "strong" | "partial" | "weak";

export type TalentRole = {
  id: string;
  title: string;
  roleFamily:
    | "separations"
    | "hydrometallurgy"
    | "metallurgy"
    | "magnet-manufacturing"
    | "operations"
    | "skilled-trades"
    | "ehs-permitting"
    | "quality"
    | "mining"
    | "commercial-policy";
  stageIds: string[];
  severity: "low" | "medium" | "high" | "very-high";
  evidenceBasis: {
    laborMarketData: EvidenceStrength;
    projectEvidence: EvidenceStrength;
    expertConsensus: EvidenceStrength;
    chinaConcentrationEvidence: EvidenceStrength;
  };
  rationale: string;
  uncertainty: string;
  sourceIds: string[];
  claimIds: string[];
};

export const roles: TalentRole[] = [];
```

## assessments.ts

```ts
export type InitiativeCapabilityAssessment = {
  id: string;
  initiativeId: string;
  announcedInstrument:
    | "stockpile"
    | "loan"
    | "mou"
    | "price-floor"
    | "trade-zone"
    | "grant"
    | "workforce-program"
    | "investment-fund"
    | "export-control"
    | "other";
  claimedOutcome: string;
  stageIds: string[];
  requiredCapabilityIds: string[];
  workforceMechanism: "none-found" | "implicit" | "explicit" | "funded" | "operational";
  operatingEvidence: "none" | "announced" | "pilot" | "commercial-scale" | "independent-confirmation";
  riskLevel: "low" | "medium" | "high" | "very-high";
  riskNote: string;
  confidence: "high" | "medium" | "low";
  claimIds: string[];
  sourceIds: string[];
};

export const assessments: InitiativeCapabilityAssessment[] = [];
```

## update-log.ts

```ts
export type UpdateLogEntry = {
  date: string;
  title: string;
  notes: string[];
};

export const updateLog: UpdateLogEntry[] = [];
```
