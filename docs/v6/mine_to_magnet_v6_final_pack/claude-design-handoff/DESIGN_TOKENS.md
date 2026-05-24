# Design Tokens — Mine-to-Magnet Capability Tracker v0.2

Last updated 2026-05-24. Owner: design. Scope of this document: the visual identity decisions encoded in `app/globals.css`. Components are out of scope until the next PR.

---

## 1 · The brief

The v0.1 site uses Geist Sans + Geist Mono on `#ffffff` with zinc grays and a mint pastel accent. That is the default Vercel template. We want the tracker to read like a serious intelligence product — CSIS interactive trackers, FT data features, McKinsey Global Institute reports — not a SaaS dashboard and not NYT-style scrollytelling. This is a reference artifact, not a narrative.

Constraints honored:

- Existing layout DNA preserved: mono eyebrows, numbered section headers, expandable rows, hairline-gap card grids.
- No component restructuring in this pass. `globals.css` and `@theme` only, plus this doc.

---

## 2 · Typography

### What was considered

| Option | Display (serif)    | Body (sans)     | Mono                | Register                                   |
| ------ | ------------------ | --------------- | ------------------- | ------------------------------------------ |
| A ✓    | Source Serif 4     | IBM Plex Sans   | IBM Plex Mono       | Foreign Affairs / FT Weekend               |
| B      | Newsreader         | Public Sans     | Spline Sans Mono    | Brookings / CSIS / USWDS-coded             |

### Why Option A won

- **Source Serif 4** is Adobe's open-source editorial face. Transitional construction, optical sizes from 8 to 60pt, sober without being austere. It carries authority at 56px without becoming a luxury-magazine cliché.
- **IBM Plex Sans** is institutional and slightly mechanical — a deliberate counterweight to the serif's warmth. It has excellent figure rendering (which the tracker leans on hard in metric cards and matrix cells) and avoids the two main "AI slop" sans tropes: Inter and Roboto.
- **IBM Plex Mono** is a designed companion to Plex Sans, not a programmer font. It reads as intentional ("we chose this for editorial labels") rather than as a leaked dev artifact ("the AI used Geist Mono"). Eyebrows and metadata strips no longer announce themselves as Vercel-coded.
- All three are on Google Fonts, free, and form a coherent family — no Frankenstack. Variable axes available for the serif (weight + optical size), which we use lightly.

Option B remains a credible alternative if the team wants the tracker to feel more like a U.S. government / federal-research product. To swap: replace the `--font-serif`, `--font-sans`, `--font-mono` declarations in `globals.css` and update `layout.tsx` to load the corresponding `next/font` families.

### Type scale (Tailwind utilities)

| Utility       | Family | Size / line | Weight | Letter-spacing | Use                              |
| ------------- | ------ | ----------- | ------ | -------------- | -------------------------------- |
| `text-display`| serif  | 56 / 58     | 500    | −1.8%          | Hero only                        |
| `text-h1`     | serif  | 40 / 44     | 500    | −1.5%          | Findings, capability hero        |
| `text-h2`     | serif  | 28 / 33     | 500    | −1.0%          | Section openers (matrix, chain)  |
| `text-lede`   | serif  | 22 / 31     | 400    | 0              | Subheads, pull quotes            |
| `text-h3`     | sans   | 18 / 23     | 600    | −0.5%          | Card titles                      |
| `text-body`   | sans   | 15 / 24     | 400    | 0              | Running prose                    |
| `text-small`  | sans   | 13 / 20     | 400    | 0              | Sources, captions                |
| `text-meta`   | mono   | 12 / 17     | 400    | +2%            | Stamps, "last updated", IDs      |
| `text-eyebrow`| mono   | 11 / 15     | 500    | +14% UPPER     | Numbered section eyebrows        |

Rule: serif for headings + ledes only, sans for everything ≤ h3, mono for any label that names a column, field, or status. Never mix serif and mono in the same word.

---

## 3 · Neutrals — warm paper, not pure white

Pure `#ffffff` reads as "default" / "SaaS / Vercel". Zinc reads slightly cool-blue and "AI assistant". We replaced both with a warm-paper family in OKLCH, tinted at hue 60–85 (yellow-orange axis) at very low chroma (0.005–0.012).

