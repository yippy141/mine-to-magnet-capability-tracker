# Full Project Handoff — REE Talent · Mine-to-Magnet Capability Tracker

Last updated 2026-05-24. Audience: a contributor or analyst joining the project cold who has not seen any prior design conversation. Read this end-to-end before opening a file.

This document is the consolidated state of the product after five redesign sessions in May 2026. The five session handoffs (`docs/sessions/SESSION_3_HANDOFF.md`, `_4_`, `_5_`) and the design-token rationale (`docs/DESIGN_TOKENS.md`) remain authoritative for their specific scopes; this document gathers what a new contributor needs and points back to those when more depth is wanted.

---

## 1 · What this product is

**Mine-to-Magnet Capability Tracker** ("REE Talent" in the workspace) is a reference artifact, not a narrative essay and not a SaaS dashboard. It tracks the gap between rare-earth policy and actual operating capacity — financing, diplomacy, stockpiles, price floors, and demand guarantees on one side, and operating mines, separation trains, alloy lines, powder plants, and sintered-magnet furnaces on the other.

**For:** policy analysts, congressional staff, industrial-policy researchers, magnet-industry strategists, and program officers. The reader is institutional, technically literate, and treats the page as a research note.

**Tone:** the visual reference set is CSIS interactive trackers, FT data features, and McKinsey Global Institute reports. Deliberately not NYT-style scrollytelling — the product is a reference artifact, not a narrative.

**Stack:** Next.js 16 (app router), Tailwind v4 (`@theme` block, no `tailwind.config`), React 19 server components by default, one client island per interactive widget. Static export-friendly. No runtime map libraries, no charting libraries, no animation libraries beyond hand-rolled SVG.

### 1.1 · What shipped in this redesign pass

Across five sessions:

| # | Session | What landed |
|---|---|---|
| 1 | Visual identity | New token system in `app/globals.css` (Source Serif 4 + IBM Plex Sans + IBM Plex Mono, warm paper neutrals, Iron Red accent, semantic confidence + evidence-status tokens, 9-step type scale). Documented in `docs/DESIGN_TOKENS.md`. |
| 2 | `SupplyChainFlow` | Static SVG mine-to-magnet diagram replacing the v0.1 horizontal stage cards on `/`. Nine stages, hover/focus popover, clean-rule risk severity, role-bottleneck bar height. Client island for popover only. |
| 3 | `ProjectMap` | Static SVG Equal-Earth world map for `/projects`. 10 pins, color-by-cluster, size-by-status, spider-leg offset for overlapping pins, hover popover sharing the chain popover's register. Basemap built by `scripts/build-basemap.mjs` and inlined at server render. |
| 4 | Hero rework + update strip | Four-card hero on `/` with display-serif italic numbers, CSS subgrid baseline alignment, accent-square source marks, inline 60 × 20 sparkline when the metric carries `history`. "Recently verified" rail between hero and chain. |
| 5 | Polish + a11y + print | All four secondary routes (methodology / sources / projects / applications) brought into alignment. Print stylesheet at the bottom of `globals.css`. Non-visual text-equivalent `<details>` blocks under the chain and the map. |

---

## 2 · Complete design system

### 2.1 · Typography

Three families. All free on Google Fonts.

| Family | Use | Why |
|---|---|---|
| **Source Serif 4** | Display, H1, H2, lede, pull quotes, big numbers, popover names | Adobe's open-source editorial transitional serif. Optical sizes 8–60 pt. Sober editorial register. |
| **IBM Plex Sans** | Body, H3 (card titles), captions, badges | Institutional, slightly mechanical. Excellent figure rendering. Deliberate counterweight to the serif. |
| **IBM Plex Mono** | Eyebrows, metadata, source attributions, chip labels, dates | Designed companion to Plex Sans, not a programmer font. Reads as intentional editorial labeling rather than dev-coded. |

Type scale (Tailwind utilities expose all of these):

