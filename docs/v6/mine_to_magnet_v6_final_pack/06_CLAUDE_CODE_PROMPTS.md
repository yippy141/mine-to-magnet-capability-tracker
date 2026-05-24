# Claude Code and Codex Prompts

Use Claude Code for implementation. Use Codex for review.

## Pass 0 prompt — repo sanity

```txt
Read AGENTS.md, app/, components/, data/critical-minerals/, docs/, and scripts/validate-data.mjs. Do not edit yet.

We are preparing the final public-release pass for Mine-to-Magnet Capability Tracker.

Context:
The latest repomix and a separate Claude Design zip may be out of sync. I need you to verify the actual current repo state before making changes.

Check for:
1. Public V0 labels or stale version copy.
2. Missing nav links for Projects, Applications, Tracker, Chain, Workforce, Timeline, or Sources.
3. Pending-citation language in public pages.
4. Hard-coded zinc/white Tailwind utilities that would prevent the design-token refresh.
5. Whether /tracker, /chain, /workforce, /timeline, /projects, and /applications exist.
6. Whether any Claude Design files have import paths that do not match the current data folder.

Return a short audit and the smallest safe first implementation plan. Do not edit until I approve.
```

## Pass 1 prompt — nav and stale-copy cleanup

```txt
Implement only the navigation and stale-copy cleanup.

Tasks:
1. Update top nav to: Brief, Tracker, Projects, Applications, Sources.
2. Put Chain, Workforce, Timeline, and Methodology in footer or secondary nav.
3. Remove public V0 labels.
4. Replace stale “working-name initiatives pending primary citation” language.
5. Footer should describe this as a public beta / static editorial snapshot, not V0 seed data.
6. Do not redesign pages.
7. Do not change research data except release metadata if needed.
8. Do not add dependencies.

After editing, explain every file changed, how to test, and provide a commit message.
```

## Pass 2 prompt — design tokens and fonts

```txt
Implement the final editorial design tokens safely.

Use the Claude Design direction, but adapt it to the actual repo.

Tasks:
1. Add warm paper / ink / hairline / accent / confidence / evidence tokens to app/globals.css.
2. Use Source Serif 4, IBM Plex Sans, and IBM Plex Mono through next/font/google in app/layout.tsx.
3. Expose semantic Tailwind v4 tokens: bg-paper, bg-paper-deep, bg-surface, text-foreground, text-ink-soft, text-muted-foreground, border-hairline, border-hairline-strong, text-accent.
4. Keep the visual change minimal in this pass; do not rewrite major components yet.
5. Do not add non-font dependencies.
6. Build must pass.

After editing, explain how the fonts are loaded, what changed in globals.css, and what remains to tokenize.
```

## Pass 3 prompt — component tokenization

```txt
Tokenize public-facing components for the final design system.

Tasks:
1. Replace hard-coded bg-white/bg-zinc/text-zinc/border-zinc classes with semantic tokens where appropriate.
2. Start with SiteHeader, SiteFooter, Badge, SectionHeader, homepage components, and then the route pages.
3. Preserve layout and content. This pass is visual-system migration only.
4. Do not change data.
5. Do not add dependencies.
6. Keep the diff readable. If too many files would change, stop after header/footer/homepage and tell me the next pass.

After editing, list any remaining zinc/white references and whether they are intentional.
```

## Pass 4 prompt — homepage visual brief

