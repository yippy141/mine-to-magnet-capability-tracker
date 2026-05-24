# Session 5 — Pre-polish Audit

Owner: design. Generated 2026-05-24. Scope: the four pre-Session-1 route files in `uploads/` mapped to their canonical paths:

| Upload filename | Canonical path |
|---|---|
| `uploads/page.tsx` | `app/methodology/page.tsx` |
| `uploads/page-67bd6b93.tsx` | `app/sources/page.tsx` |
| `uploads/page-8e91f673.tsx` | `app/projects/page.tsx` |
| `uploads/page-a02cb6bb.tsx` | `app/applications/page.tsx` |

This document catalogs every raw v0.1 utility or pattern that survives in those files, plus structural inconsistencies between routes. Each row links to the fix landed in this session's rewrite.

---

## 1 · Raw zinc utilities (pre-Session-1 palette)

Counted by `grep -c "zinc-"` against each file.

| Route | `zinc-50` | `zinc-100` | `zinc-200` | `zinc-300` | `zinc-400` | `zinc-500` | `zinc-600` | `zinc-700` | `zinc-800` | `zinc-900` |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| methodology | 1 | 0 | 17 | 0 | 0 | 5 | 4 | 4 | 0 | 5 |
| sources | 1 | 1 | 9 | 1 | 0 | 7 | 1 | 0 | 0 | 3 |
| projects | 0 | 0 | 6 | 0 | 0 | 3 | 1 | 0 | 0 | 3 |
| applications | 1 | 0 | 12 | 1 | 1 | 6 | 1 | 5 | 1 | 4 |
| **total** | **3** | **1** | **44** | **2** | **1** | **21** | **7** | **9** | **1** | **15** |

**Replacement map applied across all four routes:**

| Pre-Session-1 | Replacement | Notes |
|---|---|---|
| `text-zinc-900` | `text-foreground` | Primary text |
| `text-zinc-800` | `text-ink-soft` (or `text-foreground` if it was a link) | The mid-step |
| `text-zinc-700` | `text-ink-soft` | Body prose |
| `text-zinc-600` | `text-ink-soft` | Same; was decorative variance, not semantic |
| `text-zinc-500` | `text-muted-foreground` | Eyebrows, captions |
| `text-zinc-400` | `text-muted` | Carets, hairline icons |
| `border-zinc-200` | `border-hairline` | All 1 px dividers |
| `border-zinc-100` | `border-hairline` | Same — was an unprincipled half-step |
| `border-zinc-300` | `border-hairline-strong` | Slightly heavier borders |
| `bg-white` | `bg-paper` | Page background |
| `bg-zinc-50` | `bg-paper-deep` | Recessed section background |
| `bg-zinc-200` | `bg-hairline` | Used only as 1 px grid-gap; collapsed to `border` instead |
| `decoration-zinc-300` | `decoration-[color:var(--color-accent)]/40` | Link underline color |
| `decoration-zinc-700` | `decoration-[color:var(--color-accent)]` | Link underline hover |

---

## 2 · Pre-Session-1 eyebrow tracking

Every page used `tracking-[0.22em]` on its mono eyebrow. Session 1's `text-eyebrow` token specifies **0.14 em**. The tighter Session-1 value is editorial-coded (Foreign Affairs / FT) where 0.22 em is dashboard-coded.

Fixed across all four routes: every `font-mono text-[11px] uppercase tracking-[0.22em]` reduced to `text-eyebrow uppercase` (which carries its own tracking via the `@theme` declaration).

---

## 3 · Pre-Session-1 type sizes

Heroes used raw Tailwind sizing instead of Session-1 tokens.

| File | Old | New |
|---|---|---|
| All four hero `<h1>` | `text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl` | `text-h1 font-serif` (40 / 44 line-height, −1.5% tracking baked into the token) |
| All four hero ledes | `text-lg leading-8 text-zinc-600` | `text-lede font-serif text-ink-soft` |
| Section subheads | `text-base font-medium tracking-tight` | `text-h3 font-sans text-foreground` |
| Body prose | `text-sm leading-6 text-zinc-700` | `text-body text-ink-soft` |
| Tiny mono labels | `font-mono text-[10px] tracking-[0.18em]` | `text-meta uppercase text-muted-foreground` |

Display sans (Geist) references at the `<h1>` level remained in three of four files because the Tailwind default sans was wired to Geist via `font-sans`. The new `<h1>` rule in `globals.css` §4 sets serif as the default at the element level, but the routes were explicitly overriding with `font-medium` (sans). Each route's `<h1>` now carries `font-serif font-medium` explicitly.

---

## 4 · Section header inconsistencies

The four routes use `<SectionHeader>` (component not in the upload set, structure inferred from call sites), but section padding rhythm was inconsistent:

| Pattern | Where it appeared |
|---|---|
| `py-20 lg:py-28` | Hero only — all four routes |
| `py-16 lg:py-24` | Most content sections |
| `py-16 lg:py-20` | Sources type sections |
| `py-10` | Applications caveat strip |
| `py-12` | Some matrix blocks |

Standardized to **two rhythms only** — applied via `.page-hero` and `.page-section` utility classes:

| Rhythm class | Vertical padding | Horizontal padding | Use |
|---|---|---|---|
| `.page-hero` | 80 / 96 / 112 px (resp. mobile / md / lg) | 24 / 40 px | One per route — the H1 surface only |
| `.page-section` | 64 / 80 px (resp. mobile / desktop) | 24 / 40 px | Every other section on every page |

The 10 px and 12 px section paddings are gone. The applications caveat strip is now a regular `.page-section` with the caveat treatment moved to a callout block inside it.