| Utility | Family | Size / line | Weight | Letter-spacing | Use |
|---|---|---|---|---|---|
| `text-display` | serif | 56 / 58 | 500 | −1.8 % | Hero metric numbers; otherwise reserved |
| `text-h1` | serif | 40 / 44 | 500 | −1.5 % | Page heroes |
| `text-h2` | serif | 28 / 33 | 500 | −1.0 % | Section openers |
| `text-lede` | serif | 22 / 31 | 400 | 0 | Subheads, pull quotes |
| `text-h3` | sans | 18 / 23 | 600 | −0.5 % | Card titles |
| `text-body` | sans | 15 / 24 | 400 | 0 | Running prose |
| `text-small` | sans | 13 / 20 | 400 | 0 | Sources, captions |
| `text-meta` | mono | 12 / 17 | 400 | +2 % | Stamps, "last updated", IDs |
| `text-eyebrow` | mono | 11 / 15 | 500 | +14 %, UPPER | Numbered section eyebrows |

Rule: serif for headings + ledes only; sans for everything ≤ H3; mono for any label that names a column, field, or status. Never mix serif and mono in the same word.

### 2.2 · Color tokens

All values are OKLCH. Hex approximations are guidance only — read the OKLCH for accuracy.

#### Neutrals (warm paper family)

| Token (CSS var) | OKLCH | Approx hex | Role |
|---|---|---|---|
| `--paper` / `--color-paper` | `0.965 0.008 80` | `#F4EFE6` | Page background. Replaces `#fff`. |
| `--paper-deep` / `--color-paper-deep` | `0.945 0.010 80` | `#EBE5D9` | Alternating section background; sidebar / footer |
| `--surface` / `--color-surface` | `0.985 0.005 85` | `#FAF7F0` | Card surface, popovers |
| `--ink` / `--color-foreground` | `0.22 0.012 60` | `#27221C` | Primary text. Replaces `zinc-900`. |
| `--ink-soft` / `--color-ink-soft` | `0.32 0.012 60` | `#3F392F` | Body prose |
| `--muted-foreground` / `--color-muted-foreground` | `0.52 0.010 65` | `#76705F` | Eyebrows, secondary text, labels |
| `--muted-2` / `--color-muted` | `0.68 0.010 70` | `#A29A86` | Placeholders, disabled, tertiary glyphs |
| `--hairline` / `--color-hairline` | `0.86 0.010 75` | `#D6CFBF` | 1 px dividers |
| `--hairline-strong` / `--color-hairline-strong` | `0.78 0.012 70` | `#BFB6A1` | Table borders, badge outlines |

The whole neutral family lives within 5° of hue. That is what makes the palette feel curated rather than picked.

#### Accent — Iron Red (single-thread)

| Token | OKLCH | Approx hex | Use |
|---|---|---|---|
| `--iron-red-wash` / `--color-accent-wash` | `0.93 0.030 40` | `#F2DDD2` | Expanded-row left highlight, halo on `high` chain nodes |
| `--iron-red` / `--color-accent` | `0.48 0.135 32` | `#993826` | Links, eyebrow rule, severity dot, focus ring, hero source-mark square |
| `--iron-red-ink` / `--color-accent-ink` | `0.36 0.110 32` | `#6E261A` | Hover / pressed states; small accent text (< 14 px) |

Rules (binding):
- Single-thread accent. Never as a button fill, never as a background swatch behind text larger than 16 px.
- Reserved uses: live-signal dot, link underlines, expanded-row left rule, high-risk badge dot, worsening-delta arrow, eyebrow rule, focus ring, selection.
- For badge labels ≤ 11 px, use `--color-accent-ink` not `--color-accent` (AA contrast).

#### Petrol Ink — alternative (not currently active)

Available in the raw-token layer as `--petrol-wash`, `--petrol`, `--petrol-ink`. To swap globally: change the three `--color-accent*` aliases in the `@theme` block of `globals.css` from `var(--iron-red*)` to `var(--petrol*)`. No component changes needed.

#### Semantic — confidence (analyst-assigned: what we believe)

