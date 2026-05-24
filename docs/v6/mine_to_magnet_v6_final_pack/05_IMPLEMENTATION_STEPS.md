# V6 Final Implementation Steps for a Novice

Work in small commits. Do not ask Claude Code to do the whole V6 at once.

## Pass 0 — Repository sanity check

This is critical because the uploaded artifacts appear to diverge: the repomix still shows old V0 copy and limited nav, while the Claude Design zip contains newer design components.

Run:

```bash
git status
git branch --show-current
git log --oneline -8
npm run validate-data
npm run build
npm run lint
```

Then run:

```bash
grep -R "V0 · 2026-05-11\|Static V0\|pending primary\|#pending-citation\|Primary page URL to be confirmed" app components data docs || true
grep -R "const navItems" components app || true
grep -R "bg-white\|text-zinc\|border-zinc" app components | head -80 || true
```

If the grep shows V0 language, stale pending-citation text, or nav missing Projects/Applications, fix that before visual polish.

Commit message:

```bash
git add .
git commit -m "Audit repo state before final release pass"
```

Only commit if there are documentation/audit outputs. Otherwise continue.

## Pass 1 — Nav and stale-copy cleanup

Goal: fix basic trust issues.

Tasks:

1. Top nav should show: Brief, Tracker, Projects, Applications, Sources.
2. Remove public V0 labels.
3. Replace stale “working-name initiatives pending primary citation” copy.
4. Footer should say “Public beta · May 2026” or similar.
5. No design changes yet.

Run:

```bash
npm run validate-data
npm run build
npm run lint
grep -R "V0\|pending primary\|#pending-citation\|Primary page URL" app components data docs || true
```

Commit:

```bash
git add .
git commit -m "Clean navigation and stale public copy"
```

## Pass 2 — Install final fonts and tokens safely

Goal: adopt Claude Design’s visual identity without breaking the app.

Tasks:

1. Update `app/globals.css` with warm paper tokens and semantic tokens.
2. Update `app/layout.tsx` to use `next/font/google` for Source Serif 4, IBM Plex Sans, and IBM Plex Mono.
3. Do not rely only on CSS `@import` for fonts.
4. Keep existing component structure.
5. Do not change content yet.

Run:

```bash
npm run build
npm run lint
```

Commit:

```bash
git add .
git commit -m "Add final editorial design tokens"
```

## Pass 3 — Component tokenization

Goal: make the design actually apply to the site.

Tasks:

Replace core Tailwind utility colors in app/components:

```txt
bg-white          -> bg-paper or bg-surface
bg-zinc-50        -> bg-paper-deep
bg-zinc-100       -> bg-paper-deep
text-zinc-900     -> text-foreground
text-zinc-700     -> text-ink-soft
text-zinc-600     -> text-ink-soft or text-muted-foreground
text-zinc-500     -> text-muted-foreground
border-zinc-200   -> border-hairline
border-zinc-300   -> border-hairline-strong
```

Do this in component families, not the entire repo in one giant edit:

1. Header/footer.
2. Homepage sections.
3. Tracker/matrix.
4. Projects.
5. Applications.
6. Sources/methodology.

Run:

```bash
npm run build
npm run lint
grep -R "bg-white\|text-zinc\|border-zinc" app components | head -80 || true
```

Some old zinc references may remain in intentionally neutral utility places, but public pages should mostly be tokenized.

Commit:

```bash
git add .
git commit -m "Tokenize public components for final visual system"
```

## Pass 4 — Create the visual-brief homepage

Goal: make `/` immediately useful.

Homepage sections:

1. Hero.
2. China concentration bars.
3. China controls status strip.
4. Project-stage grid preview.
5. Workforce / supply-chain flow.
6. Watch points and read-next cards.

Remove from homepage:

- Full policy matrix.
- Full chain card grid.
- Full capability cards.
- Full role bottlenecks.
- Methodology block.

Move those to `/tracker`, `/chain`, `/workforce`, and `/methodology`.

Run:

```bash
npm run validate-data
npm run build
npm run lint
```

Commit:

```bash
git add .
git commit -m "Rebuild homepage as visual brief"
```

## Pass 5 — Add /tracker and /chain if missing

Goal: preserve evidence depth without overwhelming the homepage.

Create:

```txt
app/tracker/page.tsx
app/chain/page.tsx
```

`/tracker` includes the full policy-to-capability matrix.

`/chain` includes the full mine-to-magnet chain, capabilities, roles, and methodology note on the risk rule.

Commit:

```bash
git add .
git commit -m "Move tracker and chain detail to drill-down pages"
```

## Pass 6 — Integrate SupplyChainFlow carefully

If using Claude Design’s `SupplyChainFlow`:

1. Fix data imports:

```ts
import { capabilities, type Capability } from "@/data/critical-minerals/capabilities";
import { roles, type TalentRole } from "@/data/critical-minerals/roles";
import { supplyChainStages, type SupplyChainStage } from "@/data/critical-minerals/supply-chain-stages";
```

2. Confirm types match your actual data shape.
3. Keep the clean transferability rule.
4. Add a local legend:

```txt
Stage risk reflects capability transferability.
High = depends on low-transferability capabilities.
Medium = depends on medium-transferability capabilities.
Low = no low/medium-transferability capability in the stage.
```

5. Add text-equivalent table under the SVG.

Run:

```bash
npm run build
npm run lint
```

Commit:

```bash
git add .
git commit -m "Add visual mine-to-magnet supply chain flow"
```

## Pass 7 — Fix Applications legend and matrix

Goal: make the applications page understandable without methodology.

Tasks:

1. Define intensity terms directly on page.
2. Rename scale to: Core, Major, Specific, Indirect, Limited.
3. Ensure horizontal overflow is handled:

```txt
overflow-x-auto on desktop table
card view on mobile
sticky first column if feasible
```

4. Add one caveat only:

> Exposure screen. Presence and strategic relevance are public-source based; exact bill-of-material quantities are usually not disclosed.

Commit:

```bash
git add .
git commit -m "Clarify applications exposure scale"
```

## Pass 8 — Project-stage grid and optional map

Goal: make project evidence visible quickly.

Projects page should have:

1. Short hero.
2. Project-stage grid.
3. Optional map.
4. Full project tracker.

If ProjectMap is unstable, defer it. The project-stage grid is more analytically useful for launch.

Commit:

```bash
git add .
git commit -m "Add project-stage evidence grid"
```

## Pass 9 — Copy audit

Run:

```bash
grep -R "actually\|honest\|this tracker is built to\|where .* becomes real\|still breaks\|not .* but" app components data docs || true
```

Rewrite any public-facing examples.

Commit:

```bash
git add .
git commit -m "Tighten public copy before launch"
```

## Pass 10 — Final QA and deploy

Run:

```bash
npm run validate-data
npm run build
npm run lint
grep -R "V0\|pending primary\|#pending-citation\|Primary page URL" app components data docs || true
grep -R "confidential\|private memo\|Paul" app components data docs || true
```

Manual checks:

1. Open homepage on desktop and mobile.
2. Confirm purpose is obvious in 10 seconds.
3. Confirm all nav links work.
4. Confirm Applications legend is visible.
5. Confirm sources page loads.
6. Confirm no stale V0 labels.
7. Print homepage or save as PDF.
8. Send to one trusted reviewer before posting.

Commit:

```bash
git add .
git commit -m "Prepare public beta for launch"
```

