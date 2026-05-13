# 02 Updated Build Order

## Phase A: Research ingestion gate

Add a staging layer before public UI expansion.

Create:

```txt
docs/research-packs/
  README.md
  source-pack-index.md
  ingestion-log.md

data/critical-minerals/source-candidates.ts
```

Purpose:

- Track which deep-research packs exist.
- Extract primary-source candidates.
- Mark each candidate as verified, deferred, duplicate, or discarded.
- Prevent AI-generated reports from becoming public-source citations.

## Phase B: V1.1 credibility cleanup

Update existing public pages:

- Replace low-confidence working-name treatment of Pax Silica, Project Vault, FORGE, and DOE Career Map.
- Keep operating-evidence cautious: official existence is not the same as operating capacity.
- Replace hero metrics.
- Remove placeholder citation markers.

## Phase C: Validation script

Add `npm run validate-data` to check references, placeholder URLs, forbidden private terms, and high-confidence claims.

## Phase D: Matrix usability

Make each initiative row executive-readable without expansion:

- Initiative name
- One-line diagnosis
- Instrument
- Stage chips
- Workforce mechanism
- Operating evidence
- Risk
- Confidence

Expanded rows should show:

- Watch points
- What would change this assessment
- Counterargument
- Claims and sources

## Phase E: Project/facility tracker

Add `/projects` only after the credibility cleanup works.

Start with 8-10 high-confidence entries, not the full universe.

## Phase F: Applications module

Add `/applications` after `/projects`.

First application module: photonics and AI hardware exposure.

## Phase G: Workforce module

Add country/workforce comparisons later:

- U.S.
- Australia
- Canada
- Japan
- EU/Germany
- China
- Korea / Spain as evidence-gap examples