| Token | OKLCH | Use |
|---|---|---|
| `--color-conf-high` | `0.42 0.060 175` (deep teal) | Multiple independent sources incl. operating evidence |
| `--color-conf-medium` | `0.58 0.110 70` (ochre) | Announced + partial confirmation; also doubles as the "midstream" cluster color on the map and the "medium-risk" node color on the chain |
| `--color-conf-low` | `0.60 0.010 60` (warm gray) | Single source or analyst inference — deliberately recedes |

#### Semantic — evidence status (observable: what we can see)

| Token | OKLCH | Use |
|---|---|---|
| `--color-evidence-none` | `0.78 0.008 70` (muted) | Claim with no observable artifact |
| `--color-evidence-announced` | `0.62 0.110 60` (amber) | Press release, MOU, intent to build |
| `--color-evidence-pilot` | `0.50 0.080 230` (steel blue) | Construction / pre-commercial scale |
| `--color-evidence-commercial` | `0.46 0.075 160` (operating green) | Operating, selling product |
| `--color-evidence-confirmed` | `0.32 0.060 180` (deep teal) | Two or more independent confirmations |

Confidence and evidence are intentionally separate. Confidence is what we believe; evidence is what we can observe. Different epistemics. Do not merge them into a single "trust score".

### 2.3 · Spacing rhythm

Two page rhythms only, exposed as CSS classes:

| Class | Padding (mobile / md / lg) | Use |
|---|---|---|
| `.page-hero` | 80 / 96 / 112 px vertical · 24 / 40 px horizontal | One per route — the H1 surface only |
| `.page-section` | 64 / 72 / 80 px vertical · 24 / 40 px horizontal | Every other section on every page |

Horizontal max-width: `max-w-6xl` (72 rem / 1152 px) on every page wrapper. Routes that need a narrower column declare it locally; the design system does not yet ship a prose variant (see §7 backlog).

### 2.4 · Shape

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 2 px | Badges, tags |
| `--radius-md` | 4 px | Inputs, popovers |
| `--radius-lg` | 6 px | Reserved; used only on hover popovers — sparingly |

Rounded corners > 6 px are out of the system. Cards, callouts, matrix rows, and badges read as right-angled.

### 2.5 · Badge ramp + iconography

The `<Badge>` component (signature unmodified across the redesign) renders a small uppercase pill with a tone prop. Tones used:

| Tone | Visual | Semantic anchor |
|---|---|---|
| `positive` | Green | `commercial-scale`, `funded`, `operational`, `commercial-production`, `independent-confirmation`, `high` confidence |
| `info` | Steel-blue | `explicit`, `pilot`, `secondary-supported` |
| `caution` | Amber/ochre | `announced` (operating), `implicit`, `partially-supported`, `medium` confidence |
| `neutral` | Warm gray | `unverified-lead`, `low` confidence, generic chip |
| `critical` | Iron Red | `none-found`, `none` (operating), `contested` |
| `subtle` | Hairline-bordered transparent | Type tags ("claim type", "source type") |

The Badge component itself was not refactored in this redesign — its underlying tone-to-token mapping should be audited (see §7).

Iconography conventions:

- **Pin / dot** for live-signal indicators (6 × 6 px, accent color, hairline border or none)
- **Hairline rule** (1 px, accent color) prefixing eyebrows — 24 px wide, vertical-centered
- **Square** for source-attribution marks on the hero — 6 × 6 px solid accent, **not** a middot
- **Concern dot ramp** in the chain popover — 3-dot ring/fill pattern (●●● low transferability = high concern, ●●○ medium, ●○○ high transferability = low concern). Inverted from intuition deliberately — labeled "Concern", more dots = more concern, consistent with bar height
- **No emoji.** Period.
- **No drawn imagery in SVG.** Real photography (separation columns, sintering presses, EHS docs) is reserved as a future content track; placeholders are not invented

---

## 3 · Component inventory

Every component built or materially modified across Sessions 1–5.

### 3.1 · `components/SupplyChainFlow.tsx` — Session 2

**What it does.** Static SVG diagram of the 9-stage mine-to-magnet supply chain. Renders both a desktop (horizontal, 1200 × 230 viewBox) and a mobile (vertical, 320 × variable viewBox) variant in the same parent, gated by `md:` breakpoint utilities. Each stage shows: a capability-count chip above, a colored node on a 1 px hairline spine, the stage number + name below, a vertical Iron-Red bar encoding max role-bottleneck severity, and a severity word.

