# Visual Design Guide

## Final design direction

Serious editorial intelligence product, not SaaS dashboard.

Reference feel:

- CSIS China Power for geopolitical seriousness.
- FT data features for restraint and chart clarity.
- McKinsey Global Institute for polished institutional readability.
- Bloomberg Intelligence for compact evidence labels.

## What to accept from Claude Design

### Typography

Accept the proposed type stack:

```txt
Source Serif 4  — H1, H2, ledes, big numbers
IBM Plex Sans   — body, captions, card titles
IBM Plex Mono   — labels, dates, source stamps
```

Important: implement with `next/font/google` in `app/layout.tsx`, not only `@import` in CSS, for performance and consistency.

### Palette

Accept the warm paper / ink direction:

```txt
paper       warm off-white
paper-deep  slightly recessed warm neutral
surface     light card surface
ink         warm near-black
muted       warm gray
hairline    warm divider
accent      iron red or dark rust
```

This is a real improvement over Geist + zinc + white.

### Accent

Iron Red is acceptable if used sparingly. It fits the critical-materials / geopolitical risk theme without becoming alarmist.

Use accent for:

- Key chart marks.
- Active nav underline.
- Link underline.
- High-risk stage node.
- Small source marker.
- Focus ring.

Do not use accent for:

- Large button backgrounds.
- Full card fills.
- Every badge.
- Decorative gradients.

## What to fix before using the design system

### 1. Tokenization must be complete

If components still use:

```txt
bg-white
bg-zinc-50
text-zinc-900
text-zinc-500
border-zinc-200
```

the redesign is half-landed and will look inconsistent.

Replace with semantic tokens:

```txt
bg-paper
bg-paper-deep
bg-surface
text-foreground
text-ink-soft
text-muted-foreground
border-hairline
border-hairline-strong
```

### 2. Badge overload must be reduced

Badges should be reserved for priority signals:

```txt
Risk
Operating evidence
Confidence, when necessary
```

Do not badge every geography, mineral, stage, source type, and claim type in the main reading path. Low-priority metadata can be inline text.

### 3. Legends must be local

Every visual scale needs a definition immediately beside the visual.

Examples:

- Applications intensity scale.
- Project status scale.
- Supply-chain stage risk scale.
- Confidence/evidence distinction.

Do not make readers go to methodology to decode a chart.

### 4. The homepage needs fewer boxes

Avoid repeating the same card grid structure across every section. Use visual variation:

- One hero metric/chart section.
- One horizontal stage rail.
- One project-stage grid.
- One watch-point list.
- One read-next card row.

## Minimum chart set for launch

Build these four visuals. No Tableau, no D3, no Recharts needed.

### 1. ChinaConcentrationBars

Inline SVG or pure HTML bars.

Data:

```txt
Mined magnet REEs: 60%
Refined magnet REEs: 91%
Sintered magnets: 94%
```

Purpose: one-chart explanation of why downstream matters.

### 2. ControlsStatusStrip

Timeline strip with active / suspended statuses.

Purpose: show the April 2025 controls as live and October 2025 package as suspended but strategically relevant.

### 3. ProjectStageGrid

Rows = projects. Columns = stages. Cells = status.

Purpose: make fragmentation visible.

### 4. SupplyChainFlow

Use Claude Design’s SVG concept after path fixes.

Purpose: show where capability and workforce bottlenecks sit in the chain.

## Optional for launch

ProjectMap is visually attractive but less central to the thesis than the project-stage grid. Use it only on `/projects` if it builds cleanly.

## Avoid

- Full-screen scrollytelling before launch.
- Smooth scroll hijacking.
- Excess animation.
- Scroll-triggered chart mutations unless the static article already works.
- New chart libraries.
- More card grids.