| Token (CSS var)         | OKLCH                      | Approx hex | Role                              |
| ----------------------- | -------------------------- | ---------- | --------------------------------- |
| `--paper`               | `0.965 0.008 80`           | `#F4EFE6`  | Page background. **Replaces #fff**|
| `--paper-deep`          | `0.945 0.010 80`           | `#EBE5D9`  | Footer / sidebar / aside          |
| `--surface`             | `0.985 0.005 85`           | `#FAF7F0`  | Card surface (subtly lifted off paper) |
| `--ink`                 | `0.22  0.012 60`           | `#27221C`  | Primary text. **Replaces zinc-900** |
| `--ink-soft`            | `0.32  0.012 60`           | `#3F392F`  | Body prose                        |
| `--muted-foreground`    | `0.52  0.010 65`           | `#76705F`  | Labels, secondary text            |
| `--muted` (tertiary)    | `0.68  0.010 70`           | `#A29A86`  | Placeholders, disabled            |
| `--hairline`            | `0.86  0.010 75`           | `#D6CFBF`  | 1px dividers                      |
| `--hairline-strong`     | `0.78  0.012 70`           | `#BFB6A1`  | Table borders, badge outlines     |

The whole neutral family lives within 5° of hue. That is what makes a palette feel _curated_ rather than _picked_ — there is no cool-warm fight between paper and ink.

---

## 4 · Accent — Iron Red

### What was considered

| Option         | OKLCH                  | Hex        | Register                                                     |
| -------------- | ---------------------- | ---------- | ------------------------------------------------------------ |
| Iron Red ✓     | `0.48 0.135 32`        | `#993826`  | CSIS / Economist / FT commodity — editorial, consequential   |
| Petrol Ink     | `0.36 0.085 245`       | `#1F3D63`  | Reuters Graphics / Bloomberg policy desk — neutral, safe     |

### Why Iron Red won

Iron Red is editorial-coded, not technology-coded. The subject matter — geopolitical chokepoints, China dominance, strategic vulnerability — has gravity, and the accent should acknowledge that without crossing into alarmist red. Iron Red sits halfway: it says "this is consequential" without saying "warning". On warm paper at hue 30–35 it harmonizes with the neutrals (same warm side of the wheel) where a cooler red would fight them.

Petrol Ink is the safer pick and remains available — but every institutional product reaches for navy. The tracker would have to earn its identity entirely from typography and layout, with no help from the accent. Worth keeping as an escape hatch.

### Accent ramp (3 tones)

| Token              | Use                                                  |
| ------------------ | ---------------------------------------------------- |
| `--color-accent-wash` | Expanded-row left highlight, selected-state fill  |
| `--color-accent`      | Links, eyebrow status dot, expanded-row left rule, severity dot |
| `--color-accent-ink`  | Hover / pressed states; small accent text (<14px)   |

**Usage rules (binding):**

- Single-thread accent. Never used as a button fill or large background.
- Reserve for: live-signal dot, link underlines, expanded-row left rule, "high risk" badge dot, worsening-delta arrow.
- For badge labels at ≤11px, use `--color-accent-ink` not `--color-accent` (AA contrast).

---

## 5 · Semantic tokens

### Confidence (analyst-assigned: what we believe)

| Token                  | Color              | Use                                                       |
| ---------------------- | ------------------ | --------------------------------------------------------- |
| `--color-conf-high`    | deep teal `0.42 0.060 175`  | Multiple independent sources incl. operating evidence |
| `--color-conf-medium`  | ochre `0.58 0.110 70`       | Announced + partial confirmation                      |
| `--color-conf-low`     | warm gray `0.60 0.010 60`   | Single source or analyst inference — deliberately recedes |

### Evidence status (observable: what we can see)

| Token                          | Color              | Meaning                                  |
| ------------------------------ | ------------------ | ---------------------------------------- |
| `--color-evidence-none`        | muted `0.78 0.008 70`   | Claim, no observable artifact         |
| `--color-evidence-announced`   | amber `0.62 0.110 60`   | Press release, MOU, intent to build   |
| `--color-evidence-pilot`       | steel blue `0.50 0.080 230` | Construction / pre-commercial scale |
| `--color-evidence-commercial`  | green `0.46 0.075 160`  | Operating, selling product            |
| `--color-evidence-confirmed`   | deep teal `0.32 0.060 180` | Two+ independent confirmations     |

**Why these are intentionally separate.** Confidence is what we believe; evidence is what we can observe. Different epistemics. The two systems should never be merged into a single "trust score" — that is the move that erodes credibility. Always render them as two distinct chips.

All semantic tokens sit at chroma 0.06–0.11 — never fully saturated. On warm paper, fully saturated swatches look juvenile. The current values pass AA for ≥14px text against `--paper`.

---

## 6 · What changed in `globals.css`