**Where used.** Home page (`app/page.tsx`), section `01 Mine-to-magnet chain`.

**Risk rule** (canonical):
```
any capability with transferability "low"    → risk "high"
else any with transferability "medium"       → risk "medium"
else                                          → risk "low"
```

This is the "clean" rule. Stage 03 (Cracking and Leaching) reads as MEDIUM under this rule. An older card surface had stage 03 as HIGH; if you find a surface still showing the old severity, it's the old surface that's wrong (see §6).

**Bar rule.** Bar height encodes max role severity at the stage: `low` 6 px, `medium` 10 px, `high` 14 px, `very-high` 20 px. Uniform Iron Red fill.

**Companion.** `components/SupplyChainPopover.tsx` — client island that mounts inside the flow component. Listens for pointer-enter / focus on `[data-stage-id]` elements, renders a single absolutely-positioned popover, 150 ms opacity fade, 120 ms close-delay, pointer-enter on the popover itself cancels the close timer, Esc dismisses.

### 3.2 · `components/ProjectMap.tsx` — Session 3

**What it does.** Static SVG world map. Equal-Earth projection. 10 pins encoded by cluster (color) and status tier (size). Pins within 32 viewBox units are spider-legged out from the group's centroid with a hairline tether back to true coordinates. Right of the map on desktop (≥ 900 px), below it on mobile, a legend block in the same visual register as the supply-chain diagram.

**Where used.** Projects page (`app/projects/page.tsx`), section `01 Global footprint`.

**Cluster mapping** (deepest stage reached):
```
upstream    var(--muted-foreground)   warm gray
midstream   var(--conf-medium)        ochre
downstream  var(--accent)             Iron Red
```

**Status tier mapping** (from `operatingEvidence`):
```
announced                    → ring, no fill
construction | commissioning → filled disc
commercial-production | operating | mixed → filled disc + halo
```

**Companion.** `components/ProjectMapPopover.tsx` — mirrors the supply-chain popover's behavior 1:1. Project name, company, site, evidence + confidence chips, current-read sentence, "Read the tracker entry" link to `#${project.id}`.

**Build script.** `scripts/build-basemap.mjs` reads `world-atlas/countries-110m.json` (if `world-atlas` and `topojson-client` are installed as devDeps) and emits `public/maps/world-equal-earth.svg`. Falls back to embedded hand-traced simplified continents if those deps aren't installed — so `node scripts/build-basemap.mjs` is safe to run on any checkout. The component inlines the SVG at server render.

### 3.3 · `components/HeroMetrics.tsx` — Session 4

**What it does.** Four metric cards above the fold on `/`. Big number in display-serif italic at 78 px (scales with viewport). All four cards share a baseline via CSS subgrid. Each card carries five rows: eyebrow → number (+ optional sparkline) → label → source attribution → badge cluster (evidence + confidence). Source attribution uses a 6 × 6 px Iron Red square as the prefix, not a middot.

**Where used.** Home page (`app/page.tsx`).

**Data.** Reads `heroMetrics` from `data/critical-minerals/hero-metrics.ts`. Joins to `claims` (for confidence + evidence) and `sources` (for publisher abbreviation).

**Companion.** `components/Sparkline.tsx` — pure-SVG inline sparkline, 60 × 20 px, 1.25 px Iron Red stroke, muted-foreground dot at the first data point, accent dot at the last. Renders nothing if fewer than 2 history points. No labels, no axis, no tooltip.

### 3.4 · `components/UpdateStrip.tsx` — Session 4

**What it does.** "Recently verified" rail between the hero and the chain on `/`. Pulls 4–6 most recent verified entries from `update-log.ts`, sorted by date descending. Each item: mono date · serif title · mono topic chip. Horizontal row with `overflow-x: auto` on desktop; stacks on mobile. Hides itself entirely if fewer than 4 verified entries exist.

**Where used.** Home page (`app/page.tsx`).

