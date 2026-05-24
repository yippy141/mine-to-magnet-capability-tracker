# V6 Critical Evaluation

## Bottom line

V5 solved much of the evidence problem but not the product problem. A senior reader still has to infer the purpose from multiple pages. That means the homepage is still functioning like an evidence room rather than a brief.

The final pass should make one argument clearly:

> Rare-earth dependence is not mainly solved by finding more ore. China’s leverage rises downstream, where separation, metals/alloys, powder, magnets, qualification, and process know-how are hardest to replicate. Non-China projects are moving, but the chain remains fragmented and the workforce layer is under-measured.

Everything else should support that story.

## What your ASG colleague’s reaction means

Their response is not a design nit. It is the actual user signal:

- The site is cool but the purpose is not immediately obvious.
- Insights are scattered across pages and sections.
- Users must play with the site to understand why it matters.
- Some copy sounds generated rather than written by a human analyst.
- Some legends and scales are undefined or inconsistent.

This means the final pass must prioritize time-to-insight over more features.

## What Claude Design got right

### 1. Warm editorial visual identity

The move away from Geist / zinc / white toward Source Serif 4, IBM Plex Sans, IBM Plex Mono, warm paper neutrals, and one serious accent is directionally correct. It will make the site feel less like a Vercel starter template and more like an institutional research product.

Keep the concept. But do not half-land it. If components still hard-code `text-zinc-*`, `border-zinc-*`, and `bg-white`, the design system will look inconsistent.

### 2. SupplyChainFlow

The static SVG mine-to-magnet flow is a good idea. It is the right kind of visual: it teaches a core analytical point without pretending to be a live dashboard.

Keep it, but fix integration issues:

- Use the actual data path: `@/data/critical-minerals/...`, not `@/data/...`.
- Document the clean risk rule in methodology.
- Do not use the diagram as a full replacement for the brief. It should support the argument.

### 3. Hero metrics as data objects

Moving hero metrics into `hero-metrics.ts` is good. It makes the homepage more maintainable and helps avoid hard-coded claims.

Keep it, but the metric cards must be used inside a stronger narrative. The numbers alone do not answer “what is this for?”

### 4. ProjectMap

A project map can make the projects page feel more visual and professional. It should remain a secondary-page asset, not the homepage anchor.

Keep it only if it builds cleanly and does not slow the final release. If the map creates integration risk, defer it and use a project-stage grid instead.

## What Claude Design got wrong or left unfinished

### 1. The product is not only a reference artifact

The handoff describes the product as a reference artifact, not a narrative. That is partly why users are confused. Public thought leadership needs a front-door argument. The tracker can be the reference artifact, but the homepage should be a brief.

Final model:

- `/` = visual brief / argument.
- `/tracker`, `/projects`, `/applications`, `/workforce`, `/timeline`, `/sources` = evidence room.

### 2. The design zip is not a drop-in full repo

Treat the Claude Design zip as a design proposal, not a patch to apply wholesale. It contains new components and docs, but it is not guaranteed to match the latest project structure. In particular, the `SupplyChainFlow` file in the design zip uses data imports that do not match the existing `data/critical-minerals/` structure.

### 3. The homepage copy still sounds like a methodology page

“Capacity is the right question” is more human than the previous slogan, but it still does not say what the product is about quickly enough. It asks readers to absorb an abstract analytical frame before seeing the issue.

Lead with the issue:

> Rare earths are a processing problem before they are a mining problem.

Then explain the tracker.

### 4. More widgets will not solve the purpose problem

A map, chain diagram, sparkline, and update strip can improve the site. But if the homepage still lacks a clear story, more visuals will become more clutter.

The final pass should have fewer visual modules, each with a job.

## Final accept / modify / reject list

### Accept

- Warm paper design system.
- Source Serif 4 / IBM Plex Sans / IBM Plex Mono.
- One accent color, preferably iron red or a dark mineral red.
- SupplyChainFlow concept.
- Hero metrics data file.
- Applications legend definitions.
- Print styles.
- Text-equivalent details for visual components.

### Modify

- Homepage must become a visual brief, not another tracker page.
- Navigation must prioritize the user paths: Brief, Tracker, Projects, Applications, Sources.
- Risk/legend terms must be defined beside visuals, not buried in methodology.
- Matrix and chain should be drill-down pages.
- ProjectMap should live on `/projects`, not dominate `/`.
- Design tokens must be applied to real components, not just declared in CSS.

### Reject or defer

- Full scroll-driven Apple-style animation before launch.
- A world map as the main homepage visual.
- More uncurated data ingestion before the public share.
- Any dramatic or unverified claims from generated research packs.
- Exact membership counts or initiative mechanics where public sources are ambiguous.
- “Not a BOM audit” caveats repeated multiple times.