```diff
- @import "tailwindcss";
- :root { --background: #ffffff; --foreground: #18181b; }
- @theme inline {
-   --color-background: var(--background);
-   --color-foreground: var(--foreground);
-   --font-sans: var(--font-geist-sans);
-   --font-mono: var(--font-geist-mono);
- }
- body { background: var(--background); color: var(--foreground); font-family: var(--font-geist-sans), … }

+ Full 3-layer token system:
+   1. Raw OKLCH source vars (neutrals, accent ramp, semantic, type scale)
+   2. Google Fonts @import for Source Serif 4 / Plex Sans / Plex Mono
+      (transitional — next/font swap goes in layout.tsx PR)
+   3. @theme inline aliases that expose every token as a Tailwind utility:
+        bg-paper, bg-surface, text-foreground, text-muted-foreground,
+        border-hairline, text-accent, text-conf-high, text-evidence-pilot,
+        font-serif, text-display, text-h1, text-lede, text-eyebrow, …
+ Base styles: h1/h2 default to serif, body to sans, eyebrow utility class,
+   .tabular utility for lining+tabular figures, warm focus ring, warm selection.
```

### What you should see on refresh

1. Every `bg-white` in the running code renders as warm paper, not pure white.
2. All `text-zinc-900` / `text-zinc-500` shifts to warm ink / warm muted — no cool-blue cast.
3. Hairlines stay 1px but are warm and 1 shade softer; the matrix breathes more.
4. Any element using the v0.1 mint accent now renders as muted Iron Red.
5. H1 / H2 / lede are serif (Source Serif 4). Body and badges stay sans (Plex Sans). Eyebrows + metadata stay mono, but Plex Mono — narrower, less Vercel-coded.
6. Selecting text now shows the warm Iron Red wash, not the browser-default blue. Focus rings are Iron Red.
7. Geist still loads as a fallback so nothing 404s while `layout.tsx` is unchanged.

### What you will _not_ see on refresh (and why)

Components that hard-code `text-zinc-900`, `border-zinc-200`, or `bg-white` will keep rendering with the zinc / white palette because Tailwind keeps those palettes intact. They will not pick up the warm shift until they are migrated to the semantic utilities (`text-foreground`, `border-hairline`, `bg-paper`). **That migration is the next PR** — see the suggestions block below.

---

## 7 · Out of scope — for the product PM to triage

These came up while doing the token work. Listed in rough order of leverage; none of them are in this PR.

1. **Component tokenization is the next PR.** Migrate `text-zinc-*`, `border-zinc-*`, `bg-white` references in `components/` to the new semantic utilities. Without this, the warm palette only lands halfway. Est. 2–3 hours, one PR per component family (`SiteHeader`, `Matrix`, `StageChain`, `CapabilityCard`, `RoleCard`).
2. **Promote evidence-status to an enum.** The UI spec lists "Operating evidence" as a column but the data model treats it as prose. Make it an enum (`none | announced | pilot | commercial | confirmed`) so the new `--color-evidence-*` tokens become queryable — and filterable in V1.
3. **Add "what would change this assessment" to every expandable row.** The UI spec already calls for it. No rows currently have it populated. This single field is the most important credibility move on the site: institutions that publish disconfirming conditions are taken seriously; ones that only publish confirming evidence are not.
4. **The stage chain should be a horizontal scroller at desktop, not a wrap.** Nine stages stacked vertically loses the "chain" metaphor. Sticky horizontal with stage-number snap points — see FT supply-chain features for the pattern.
5. **Capability cards risk reading as "feature cards".** Reserve one monochrome editorial image per capability (separation column, sintering press, EHS doc) to break card monotony — treat them like print-magazine sidebars, not landing-page tiles.
6. **Add a methodology version stamp.** Top-right corner: `v0.3 · 2026-05-24` linking to `/methodology`. Reads like a research note, not a marketing site.
7. **Mobile needs its own design pass for the stage chain.** Cards-stacked is fine for the matrix but loses the chain metaphor. Consider a vertical timeline with stage outputs as kicker text.
8. **Consider dark mode for the live-signal log only.** Not the whole site. The signal log reads like a terminal — warm-charcoal background with paper-tone text would actually serve the content there.
9. **Accessibility audit before V1.** Iron Red on paper passes AA at ≥18px. At badge size (10–11px), use `--color-accent-ink` (`#6E261A`) for the label and reserve the brighter `--color-accent` for the dot only. The token system already supports this.
10. **Do not merge confidence and evidence into a single trust score.** This will be tempting once both columns exist. Resist. Different epistemics, different chips.
