# 04 — Novice Step-by-Step Implementation

## Before you start

Make a branch:

```bash
git status
git checkout -b v3-insight-product
npm run build
npm run lint
npm run validate-data
```

If any command fails, fix that before proceeding.

---

## Pass 1 — Metadata and stale-copy cleanup

Goal: remove V0/pending-language contradictions.

Ask Claude to create `data/critical-minerals/release.ts` and update header/footer/methodology copy.

Test:

```bash
grep -R "V0" app components data docs --exclude-dir=v2 || true
grep -R "pending primary" app components data docs --exclude-dir=v2 || true
npm run validate-data
npm run build
npm run lint
```

Commit:

```bash
git add .
git commit -m "Centralize release metadata and clean stale copy"
```

---

## Pass 2 — Source quality and link hygiene

Goal: make sources more research-grade.

Tasks:
- Extend Source type with `language`, `canonicalUrl`, `locator`, `evidenceExcerpt`, `lastChecked`.
- Replace generic source URLs where possible.
- Fix malformed URLs.
- Add exact MOFCOM April 2025 source if available.
- Add source language for Chinese, Japanese, Korean, German, Dutch, French sources.

Test:

```bash
npm run validate-data
npm run build
npm run lint
```

Commit:

```bash
git add .
git commit -m "Improve source metadata and citation hygiene"
```

---

## Pass 3 — Homepage refactor into components

Goal: make future editing safe.

Create:

```txt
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
```

No visual redesign yet. Just split.

Test and commit:

```bash
npm run build
npm run lint
git add .
git commit -m "Split homepage into section components"
```

---

## Pass 4 — Add event timeline

Goal: make China controls and allied responses legible.

Create:

```txt
data/critical-minerals/events.ts
app/timeline/page.tsx
components/timeline/EventTimeline.tsx
```

Render events as an editorial timeline with active/suspended/announced tags.

Test and commit:

```bash
npm run validate-data
npm run build
npm run lint
git add .
git commit -m "Add China and allied policy event timeline"
```

---

## Pass 5 — Improve homepage visual insight

Goal: make the homepage more useful at a glance.

Add:
- Stage heat strip.
- “Current read” panel.
- “What changed this quarter” panel.
- Project snapshot preview.
- Applications preview.
- Workforce preview.

Keep the matrix but do not let it dominate the first screen.

Test and commit:

```bash
npm run build
npm run lint
git add .
git commit -m "Make homepage more visual and insight-led"
```

---

## Pass 6 — Upgrade project tracker

Goal: make projects more decision-grade while staying non-prescriptive.

Add fields:
- platformType
- nextMilestone
- dependencies
- evidencePoints
- lastChecked

Add a “candidate watchlist” below the core 10 instead of bloating the main list.

Candidates:
- Solvay La Rochelle
- REEtec Heroya
- HyProMag Tyseley
- Energy Fuels White Mesa
- Pensana Longonjo/Saltend

Test and commit.

---

## Pass 7 — Upgrade applications page

Goal: incorporate more of the photonics deep research without overclaiming.

Add:
- Domain intensity matrix.
- Verified company examples where clean.
- “Exposure screen, not BOM audit” caveat remains visible.

Test and commit.

---

## Pass 8 — Add workforce page

Goal: turn the talent thesis into a standalone artifact.

Create:

```txt
data/critical-minerals/workforce-metrics.ts
app/workforce/page.tsx
components/workforce/WorkforceAtlas.tsx
```

Sections:
1. The who layer.
2. Pipeline indicators.
3. Role bottlenecks.
4. Country evidence map.
5. Adjacent-industry transfer map.
6. Evidence gaps.

Test and commit.

---

## Pass 9 — Add briefing page

Goal: make it usable as an internal thought-leadership/demo artifact.

Create `/briefing` with:
- Current read.
- Five watch points.
- Stage risk snapshot.
- Project watchlist.
- Workforce lens.
- Key uncertainties.
- Source note.

Avoid “companies should.” Use “watch point” and “question for buyers.”

Test and commit.

---

## Final demo checklist

```bash
npm run validate-data
npm run build
npm run lint
grep -R "V0" app components data docs --exclude-dir=v2 || true
grep -R "pending primary\|Primary page URL\|#pending-citation" app components data docs --exclude-dir=v2 || true
grep -R "private m[e]mo\|confiden[t]ial\|Pau[l]" app components data docs --exclude-dir=v2 || true
```

Then deploy to Vercel and update portfolio screenshots.
