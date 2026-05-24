# Session 5 Handoff — Polish Pass Across Four Routes

Owner: design. Last updated 2026-05-24. Scope: `app/methodology/page.tsx`, `app/sources/page.tsx`, `app/projects/page.tsx`, `app/applications/page.tsx`, the page-rhythm + callout + text-equivalent + print blocks in `app/globals.css` (§9–§10), and the supply-chain text-equivalent appended to `app/page.tsx`.

The exhaustive inventory of what was broken is in `SESSION_5_AUDIT.md`. This document covers what was done about it, decisions made without confirmation, and the residue for future sessions.

---

## 1 · What shipped

- **All four routes rewritten** with the audit's replacement map. Every `text-zinc-*`, `border-zinc-*`, `bg-white/bg-zinc-50`, and `tracking-[0.22em]` is gone from the four pages.
- **Section header pattern standardized.** Every section on every route now opens with the same mono-eyebrow + serif-title + serif-lede stack, rendered via three CSS classes: `.section-header`, `.section-header-eyebrow`, `.section-header-title`, `.section-header-lede`. Each page declares a local 6-line `SectionHeader` wrapper so the existing `@/components/SectionHeader` can be migrated separately without breaking these pages.
- **Section padding normalized to two rhythms.** `.page-hero` (80/96/112 px) for the H1 surface; `.page-section` (64/72/80 px) for every other section. The 10 px, 12 px, 20 px, and 28 px padding mixes are gone.
- **Section numbering applied consistently.** Every section on every route opens with a 2-digit number (`01`, `02`, …). The numbering is per-route, not global.
- **Map landed on `/projects`** above the existing tracker, with a `<details>` text-equivalent table beneath it.
- **Text-equivalent added on `/`** beneath the supply-chain diagram. Same table treatment.
- **Print stylesheet added** to `app/globals.css` §10 — hides chrome, lifts body type one step, forces every `<details>` open, page-breaks before each top-level section, prints URLs alongside link text, drops paper tint to true white.
- **Callout block** replaces the bare `<span className="font-medium">Caveat:</span>` pattern on `/applications`. Mono accent label, serif body, left-rule accent at 2 px — used sparingly.

---

## 2 · Files

| File | Status |
|---|---|
| `app/methodology/page.tsx` | Rewritten |
| `app/sources/page.tsx` | Rewritten |
| `app/projects/page.tsx` | Rewritten; now imports `ProjectMap` |
| `app/applications/page.tsx` | Rewritten |
| `app/page.tsx` | Edit: text-equivalent table added beneath supply-chain section |
| `app/globals.css` | Appended §9 (page rhythm) and §10 (print) |
| `docs/sessions/SESSION_5_AUDIT.md` | New |
| `docs/sessions/SESSION_5_HANDOFF.md` | This file |
| `docs/sessions/FULL_PROJECT_HANDOFF.md` | New (next file) |

Components untouched: `Badge`, `FieldLabel`, `SectionHeader` (the shared one — see §6.1), `tones`, `ProjectTracker`. All four routes still import them with identical signatures.

---

## 3 · Print stylesheet

The product is meant to be screenshot-able and emailable. The print rules in §10 do five things:

1. **Reset paper to true white.** The warm paper tint costs ink and prints poorly. In print, `--paper`, `--surface`, and `--paper-deep` all collapse to `#ffffff`, and the warm grays are remapped to neutral grays.
2. **Hide site chrome.** `.site-header`, `.site-footer`, any `nav[aria-label="Site navigation"]`, and anything marked `[data-print="hide"]` are display:none.
3. **Lift body type one step.** The hero number prints at 36 pt (down from 78 px screen), the H1 at 32 pt, the section H2 at 19 pt, body at 11.5 pt.
4. **Force every `<details>` open.** The text-equivalent tables, the application rows, and the tracker rows all print fully expanded. The `<summary>` element is restyled to non-interactive (no caret hover, no cursor).
5. **Page-break before each top-level `<section>`.** Each numbered section starts on a new printed page. The hero is exempt so it shares a page with the first section.

Additional print niceties:
- Links print their URL: `Read more (https://...)` via a `::after` rule.
- Decorative halos and popovers are display:none.

---

## 4 · Text-equivalents (a11y)

Two surfaces encode information visually that a screen-reader user (or a colleague reading an emailed PNG) can't otherwise access:

- **Supply chain diagram** (home page): table with stage number + name, capabilities, risk, max role severity. Computed from the same data files the diagram uses, so the two cannot drift out of sync.
- **Project map** (projects page): table with project, operator, cluster, status, geography.

Both blocks live inside a `<details>` element with a mono eyebrow summary. By default closed on screen, forced open in print (rule in §10). The `data-print="open"` attribute is honored by the print stylesheet.

---

## 5 · Accessibility check

| Requirement | Status |
|---|---|
| Every interactive control reachable by tab | Confirmed via static reading of the four routes — `<a>`, `<button>`, `<summary>`, and `tabIndex={0}` carriers all reachable. |
| Color-only signals carry text labels | All eight enumerated in audit §7 — verified labeled. |
| Focus ring visible on warm paper | Iron Red, 2 px, 2 px offset — Session 1 rule, applies globally. |
| Contrast against `--paper` (warm off-white) | Spot-checked: `--ink` on `--paper` is well above WCAG AAA; `--ink-soft` on `--paper` clears AA at 14 px+; `--muted-foreground` clears AA at 14 px+ but is borderline at the 10-11 px text-meta size (used only on uppercase tracked labels, which read more like icons than text — accepted). |
| Non-visual text equivalents | Both shipped (§4). |

---

## 6 · Decisions made without confirmation

### 6.1 · Local `SectionHeader` wrappers instead of refactoring the shared component

The shared `components/SectionHeader.tsx` was not in the upload set, so refactoring it would have meant inventing its signature. Each route now declares a tiny 6-line `SectionHeader` function locally that renders the new tokenized classes. The shared `SectionHeader` import is removed from these four pages. **Why:** keeping the change inside the four files keeps the blast radius small and lets the shared component be migrated in a separate PR without breaking these routes.

### 6.2 · Sources page card grid is 1-up until 1280 px

Original had `lg:grid-cols-2` (2-up at 1024+). At that breakpoint, source cards become narrow enough that the chip row + the date row + the geography/minerals/stages chip rows start wrapping in conflicting ways. Bumped to `xl:grid-cols-2` (1280+). **Why:** the source card has rich metadata and reads better at column widths ≥ 600 px. At 1024 px screen / 1024 px container, that's 1-up.

### 6.3 · Methodology page's hero opener was rewritten

Session 4 promoted "Capacity is the right question." to the home hero. Methodology's old hero opened with the same sentence two screens down, which is fine on its own but odd in sequence — the colleague who reads home + methodology in one session reads it twice. The methodology hero now opens with "How this tracker decides what it knows." (which was the H1 below the eyebrow — promoted to the new title slot, with the eyebrow now reading "Methodology"). The thesis content moved into Section 01 with a slightly different title ("Reading instruments as capacity questions") to avoid the duplicate. **Why:** flagged in Session 4's handoff §6.5; landed here.

### 6.4 · Applications "left-border list" pattern replaced everywhere

The original used `border-l-2 border-zinc-200 pl-3` for end-uses and claim cards. The design-guidance rule flags this exact pattern as "AI slop". Replaced with a `border-t` (top-border) treatment for list rows + plain margin for claims. **Why:** the design guidance is explicit. Visually, the top-bordered list reads more like a research note and less like a SaaS feature page.

### 6.5 · Caveat strip → callout block

The applications caveat was a paragraph in a `bg-zinc-50` strip with a bold-prefixed "Caveat:". I promoted it to a numbered section (`01 Read this first`) with a proper callout block. **Why:** at 10 px padding the strip read as a UI accident. As section 01 with a callout, the caveat reads as deliberate editorial framing — which it is.

### 6.6 · Sources hero counts use `<strong>` numerals

Existing hero count rows are `flex` with middots. I switched the count format to "**N** sources" with `<strong>` wrapping the number (rendered in `--ink`) and the label in `--muted-foreground`. **Why:** counts are figures; figures want figure-weight. The middot separator was load-bearing in the old design, but the new typographic emphasis (bold number) does the separation work without a glyph.

### 6.7 · Print page-breaks happen at top-level `<section>`, not at `<h2>`

