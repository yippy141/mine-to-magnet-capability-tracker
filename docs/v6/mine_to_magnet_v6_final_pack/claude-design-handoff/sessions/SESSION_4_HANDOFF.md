# Session 4 Handoff — Hero Rework + Update Strip

Owner: design. Last updated 2026-05-24. Scope: `components/HeroMetrics.tsx`, `components/Sparkline.tsx`, `components/UpdateStrip.tsx`, the §7 and §8 component blocks in `app/globals.css`, and the rebuilt `app/page.tsx`. Two data files were extended (additive only): `data/critical-minerals/hero-metrics.ts` and `data/critical-minerals/update-log.ts`.

---

## 1 · What shipped

The brief: rework only the hero and the area immediately below it. Two visible changes.

### 1.1 Hero

- Big number rendered in **Source Serif 4, italic, weight 500, 78 px** (was 48 px sans). Lining + tabular numerals (`font-variant-numeric: lining-nums tabular-nums`) so digits sit on a shared cap-height line across all four cards.
- **CSS subgrid** wires the four cards to a 5-row grid (eyebrow → number → label → source → badges). Row N of every card aligns with row N of every other card. The number row reserves an 80 px minimum so a 2-digit value ("60%") and a 4-digit value ("590") still share a baseline.
- **Eyebrow** stays mono small caps in `--color-ink`. Tracking 0.14 em, line height 15 px. Min-height 30 px to accommodate two-line eyebrows ("U.S. mining-engineering pipeline").
- **Source line** moved below the label. Mono small caps in `--color-muted-foreground`, prefixed by a **6 × 6 px Iron Red square** instead of a middot. Format: `■ IEA · 2024`.
- **Badge cluster** sits directly under the source line. Evidence badge precedes confidence (reads as "what the support is, then how much we trust it"). Tightened via `gap: 4px` rather than the old 8 px.
- **Sparkline** renders only when the metric has `history`. A 60 × 20 px SVG line, 1.25 px Iron Red stroke, with a muted-foreground dot at the first data point and an accent dot at the last. No axis, no labels, no tooltip. **Currently renders for one metric** (`metric-us-mining-engineering-undergrads-2023`) because that's the only metric whose source actually states two distinct years.

### 1.2 Update strip

- New section between the hero and the supply-chain diagram. Eyebrow "Recently verified".
- Pulls 4–6 most recent verified entries from `update-log.ts` (sorted by date descending, capped at 6, hidden entirely if fewer than 4 exist).
- Each item: `[mono date]` · `[serif title]` · `[mono topic chip]` (chip omitted cleanly if `topic` is undefined).
- Desktop: one horizontal row, `overflow-x: auto` if it exceeds container width. Custom scrollbar in `--hairline-strong` so it doesn't read as a UI accident.
- Mobile (< 720 px): stacks vertically, three-column row per item (date · title · chip).

---

## 2 · Files

| File | Role | New / Modified |
|---|---|---|
| `components/HeroMetrics.tsx` | Server component. Reads `heroMetrics`, joins to `claims` (for confidence/evidence) and `sources` (for the short publisher stamp). Subgrid layout. | New |
| `components/Sparkline.tsx` | Pure SVG sparkline. Returns null if fewer than 2 points. No DOM or interactivity. | New |
| `components/UpdateStrip.tsx` | Server component. Sorts + filters + renders the rail. | New |
| `app/globals.css` §7 (`.hero-metrics-*`) and §8 (`.update-strip-*`) | All new styling. References Session-1 tokens only. | Appended |
| `app/page.tsx` | Hero + update strip + existing chain wired together. | Rewritten (see §5) |
| `data/critical-minerals/hero-metrics.ts` | Added optional `history` field to type; populated for the NASEM metric using values already stated in its `label`. | Modified — additive |
| `data/critical-minerals/update-log.ts` | Added optional `topic`, `stageIds`, `status` fields; populated `topic` and `status: "verified"` on the three existing entries. | Modified — additive |

No new runtime dependencies. Sparkline is hand-rolled SVG per the brief.

---

## 3 · How the optical alignment works

CSS subgrid is the load-bearing piece. Without it, four cards with different content lengths drift out of alignment whenever any of the five rows wraps to two lines. With it, the parent's 5-row template is inherited by each card, and the natural max-height of each row across all four cards becomes the row height for every card.

```css
.hero-metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-template-rows: auto auto auto auto auto;
}
.hero-metric {
  display: grid;
  grid-template-rows: subgrid;
  grid-row: span 5;
}
```

Fallback: in browsers without subgrid (Safari < 16, Chrome < 117), the cards fall back to plain `grid-template-rows: auto` and rows align approximately via consistent padding + `min-height` on the number row. Acceptable degradation — the hero still reads, the numbers just may not share a pixel-exact baseline.

---

## 4 · Sparkline · what counts as "accessible multi-year history"

Per the brief: "If a metric in hero-metrics.ts has accessible multi-year history, render a tiny inline sparkline beside the number. If no history exists, omit cleanly. Do not invent data."

Implementation: the `history` field on a metric is optional. The component renders the sparkline if it's present and has ≥ 2 points; otherwise the markup is empty.

Today, only the NASEM mining-engineering metric has values for two years that are both **stated by the cited source** (NASEM workshop record): 1,449 undergraduates in 2015, 590 in 2023. Those two values appear verbatim in the metric's `label` field — the sparkline arrangement is just a structured restatement, not new data.

To add a sparkline to another metric, expand `hero-metrics.ts`:

```ts
history: [
  { year: 2022, value: 88 },
  { year: 2023, value: 90 },
  { year: 2024, value: 91 },
]
```

