# 05 Claude Code Prompts

## Prompt 1: Research ingestion gate

```txt
Read AGENTS.md, data/critical-minerals/, app/, components/, and docs/ if present. Do not edit yet.

We have new deep-research packs, but they are internal leads, not public sources. We need a research ingestion gate before updating the public app.

Goal:
Create a lightweight internal staging system for source candidates and research packs.

Constraints:
- No UI changes.
- No new dependencies.
- Do not commit private memo content.
- Do not paste long report text into the app.
- Deep-research reports are leads, not public sources.

Propose the smallest plan to add:
1. docs/research-packs/README.md
2. docs/research-packs/source-pack-index.md
3. data/critical-minerals/source-candidates.ts
4. optional type additions to sources.ts / claims.ts if needed

Do not edit until I approve.
```

Implementation follow-up:

```txt
Implement the research ingestion gate exactly as planned.
Keep seed data concise.
Include candidate entries for official sources surfaced by the research packs:
- State Pax Silica page
- State Pax Silica Fund release
- EXIM Project Vault page/fact sheet
- State Critical Minerals Ministerial release
- State FORGE-related ministerial source
- DOE Critical Materials Career Map
- DOE/NETL Critical Minerals & Materials Workforce Development
- IEA Rare Earth Elements 2026
- USGS Rare Earths and Heavy Rare Earths 2026
- National Academies mineral resources workforce workshop

Each candidate should have verificationStatus set to "unreviewed" unless already present in sources.ts.
No UI changes.
```

## Prompt 2: Initiative source cleanup

```txt
Implement V2.1 initiative source cleanup.

Tasks:
1. Replace low-confidence working-name treatment of Pax Silica with official State Department framing.
2. Add Pax Silica Fund as a separate initiative or sub-initiative, with $250M intended allocation if sourced to State.
3. Replace Project Vault's DLA placeholder source with EXIM Project Vault official source and fact sheet.
4. Update FORGE and Critical Minerals Ministerial using State official sources. Keep public implementation details cautious because charter, budget, public project list, and work plan remain unclear.
5. Update DOE Critical Materials Career Map to explicit / operational workforce tool using DOE page and live career map source.
6. Add DOE/NETL workforce development portfolio as a separate workforce initiative if data model supports it.
7. Keep tone cautious: official launch does not equal operating capacity.
8. Remove old placeholder-citation and primary-page-marker text.
9. No new pages and no major visual redesign.

After editing, explain files changed and how to test.
```

## Prompt 3: Hero metrics

```txt
Replace homepage hero metrics with exact verified metrics.

Use these metric cards:
1. 60% — China share of global mined production of magnet rare earths in 2024, source: IEA Rare Earth Elements 2026.
2. 91% — China share of global refined output of magnet rare earths in 2024, source: IEA Rare Earth Elements 2026.
3. 94% — China share of global sintered permanent magnet production in 2024, source: IEA Rare Earth Elements 2026.
4. 590 — U.S. mining engineering undergraduate enrollment in spring 2023, down from 1,449 in 2015, source: National Academies workforce workshop.

If possible, create data/critical-minerals/hero-metrics.ts and render from data.
Keep the UI style consistent.
No new dependencies.
```

## Prompt 4: Validation script

```txt
Add a lightweight data validation script with no new dependencies.

Create scripts/validate-data.mjs.

It should check:
- every sourceId referenced by claims, initiatives, assessments, capabilities, roles, and hero metrics exists
- every claimId referenced by assessments, capabilities, roles, and hero metrics exists
- every initiativeId referenced by assessments exists
- every stageId exists
- every capabilityId exists
- no source URL is empty or uses an old placeholder citation marker
- no public app/data/doc file contains old primary-page-marker text
- no public app/data/doc file contains "private memo", "confidential", or "Paul"
- every high-confidence public claim has at least one source that is not signal-only

Add package.json script:
"validate-data": "node scripts/validate-data.mjs"

Do not change UI.
```

## Prompt 5: Matrix usability

```txt
Improve the policy-to-capability matrix so it reads like an intelligence product, not a spreadsheet.

Data changes:
Add to InitiativeCapabilityAssessment:
- diagnosis: string
- watchPoints: string[]
- whatWouldChangeAssessment: string[]
- counterargument?: string
- whatRemainsUnclear?: string[]
- publicTransparency: "high" | "medium" | "low"

Collapsed row should show:
- initiative name
- diagnosis
- instrument
- 2-3 stage chips
- risk
- workforce mechanism
- implementation / operating evidence
- confidence
- source count

Expanded row should show:
- summary
- required capabilities
- operating evidence
- risk note
- watch points
- what would change this assessment
- counterargument
- key claims
- sources

Tone:
Use "watch points," "evidence to monitor," and "what would change this assessment." Avoid prescriptive "companies should" language.
No new dependencies.
```

## Prompt 6: Project tracker

```txt
Add a curated rare-earth project/facility tracker.

Create:
- data/critical-minerals/projects.ts
- app/projects/page.tsx
- components/projects/ProjectTracker.tsx

Start with no more than 10 entries. Prioritize entries with primary company/government sources:
- MP Materials Mountain Pass / Independence / Northlake 10X
- Lynas Mt Weld / Kalgoorlie / Malaysia / Seadrift
- Iluka Eneabba
- Serra Verde Pela Ema
- Neo Silmet / Narva
- Noveon San Marcos
- e-VAC Sumter
- USA Rare Earth Stillwater / Round Top
- Caremag Lacq
- REEtec Heroya or Ucore Louisiana, depending on which has cleaner public sources

For each entry include:
- project/facility name
- company
- geography
- stageIds
- announcedCapacity if source-backed
- currentStatus
- operatingEvidence
- keyRisks
- workforceSignals if public
- claimIds
- sourceIds
- confidence
- caveat

Important:
If the only source is a market newsletter, local media, or investor commentary, mark confidence lower and do not overstate.
```

## Prompt 7: Photonics applications module

```txt
Add /applications with an initial module: Photonics and AI Hardware Exposure.

Frame it as an exposure screen, not a bill-of-materials audit.

Create:
- data/critical-minerals/applications.ts
- app/applications/page.tsx

Input families:
- Rare-earth laser dopants and active fibers
- Rare-earth functional oxides, ceramics, and coatings
- Rare-earth permanent magnets
- Gallium compound semiconductors
- Indium compounds and transparent conductors
- Germanium materials
- Electro-optic and dielectric oxide family
- Tellurium-centered IR, acousto-optic, and radiation materials

Each entry should include:
- example materials
- end uses
- exposure mechanism
- China/export-control relevance
- evidence status
- confidence
- caveat
- sourceIds
- claimIds

Add a clear caveat: this is an exposure screen, not a complete BOM audit.
```