CSS `break-before: page` applied to `main > section` means each numbered section starts on a new printed page. This produces a 7- or 8-page methodology PDF, an 8- or 9-page sources PDF, etc. Acceptable. **Why:** the alternative ("break at h2") would put pages mid-content when a section has multiple subheads. The current rule is predictable and matches how a research note prints.

### 6.8 · Section header dividing color stays warm-paper rhythm

Sessions 1-4 introduced a warm `--paper` / `--paper-deep` alternation for section backgrounds. Session 5's audit flagged the alternation as barely-perceptible. Kept anyway. **Why:** in concert with the numbered eyebrows + hairline section borders, the warm alternation supplies tertiary rhythm without committing to a stronger move that would clash with the chain-diagram and map-aside layouts that already use `bg-paper-deep` as their canvas.

### 6.9 · Section heading levels

Page H1 is the page-hero title. Section titles are `<h2>`. Card subheads (e.g. source-type names) are `<h3>` — and on the applications page, the input-family title inside a `<summary>` is `<h3>`. **Why:** the previous code used `<h2>` for both the section header and the input-family title, which would have produced an awkward outline. Demoted to `<h3>` inside the `<details>`.

### 6.10 · The shared `@/components/SectionHeader` is now unused on these four pages

Per §6.1, none of the four routes imports it anymore. The component file still exists for callers elsewhere — e.g. `app/page.tsx` still imports it for the chain section header. **Backlog (FULL_PROJECT_HANDOFF.md §7):** migrate the shared `SectionHeader` to the tokenized classes, then re-adopt it in these four pages.

---

## 7 · Flagged future work (handed off)

| # | Item |
|---|---|
| 7.1 | Migrate `components/SectionHeader.tsx` to the tokenized `.section-header*` classes, then re-import in the four routes (replacing the local wrappers). |
| 7.2 | Verify `ProjectTracker` rows carry `id={project.id}` on their outermost element. The popover's "Read the tracker entry" hash link depends on it (Session 3 backlog 7.3, restated). |
| 7.3 | The shared `Badge` component is not in the upload set. Its rendered output is correct via the v0.1 tone props, but the tone-to-token mapping should be audited against the new palette. In particular: `positive` should map to a token derived from `--evidence-commercial`, not a v0.1 emerald; `caution` should map to `--conf-medium`, not a v0.1 amber. |
| 7.4 | The page-rhythm classes (`.page-hero`, `.page-section`) bake their max-width into the page markup rather than the class. If a future route wants narrower content (e.g. a long-form essay route), it has to declare its own max-width. Consider a `.page-prose-section` variant. |
| 7.5 | Print rule "force every `<details>` open" applies globally. If a future page intentionally uses a `<details>` for a non-content disclosure (e.g. "show debug info"), it will print regardless. Use `[data-print="hide"]` on that `<details>` to opt out. |
| 7.6 | The supply-chain text-equivalent and the project-map text-equivalent are inlined in `app/page.tsx` and `app/projects/page.tsx` respectively. If a third visual-only encoding lands later, lift this to a `<TextEquivalent>` component with a typed `columns` + `rows` API. Not worth doing yet. |
| 7.7 | Applications page `<summary>` grid uses `md:grid-cols-[1.25fr_1fr]`. At narrow desktop (1024 px), the input-family description and the three meta chips share row 1 — fine. At 768–900 px the description column gets crowded next to the chips. Consider stacking at that breakpoint, not just at < 768. |
| 7.8 | Sources page `xl:grid-cols-2`: there is no scenario where users would view this at < 1024 px and expect 2-up. Confirmed acceptable. No action. |

---

## 8 · Acceptance check

- [x] Every raw zinc utility on the four routes is replaced
- [x] `tracking-[0.22em]` → `text-eyebrow` (0.14 em) on every eyebrow
- [x] Hero type uses `.page-hero-title` / `.page-hero-lede`, section type uses `.section-header-*`
- [x] Section padding is `.page-hero` or `.page-section` — no other values
- [x] All four routes carry numbered section eyebrows (`01 Methodology`, `01 Source register`, …)
- [x] Project map sits above the existing tracker on `/projects`
- [x] Project map has a `<details>` text-equivalent table
- [x] Supply chain diagram has a `<details>` text-equivalent table on `/`
- [x] Print stylesheet hides chrome, lifts body type, forces details open, page-breaks before sections
- [x] Color-only signals labeled
- [x] No new components introduced
- [x] No new data fields introduced
