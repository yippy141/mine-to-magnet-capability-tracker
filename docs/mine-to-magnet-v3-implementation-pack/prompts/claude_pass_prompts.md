# Claude Code Prompts for V3

## Pass 1 — Metadata and stale copy cleanup

```txt
Read AGENTS.md, app/, components/, data/critical-minerals/, and scripts/validate-data.mjs. Do not edit yet.

We are starting V3 of the Mine-to-Magnet Capability Tracker.

Goal for this pass:
Clean up stale V0/pending-copy contradictions and centralize release metadata.

Context:
V2 upgraded sources and added projects/applications, but the header/footer/methodology still say V0 and the footer still says working-name initiatives are pending primary citation. That is now stale.

Tasks:
1. Create data/critical-minerals/release.ts with release label, date, scope, and note.
2. Update SiteHeader and SiteFooter to use release metadata.
3. Update methodology copy so it says this is a static editorial snapshot / beta, not V0 seed data.
4. Do not change research claims or data except release metadata.
5. Do not add dependencies.
6. Explain files changed, how to test, and a commit message.

First propose the smallest plan. Do not edit until I approve.
```

## Pass 2 — Source quality and link hygiene

```txt
Implement source quality cleanup.

Tasks:
1. Extend Source type with optional fields: canonicalUrl, archivedUrl, language, translatedTitle, locator, evidenceExcerpt, lastChecked.
2. Add these fields selectively to high-value sources only; do not overfill every source.
3. Replace generic or fragile URLs where exact sources exist.
4. Fix malformed URLs such as accidental double slashes in source URLs.
5. Improve the MOFCOM April 2025 source so it points to an exact official announcement, not a generic homepage, if a verified exact URL exists in the research packs or official source candidates.
6. Update validate-data to warn or fail on #pending-citation, empty URL, and obvious malformed URLs.
7. Do not change UI except where Source fields render safely if present.

Tone: source hygiene only. No redesign.
```

## Pass 3 — Homepage component refactor

```txt
Refactor app/page.tsx into components without changing visual design.

Create:
components/home/Hero.tsx
components/home/KeyFindings.tsx
components/home/StageHeatStrip.tsx
components/home/PolicyCapabilityMatrix.tsx
components/home/MineToMagnetChain.tsx
components/home/ProjectSnapshot.tsx
components/home/TalentLayer.tsx
components/home/ApplicationsPreview.tsx
components/home/MethodologyPreview.tsx
components/home/UpdateLog.tsx
components/home/helpers.ts

Rules:
- No intentional copy changes.
- No dependency changes.
- app/page.tsx should become composition only.
- Keep build passing.
```

## Pass 4 — Timeline

```txt
Add an editorial timeline layer for China export controls and allied policy responses.

Create:
data/critical-minerals/events.ts
app/timeline/page.tsx
components/timeline/EventTimeline.tsx

Events should support:
- date
- title
- eventType
- geography
- affectedMaterials
- affectedStages
- summary
- currentStatus: active / suspended / superseded / announced / operational / unclear
- statusAsOf
- watchPoint
- confidence
- claimIds
- sourceIds

Seed 8-10 events only.
Important nuance:
- April 2025 medium/heavy rare-earth controls should be marked active if source-backed.
- October 2025 broader rare-earth / extraterritorial / technology package should be marked suspended if source-backed.
- Do not overclaim price floors or FORGE mechanics unless official sources support them.

Add Timeline to header nav.
```

## Pass 5 — Visual homepage upgrade

```txt
Make the homepage more visual and executive-readable while keeping an editorial tone.

Add or improve:
1. Current Read panel: 3-4 concise bullets.
2. StageHeatStrip using supply-chain stages and risk levels.
3. ProjectSnapshot: small preview of operating / commissioning / construction / announced facilities.
4. ApplicationsPreview: link to photonics/AI exposure page with 3 key exposure channels.
5. WorkforcePreview: link to future /workforce page or existing talent section.

Do not make recommendations. Use watch points and questions.
Do not add chart libraries.
Use Tailwind only.
```

## Pass 6 — Project tracker upgrade

```txt
Upgrade the project/facility tracker.

Data changes:
Extend RareEarthProject with optional fields:
- platformType
- nextMilestone
- lastChecked
- evidencePoints
- dependencies
- candidateOnly

UI changes:
- Group projects by operating evidence.
- Add filter chips if simple, but do not add dependencies.
- Add a candidate watchlist section for Solvay La Rochelle, REEtec Heroya, HyProMag Tyseley, Energy Fuels White Mesa, and Pensana Longonjo/Saltend.
- Keep candidate entries visually distinct from core tracked entries.

Tone:
- Announced capacity is not operating output.
- Company claims are useful but not independent confirmation.
```

## Pass 7 — Applications upgrade

```txt
Upgrade the Applications page using the deep research pack as source-candidate guidance, not as public evidence.

Data changes:
- Add domainRelevance to each application family.
- Add 1-2 verified companyExamples per family only where a clean public company/product source exists.

UI changes:
- Add a domain-intensity matrix across: photonics, lasers, optical components, semiconductor tools, AI data centers, defense electronics, manufacturing exposure, recycling/end-of-life.
- Keep the caveat visible: exposure screen, not BOM audit.

Do not overclaim universal use in AI hardware.
```

## Pass 8 — Workforce page

```txt
Create a dedicated Workforce page.

Create:
data/critical-minerals/workforce-metrics.ts
app/workforce/page.tsx
components/workforce/WorkforceAtlas.tsx

Sections:
1. The Who Layer
2. U.S. pipeline indicators
3. International evidence map: U.S., Australia, Canada, China, Japan, EU/Germany
4. Role-to-training ladder
5. Adjacent-industry transfer map
6. Evidence gaps

Use only verified public sources in the data. The deep research packs are leads.
Keep tone analytical: not "solve this by doing X," but "watch this constraint."
```

## Pass 9 — Briefing page

```txt
Create a print-friendly /briefing page.

Tone:
Bloomberg / Economist Intelligence Unit / McKinsey Insights.
No prescriptive "companies should" language.

Sections:
1. Current read
2. What changed this quarter
3. Where capability risk concentrates
4. Project watchlist
5. The who layer
6. Questions for buyers
7. Evidence to monitor
8. Source note

Make it printable and screenshot-friendly.
```