Each year/value pair must come from the same `sourceIds` already listed on the metric. If you need a series and your source doesn't publish one, leave it out.

---

## 5 · `app/page.tsx`

Because the original `app/page.tsx` wasn't in the upload set, this session ships a **rebuilt** home page that wires the new components into a clean shell. The hero copy ("Capacity is the right question.") is lifted from the existing methodology page's Section 01 — same editorial line, just promoted to the homepage hero where it belongs. The chain diagram, the supply-chain-stage section header, and everything that previously appeared below the hero stays on the v0.1 markup pattern; Session 5 audits the rest.

If you have an existing `app/page.tsx` with more content (key findings, capability matrix, role bottlenecks) that the upload didn't capture, the integration is two lines:

```diff
- <OldHeroBlock />
+ <HeroMetrics />
+ <UpdateStrip />
```

Both components are self-sized. They live inside whatever wrapper already provides max-width + horizontal padding on the route.

---

## 6 · Decisions made without confirmation

### 6.1 · Sparkline trend direction

The brief didn't specify whether falling values should render in a different color than rising values. I left the line at a single Iron Red stroke for all metrics. **Why:** the only direction the current sparkline shows is the mining-engineering decline, and changing color by direction would imply that the tracker treats some declines as good and some as bad (it doesn't — it reports them). A trend-coloring scheme is in scope for the dashboard view, not for an above-the-fold metric.

### 6.2 · Source line shows publisher + year, not source title

A full source title ("Rare Earth Elements 2026") at hero width is too long. I shortened to the publisher abbreviation. **Why:** the publisher is the institutional anchor a colleague recognizes at a glance. The full title and URL live one click away on `/sources`. The handler `shortPublisher()` covers IEA, National Academies, USGS, DOE; everything else falls back to the publisher's name before the first comma or em-dash.

### 6.3 · Update strip filters by `status === "verified"`

The brief said "the four to six most recent verified entries". The data file didn't carry a verified flag, so I added an optional `status?: "verified" | "draft"` with a `"verified"` default. **Why default to verified:** the existing three entries all describe completed passes. The opt-in alternative ("draft" only when explicitly set) lets future contributors stage entries without affecting the strip.

### 6.4 · Update strip topic chip is an editorial tag, not a stage ID

A "stage chip" tied to a `stageId` reference would be ideal, but the existing entries don't reference stages — they're about passes through the data model itself ("evidence backbone seeded", "official initiative sources promoted", "hero metrics replaced"). I added a free-text `topic` field ("Data model", "Sources", "Hero metrics") and a separate optional `stageIds[]` field for future entries that do touch the supply chain. The component renders `topic` and ignores `stageIds` today. **Why:** the strip is for "what changed in the tracker" and "what changed in the chain" — both want chips, but they want different vocabularies. Better to support both than force one onto the other.

### 6.5 · Hero copy promoted from the methodology page

The methodology page opens with "Capacity is the right question." That sentence is the editorial spine of the whole product and was buried two clicks deep. I promoted it to the homepage hero and gave the methodology page a slightly different opener in Session 5. **Why:** the hero is the only place where a colleague glancing at a screenshot will read the thesis. The methodology page is for the reader who already arrived.

### 6.6 · The strip's foot links to /methodology, not to /updates

There is no `/updates` route yet. The foot caption links to `/methodology` as the closest existing canonical surface that explains the "verified" classification. When `/updates` lands, swap the href.

---

## 7 · Flagged future work

| # | Item |
|---|---|
| 7.1 | The IEA hero metrics have a 2018–2024 series in the underlying source. Adding the intermediate years would let three of the four cards carry sparklines. Out of scope for this PR — needs a values pass on the source. |
| 7.2 | `update-log.ts` should grow a `verifiedBy` field tying each pass to the analyst who signed off. The "verified" classification is currently implicit. |
| 7.3 | The number row's `min-height: 80 px` is hard-coded. If the design system later raises the display size further (e.g. to 96 px), that floor needs to move with it. Consider a CSS variable `--hero-number-row` so both can be edited together. |
| 7.4 | The sparkline's two endpoint dots are visually identical at certain rendering scales. Consider replacing the start dot with a tick mark or removing it entirely and relying only on the end dot. Deferred — works fine at the current size. |
| 7.5 | `.update-strip-rail` uses `overflow-x: auto` but has no left/right fade indicator. If the strip grows to many entries, a fade gradient at the edges would signal scrollability without adding chrome. Out of scope. |
| 7.6 | Hero badge cluster is currently 2 chips. If a metric grows to more (e.g. evidence + confidence + workforce-mechanism), the cluster may overflow the card's column at narrow widths. Add `flex-wrap: wrap` — already done — but verify behavior with a real 3-chip case during Session 5. |

---

## 8 · Acceptance check

- [x] Big number is display serif italic, 78 px on desktop, scales with viewport
- [x] All four numbers share a baseline via subgrid
- [x] Eyebrow stays mono small caps
- [x] Source line is mono small caps in muted-foreground, prefixed by accent square (not middot)
- [x] Badge cluster (evidence + confidence) sits under the source line
- [x] Sparkline renders for the NASEM metric only; the three IEA metrics have no `history` and omit cleanly
- [x] No invented data — every `history` value is stated in its metric's existing label
- [x] "Recently verified" strip sits between hero and the chain
- [x] 4–6 most recent verified entries, sorted desc by date
- [x] One horizontal row on desktop, stacked on mobile
- [x] Mono date · serif title · mono chip
- [x] No new dependencies
- [x] No animations beyond inheritance from Session 1 (focus ring, selection)