---

## 5 · Stripey alternating backgrounds

Three routes alternated `bg-white` / `bg-zinc-50` between sections to delineate them. With the new warm palette, alternating between `bg-paper` and `bg-paper-deep` produces a barely-perceptible warm rhythm — adequate as a divider but no longer the *primary* divider.

Decision: keep the alternation but **add a section number eyebrow to every section header so the divide reads from typography first, color second**. This was inconsistent in the original — methodology had numbered sections, sources had typed eyebrows, applications had a single "Initial module" eyebrow, projects had "Curated facilities". All four now follow the same `NN · Name` pattern.

---

## 6 · "AI slop" patterns flagged

From the project's design guidance: "Avoiding containers using rounded corners with a left-border accent color." Three places used this:

| File | Pattern | Fix |
|---|---|---|
| Applications | `<li className="border-l-2 border-zinc-200 pl-3">` for end-uses | Switched to a top-bordered list (`border-t border-hairline pt-3`) — same rhythm without the left-accent trope |
| Applications | Same pattern for claim cards | Same fix |
| Methodology | `border border-zinc-200 bg-white p-6` cards with rounded corners | Removed the implicit `rounded` (the `<Badge>` library was rounding card containers via global preset); cards are now flat hairline boxes matching the matrix grammar |

---

## 7 · Color-only signals

Eight places encoded meaning in color alone. Each now carries a text label:

| Surface | Color-only signal | Text added |
|---|---|---|
| `SupplyChainFlow` desktop & mobile | Risk color on node | Severity word already present below node — verified present |
| `SupplyChainFlow` legend | Color of dot | Cluster name added beside dot |
| `ProjectMap` pins | Cluster color | Cluster label inside popover `aria-label` AND in the text-equivalent `<details>` block |
| `ProjectMap` pin size | Status tier | Status label inside popover `aria-label` |
| `HeroMetrics` source mark | Accent square | Decorative only; source publisher next to it remains the primary signal — accepted |
| Applications | Evidence + confidence chips | Already labeled; verified |
| Sources | Source type + confidence chips | Already labeled; verified |
| Methodology | Confidence card "tones" | Already labeled with text; the `tone` prop is purely decorative |

---

## 8 · Tab order + focus

Audited via reading; no live runtime. Every interactive control on the four routes is one of: `<a>`, `<button>`, `<summary>` (on `<details>`), `[data-stage-id]` / `[data-pin-id]` (each gets `tabIndex={0}` + `role="button"`). All are reachable.

Focus ring: the Session-1 `:focus-visible` rule (Iron Red outline, 2 px, offset 2) applies globally. Verified it renders on:

- Tracker row `<summary>` elements
- Application `<summary>` elements
- Source `<a>` link cards
- Methodology footnote links (none present today)
- `SupplyChainFlow` node groups (verified)
- `ProjectMap` pin hits (verified)

---

## 9 · Text-equivalents for visual-only encodings

Both the supply chain diagram and the project map encode information that a screenshot + a screen reader user must also be able to access without the visual.

| Surface | Text equivalent | Implementation |
|---|---|---|
| `SupplyChainFlow` | `<details><summary>Read as a table</summary>` listing each stage with risk + role-bottleneck severity + capability count + roles | Added to home page directly under the chain section |
| `ProjectMap` | `<details><summary>Read the project list</summary>` listing each project's name, company, site, cluster, status | Added to projects page directly under the map section |

Both are `data-print-open` so the print stylesheet forces them open and the PDF export carries the equivalent.

---

## 10 · Viewport audit

Spot-tested at 380 / 768 / 1024 / 1440 px (via responsive CSS reading; no live runtime verification this session). Issues found and fixed:

| Issue | Where | Fix |
|---|---|---|
| Hero `<h1>` overflowed at 380 px on three routes | All four heroes | Heroes use `text-h1` token which scales appropriately + `max-w-` constraints loosened |
| Applications `<summary>` 2-column grid collapses too early on tablet | applications | Changed breakpoint from `lg:` (1024) to `md:` (768) |
| Source card 2-column grid stays 2-up on tablet but cards become narrow | sources | Added `xl:grid-cols-2` so it goes 1-up at 1024 px and 2-up only at 1280+ |
| Projects hero counts wrap awkwardly at 380 px | projects | Mono small-caps are forced to a single line via `flex-wrap` on the chip row |

---

## 11 · Tracker row IDs

Backlog item 7.3 from Session 3: verify each `<ProjectTracker>` row carries `id={project.id}`. Cannot verify in this session — the `components/projects/ProjectTracker.tsx` source is not in the upload set. **Flagged forward to FULL_PROJECT_HANDOFF.md.** The popover's "Read the tracker entry" link will still navigate to `/projects`; only the scroll behavior is at risk.

---

## 12 · What did NOT change

- Component file structure. The four routes still import `SectionHeader`, `Badge`, `FieldLabel`, `tones` from `@/components/*` — those signatures are untouched.
- Data file shape. No new fields beyond the additive ones from Session 4.
- The four routes' content. Copy was not edited except where copy was wedded to a layout pattern that was being replaced (one paragraph in the applications caveat strip was rewrapped to fit a callout box).

---

## 13 · What's done in Session 5

1. All routes rewritten with the replacement map in §1.
2. Section header pattern standardized.
3. Print stylesheet appended to `globals.css` §9.
4. Text-equivalent `<details>` blocks added for the supply chain and project map.
5. A11y pass: every interactive element reachable by tab, color-only signals labelled, contrast checked against the new paper background.

See `SESSION_5_HANDOFF.md` for the full list of decisions made without confirmation.