```txt
Rebuild the homepage as a short visual brief.

Goal:
A visitor should understand the purpose in 10 seconds and the main argument in 2 minutes.

Homepage structure:
1. Hero
   H1: Rare earths are a processing problem before they are a mining problem.
   Subhead: China’s position strengthens as the chain moves from ore to refined oxides to permanent magnets. This brief tracks the facilities, policies, and workforce constraints behind non-China mine-to-magnet capacity.
   CTAs: Open tracker, See projects, View sources.
2. China concentration visual using 60%, 91%, 94% metrics from hero-metrics / claims.
3. China controls snapshot: active April 2025 controls; suspended October 2025 package as template.
4. Project-stage snapshot: compact grid showing where non-China projects touch the chain.
5. Workforce / chain snapshot using SupplyChainFlow if available; otherwise a compact stage rail.
6. Watch next: five watch points linked to tracker/projects/applications/workforce/timeline.

Remove from homepage:
- full policy matrix
- full chain card grid
- full capability cards
- full role cards
- long methodology section

Tone:
Plain analyst prose. Avoid slogans, “actually,” “honest,” “not X but Y,” and self-referential “this tracker is built to.”

No new dependencies.
```

## Pass 5 prompt — create /tracker and /chain

```txt
Create or update drill-down pages so the homepage can stay short.

1. /tracker should hold the full policy-to-capability matrix.
2. /chain should hold the full mine-to-magnet chain, capability detail, role bottlenecks, and a short methodology note explaining the risk rule.
3. Update links from homepage and nav.
4. Preserve existing matrix and chain logic where possible.
5. Use semantic design tokens.
6. No new dependencies.
```

## Pass 6 prompt — SupplyChainFlow integration

```txt
Integrate the Claude Design SupplyChainFlow concept into the actual repo.

Important:
Do not copy it blindly. Fix data imports to use data/critical-minerals.

Tasks:
1. Add components/SupplyChainFlow.tsx and SupplyChainPopover.tsx if not already present.
2. Use imports from @/data/critical-minerals/capabilities, roles, and supply-chain-stages.
3. Use the clean risk rule: low transferability -> high risk; medium -> medium risk; high -> low risk.
4. Bar height encodes max role severity.
5. Add a visible legend.
6. Add a text-equivalent table under the visual.
7. If the component becomes too risky, stop and explain the issue instead of forcing it.

No new dependencies.
```

## Pass 7 prompt — applications legend and scale

```txt
Fix the Applications page scale and matrix UX.

Tasks:
1. Replace the exposure intensity labels with: Core, Major, Specific, Indirect, Limited.
2. Add a visible legend immediately above the matrix:
   Core — Primary performance-limiting input in this domain.
   Major — Common enabling input, though not universal across all systems.
   Specific — Important in selected device classes, architectures, or components.
   Indirect — Mainly present through supporting subsystems, tools, or materials.
   Limited — Niche, episodic, or weakly evidenced relevance.
3. Make the matrix responsive: horizontal scroll with clear affordance on desktop/narrow screens; card layout on mobile if needed.
4. Use one caveat only: “Exposure screen. Presence and strategic relevance are public-source based; exact bill-of-material quantities are usually not disclosed.”
5. Standardize colors with the site token system.
6. No new dependencies.
```

## Pass 8 prompt — project-stage grid

```txt
Add a compact project-stage grid to the homepage and Projects page.

Rows should use the curated project list. Columns:
Mining | Concentrate | Separation | Metals/Alloys | Magnets | Recycling

Cell states:
Operating | Commissioning/construction | Announced/planned | Not present

Use existing projects.ts fields where possible. If the data model lacks a field needed for this, derive carefully from stageIds and operatingEvidence, but keep the derivation transparent in a helper function.

Purpose: make fragmentation visible quickly.

No new dependencies.
```

## Codex review prompt

```txt
Review this final-release diff as a cautious senior engineer and research editor.

Check:
1. Does the homepage now explain the purpose in 10 seconds?
2. Is dense evidence moved to drill-down pages?
3. Are there stale V0 or pending-citation strings?
4. Are there broken imports from the Claude Design merge?
5. Do all nav links work?
6. Are legends defined beside visuals?
7. Does the Applications scale make sense?
8. Does the design system apply consistently, or are zinc/white utilities still dominant?
9. Does build/lint/validate pass?
10. Is any private/confidential material exposed?

Suggest only launch-critical fixes. Do not propose a full redesign.
```