### 3.5 · CSS-only classes added in Session 5

`.page-hero`, `.page-section`, `.section-header*`, `.callout`, `.text-equivalent*` — all in `app/globals.css` §9. These replace ad-hoc Tailwind utility strings on the four secondary routes.

### 3.6 · Components imported but **not** modified in this redesign

- `components/SiteHeader` — used in `app/layout.tsx`
- `components/SectionHeader` — used by `app/page.tsx`'s chain section; replaced inline by local 6-line wrappers on the four secondary routes (see Session 5 handoff §6.1)
- `components/Badge`, `components/FieldLabel`, `components/tones` — used throughout; signatures preserved
- `components/projects/ProjectTracker` — used by `app/projects/page.tsx`; not refactored in this pass

---

## 4 · Data model inventory

Every data file touched or referenced in this redesign.

### 4.1 · `data/critical-minerals/supply-chain-stages.ts`

| Field | Used by |
|---|---|
| `id`, `order`, `name`, `description` | `SupplyChainFlow`, `ProjectMap`'s cluster mapping, methodology, sources page (stage chips) |
| `capabilityIds` | `SupplyChainFlow` (count + popover), text-equivalent table |
| `keyOutputs` | Not currently surfaced — reserved for a future stage-detail surface |

Stage IDs (canonical, ordered): `stage-mining`, `stage-beneficiation`, `stage-cracking-leaching`, `stage-separation-oxides`, `stage-metals-alloys`, `stage-powder-production`, `stage-sintered-magnets`, `stage-component-integration`, `stage-recycling`.

### 4.2 · `data/critical-minerals/capabilities.ts`

| Field | Used by |
|---|---|
| `id`, `name`, `stageIds`, `transferability`, `whyItMatters` | `SupplyChainFlow` (popover "Capabilities" list + transferability glyphs), risk computation |

### 4.3 · `data/critical-minerals/roles.ts`

| Field | Used by |
|---|---|
| `id`, `title`, `stageIds`, `severity` | `SupplyChainFlow` (popover "Role bottlenecks" list, bar height), text-equivalent |
| `roleFamily`, `evidenceStrength` | Not yet surfaced — reserved for a future role-detail surface |

### 4.4 · `data/critical-minerals/projects.ts`

| Field | Used by |
|---|---|
| `id`, `name`, `company`, `geography`, `stageIds`, `currentStatus` | `ProjectMap`, `ProjectTracker`, text-equivalent |
| `operatingEvidence` | `ProjectMap` status tier, `ProjectTracker` |
| `confidence` | `ProjectMap` popover, `ProjectTracker` |

**Pin coordinates** (`lat`, `lon`) are **not** in `projects.ts`. They live in a `PROJECT_COORDS` table inside `components/ProjectMap.tsx`. Adding the field to the data model is a flagged backlog item (§7).

### 4.5 · `data/critical-minerals/hero-metrics.ts` — extended in Session 4

Existing fields preserved. New optional field added:

```ts
type HeroMetricHistoryPoint = { year: number; value: number };
type HeroMetric = {
  /* …existing fields… */
  history?: HeroMetricHistoryPoint[];   // drives the Sparkline
};
```

Populated for one metric today (`metric-us-mining-engineering-undergrads-2023`). Values come directly from the metric's existing `sourceIds`. Do not synthesize history values.

### 4.6 · `data/critical-minerals/update-log.ts` — extended in Session 4

Existing fields preserved. New optional fields added:

```ts
type UpdateLogEntry = {
  /* …existing fields… */
  topic?: string;                   // chip text (≤ 16 chars)
  stageIds?: string[];              // reserved; not rendered today
  status?: "verified" | "draft";    // defaults to "verified"
};
```

### 4.7 · `data/critical-minerals/claims.ts`, `sources.ts`, `applications.ts`

Read but not modified. Field shapes assumed by component code:

- `Claim` carries `id`, `text`, `confidence`, `evidenceStatus`, `claimType`.
- `Source` carries `id`, `title`, `url`, `publisher`, `sourceType`, `confidence`, `datePublished`, `dateAccessed`, optional `geography` / `minerals` / `stages` / `notes`.
- `Application` carries `id`, `inputFamily`, `exposureMechanism`, `evidenceStatus`, `confidence`, `sourceIds`, `claimIds`, `exampleMaterials`, `endUses`, `chinaExportControlRelevance`, `caveat`.

---

## 5 · Decisions made without confirmation (consolidated, all sessions)

Surfaced here for review. Reverse any of these if they don't survive a colleague's read; each is a one-line touch.

### Session 1 (visual identity)

1.1 · Picked **Iron Red** over Petrol Ink for the accent. Petrol Ink remains in the raw-token layer as a one-line swap.
1.2 · Picked **Option A type stack** (Source Serif 4 / Plex Sans / Plex Mono) over Option B (Newsreader / Public Sans / Spline Sans Mono). Stack-swap is documented in `DESIGN_TOKENS.md`.
1.3 · Kept Geist as **transitional fallback** in `--font-sans` / `--font-mono` so nothing 404s while `app/layout.tsx` still loads `next/font/Geist`. Backlog: swap `layout.tsx` to load the new families.

### Session 2 (SupplyChainFlow)

2.1 · Risk rule: **clean transferability rule**, no escalation. Stage 03 reads as MEDIUM; if any other surface shows it as HIGH, that surface is wrong.
2.2 · Bar encodes **max role severity** (not "count of very-high"). Four-step ladder, uniform Iron Red.
2.3 · Concern dot ramp is **inverted relative to intuition** and **labeled "Concern"** in the popover header — more dots = more concern (low transferability ⇒ ●●●).

### Session 3 (ProjectMap)

3.1 · Equal-Earth projection.
3.2 · Cluster ramp: muted-foreground / conf-medium / accent. Upstream recedes by design.
3.3 · Status third tier **redefined** from "independently confirmed" to "operating" — because `projects.ts` has no independent-confirmation flag. Backlog (§7) to add the field.
3.4 · Spider-leg offset (14 viewBox units) with hairline tethers for pins within ~6° of each other.
3.5 · `world-atlas` is a **dev-only optional** dependency. The basemap currently ships from the embedded fallback continents (hand-traced, ~50 vertices each). Adequate at 600–1200 px; not pixel-accurate.
3.6 · Pin coordinates live in `ProjectMap.tsx`, not in `projects.ts`. Backlog to lift.
3.7 · Cluster cut places **powder production and recycling in downstream**. Caremag (separation + recycling) therefore reads as downstream on the map; the popover surfaces the full stage set.

### Session 4 (hero + update strip)

4.1 · Sparkline is single-color (Iron Red) regardless of trend direction. Coloring by direction would imply editorial valuation of "rising" vs "falling".
4.2 · Source line shows publisher abbreviation + year, not source title. Title is one click away on `/sources`.
4.3 · Update strip filters by `status === "verified"` and treats absence as verified (default opt-out for drafts).
4.4 · Update strip uses a `topic` (free-text editorial tag) chip, not a `stageId`. `stageIds` reserved for future entries that touch the chain.
4.5 · Hero copy "Capacity is the right question" **moved from methodology to home hero**. Methodology hero opener was rewritten in Session 5 (§6.3 of that handoff).
4.6 · Update strip foot links to `/methodology`. No `/updates` route yet.

### Session 5 (polish)

5.1 · Local 6-line `SectionHeader` wrapper on each of the four secondary routes — instead of refactoring the shared `components/SectionHeader`. Lets the shared component migrate in a separate PR without breaking these routes.
5.2 · Sources card grid: 1-up until 1280 px (`xl:grid-cols-2`).
5.3 · Methodology hero rewritten ("How this tracker decides what it knows.") because Session 4 promoted its old opener to the home hero.
5.4 · Left-border-accent list pattern replaced everywhere with top-bordered rows (it was flagged as an "AI slop" trope).
5.5 · Applications caveat strip promoted to a `01 Read this first` section with a proper callout block.
5.6 · Sources hero counts use `<strong>` numerals with no middot separator.
5.7 · Print page-breaks happen at `main > section`, not at `<h2>`.
5.8 · Section background alternation (`bg-paper` / `bg-paper-deep`) kept despite the audit flagging it as barely-perceptible. It supplies tertiary rhythm alongside numbered eyebrows + hairline borders.
5.9 · Section heading levels are H1 (page hero) / H2 (section) / H3 (cards + applications input-family titles).

---

## 6 · Flagged future work (everything not yet addressed)

### 6.1 · Data-model gaps

- **`projects.ts` needs `coordinates: { lat: number; lon: number }`.** Currently in `PROJECT_COORDS` table inside `components/ProjectMap.tsx`. One-line schema change to lift. (Session 3 §7.2)
- **`projects.ts` needs `independentConfirmation: boolean`.** Today the map's third pin tier renders as "Operating", not "Independently confirmed", because the data doesn't carry the flag. (Session 3 §7.1)
- **`update-log.ts` needs `verifiedBy: string`.** The "verified" classification is currently implicit. (Session 4 §7.2)
- **`hero-metrics.ts` history series are sparse.** Three of four hero metrics have IEA-source multi-year series that could populate `history`. Out of scope for this redesign. (Session 4 §7.1)
- **`update-log.ts` `stageIds[]` field is unused.** Reserved for future entries that touch the chain; the strip ignores it today.

### 6.2 · Tracker row IDs (Session 3 §7.3, restated in Session 5 §7.2)

The `ProjectMap` popover's "Read the tracker entry" link uses `#${project.id}`. **`components/projects/ProjectTracker.tsx` was not in the upload set**, so I could not verify every row carries `id={project.id}` on its outermost element. The popover link still navigates to `/projects` either way; only the scroll behavior is at risk. First-day task: grep the tracker for `id={project.id}` and add it where missing.

### 6.3 · Component migrations (all Session 5 §7)

- `components/SectionHeader.tsx` should be migrated to the tokenized `.section-header*` classes; then the four routes can drop their local wrappers and re-import the shared component.
- `components/Badge.tsx` tone-to-token mapping should be audited against the new palette. In particular: `positive` should map to a token derived from `--color-evidence-commercial`, not a v0.1 emerald; `caution` should map to `--color-conf-medium`, not a v0.1 amber.
- `app/layout.tsx` still loads `next/font/Geist` for `--font-geist-sans` / `--font-geist-mono`. Swap to load Source Serif 4 + IBM Plex Sans + IBM Plex Mono via `next/font/google`; then remove the `@import url(...)` in `globals.css` §2.

### 6.4 · Methodology page (out of scope this pass)

The methodology page should document the **risk-severity rule** explicitly, with an example. The old horizontal stage cards encoded a different rule (stage 03 = HIGH); the methodology page should call out that the new diagram corrects this.

### 6.5 · Per-stage detail surface

Both the chain diagram and the project map link the reader to in-page expansions, but there's no `/stages/[id]` route yet. The stage's `keyOutputs` field is not surfaced anywhere. Worth considering for V1.

### 6.6 · Mobile design refinements (Session 3 §7.6 / Session 5 §7.7)

- Stage chain on mobile is a vertical column of 9 rows. Acceptable, but loses the "chain" metaphor. Could become a vertical timeline.
- Applications page `<summary>` grid: at 768–900 px the description column is crowded next to the meta chips. Consider stacking earlier.

### 6.7 · Print + screenshot polish

- Add a methodology-version stamp to the footer ("v0.3 · 2026-05-24") that prints in the page footer of every PDF. Reads like a research note, not a website.
- Consider a "what would change this assessment" field on every expandable row — most important credibility move on the site. Out of scope.

### 6.8 · A11y residue

- The map currently sets a single `aria-label` on each pin hit; the popover content is still discovered only on focus. A `aria-describedby` linking the hit to a static description inside the text-equivalent table would let screen-readers preview content without triggering the popover.
- Iron Red on `--paper` at 10–11 px (badge size) is borderline AA. Already mitigated by using `--color-accent-ink` for small text and reserving `--color-accent` for the dot. Verify if a future badge size changes.

---

## 7 · How to extend

### Adding a new initiative, project, or page

**For a new project on the map and in the tracker:**

1. Add the project to `data/critical-minerals/projects.ts`. Required fields: `id` (kebab-case, `project-<company>-<site>` pattern), `name`, `company`, `geography` (prose), `stageIds[]`, `operatingEvidence`, `confidence`, `currentStatus`. The first sentence of `currentStatus` becomes the map popover's "current read" — write it that way.
2. Add the project's primary-site lat/lon to `PROJECT_COORDS` in `components/ProjectMap.tsx`. If `coordinates` ever lands on the data model (§6.1), delete that entry.
3. If the project has independent-confirmation evidence and §6.1 has landed, set the flag. Otherwise the map will render it with the highest currently-available tier.
4. Verify the corresponding tracker row in `components/projects/ProjectTracker.tsx` carries `id={project.id}` on its outermost element so the popover's hash link scrolls correctly (§6.2).

**For a new claim or source:**

1. New sources go into `data/critical-minerals/sources.ts`. `sourceType` must be one of the eight enumerated types — see the methodology page §02 for the hierarchy.
2. New claims go into `data/critical-minerals/claims.ts`, referencing one or more source IDs. Every claim carries a `confidence` and an `evidenceStatus`. The two are different — see methodology §03.
3. If the claim is hero-worthy, also add a metric to `hero-metrics.ts` referencing the claim ID. If the metric has multi-year history available **in the cited source**, populate `history` — never synthesize.

**For a new top-level page:**

1. Add `app/<route>/page.tsx`. Open with the standard `<section class="border-b border-hairline bg-paper">` → `.page-hero` wrapper → page-hero eyebrow + title + lede + optional counts.
2. Every subsequent section uses `<section class="border-b border-hairline bg-paper">` or `bg-paper-deep` (alternating), with a `.page-section` inner wrapper.
3. Every section header is a numbered eyebrow → serif title → optional lede, rendered via the local `SectionHeader` pattern used on the four secondary routes (until §6.3 lands and the shared component is migrated).
4. Set `data-screen-label="<Route name>"` on `<main>` so the comment-anchor system reports the right surface.
5. If the page introduces a new visual-only encoding (map, diagram, chart), it **must** ship a `<details className="text-equivalent">` block beneath it with a table of the same data, so screen readers and emailed PNG recipients get the same content.

### Conventions a future contributor should follow

**Editorial:**
- Confidence is what we believe; evidence is what we can observe. Render them as two distinct chips, never as one trust score.
- One thousand no's for every yes. If a section feels empty, fix the layout, don't pad with filler.
- No invented data. If a metric needs a history series and the source doesn't publish one, leave it out.
- No synthesized scores. Risk, severity, transferability, confidence, evidence are qualitative judgments — numeric ladders imply a precision the data doesn't have.

**Visual:**
- Single-thread accent. Iron Red is for the live signal, the link, the rule, the dot, the focus ring. Never a button fill, never a fill behind text larger than 16 px.
- Serif for headings + ledes only; sans for everything ≤ H3; mono for labels that name a column, field, or status.
- Never mix serif and mono in the same word.
- Avoid the v0.1 zinc utilities entirely. The replacement map is in `SESSION_5_AUDIT.md` §1.
- Avoid left-border-accent list patterns, gradient backgrounds, emoji, and SVG-drawn imagery placeholders.

**Engineering:**
- Server-render by default. One client island per interactive widget, marked `"use client"` and isolated.
- No runtime map / charting / animation libraries. SVG by hand, or skip the feature.
- Static export-friendly. Every page should pre-render to HTML.
- Tokens, not raw colors. If you need a color that isn't in the token system, add it to the raw layer in `globals.css` §1 first, expose it in `@theme` §3, then use it.
- Every new visual-only encoding ships with a text equivalent (§7 last bullet of "Adding a new top-level page").

Open `docs/sessions/SESSION_5_AUDIT.md` and `SESSION_5_HANDOFF.md` for the most recent state of the polish work. Open `docs/DESIGN_TOKENS.md` for the rationale behind the token choices.
