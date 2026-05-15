# Claude Code Prompts for V4

## Prompt 1 - Purpose and copy reset

```txt
Read AGENTS.md, app/, components/, and data/critical-minerals/. Do not edit yet.

We are doing a V4 UI/product reset. V3 is credible but too apologetic and too academic. The homepage should make the product useful in 30 seconds.

Goal of this pass:
Clarify the product purpose and reduce defensive copy.

Tasks:
1. Update homepage hero copy to use this direction:
   H1: "Where rare-earth de-risking becomes real - and where it still breaks."
   Subhead: "A source-backed tracker of the policies, facilities, supply-chain stages, and workforce constraints behind non-China rare-earth and permanent-magnet capacity."
2. Add three CTA links in the hero: Executive brief, Explore tracker, See projects.
3. Replace repeated "not a BOM audit" / "not XYZ" language on public pages with shorter caveats where needed.
4. Keep methodology rigor on /methodology but reduce defensive language on the homepage and applications page.
5. Do not change data.
6. Do not add dependencies.

First propose the smallest plan. Do not edit until I approve.
```

## Prompt 2 - IA reset

```txt
Implement the information architecture reset.

Tasks:
1. Create /tracker and move the full PolicyCapabilityMatrix there.
2. Create /chain and move MineToMagnetChain plus capability/role sections there.
3. Remove MineToMagnetChain and TalentLayer from the homepage, leaving only short previews.
4. Update navigation to prioritize: Brief, Tracker, Projects, Applications, Sources.
5. Put Chain, Workforce, Timeline, and Methodology in footer or a secondary link row.
6. Do not change the underlying data.
7. Do not add dependencies.
```

## Prompt 3 - Homepage briefing console

```txt
Rebuild the homepage as a two-minute briefing console.

Sections in order:
1. Hero with CTAs
2. Current Read: 4 concise bullets
3. Find Your Lens: four cards - Buyer, Policy, Project, Workforce
4. Where the Chain Is Tight: compact stage heat strip with 1-line diagnoses
5. Watch Points: 3-5 cards
6. Project Snapshot: compact status summary
7. Latest Update

Do not include the full policy matrix, full chain, full capability cards, or full role cards on the homepage.

Tone: Bloomberg/Economist interactive brief, not academic paper.
```

## Prompt 4 - Visual system refresh

```txt
Refresh the visual system to feel less like a generic AI-generated Tailwind site.

Constraints:
- No new dependencies.
- Keep accessibility and contrast.
- Keep typography legible.
- Do not redesign every component at once.

Tasks:
1. Add CSS variables in globals.css for warm paper/ink/mineral accent palette.
2. Use a warm off-white background for major page sections instead of pure white everywhere.
3. Reduce excessive uppercase mono labels.
4. Keep badges only for high-priority status: risk, operating evidence, confidence where needed.
5. Update Hero, CurrentRead, LensCards, and StageHeatStrip first.
```

## Prompt 5 - Matrix simplification

```txt
Simplify PolicyCapabilityMatrix collapsed rows.

Collapsed row must show only:
- initiative name
- one-line diagnosis
- risk badge
- workforce mechanism badge
- details affordance

Move instrument, implementation evidence, confidence, source count, stage chips, and first watch point into the expanded drawer.

Expanded drawer tabs or sections:
- Readout
- Evidence
- Watch next
- Sources

Do not change data model unless absolutely necessary.
```

## Prompt 6 - Applications responsive redesign

```txt
Fix the Applications page domain-intensity matrix.

Tasks:
1. On wide screens, use a horizontally scrollable table with sticky first column.
2. On screens below 1100px, render each material family as a card showing domains grouped by Core / Significant / Selective / Indirect / Minimal.
3. Keep caveat only once near the top and once in a compact methodology note at the bottom.
4. Do not remove source links.
```

## Prompt 7 - Curated insights from deep research

```txt
Add curated insight modules without dumping deep research prose.

Create data/critical-minerals/insights.ts with 5-7 insight entries.

Initial insights:
1. Downstream concentration rises along the chain.
2. Non-China capacity is real but narrow.
3. April controls are the live shock; October package is the suspended template.
4. AI hardware exposure sits in optics, power, coatings, and actuators, not just chips.
5. Workforce risk is layered, not just a headcount shortage.
6. Policy architecture is more visible than operating mechanisms.

Render 3 of these on the homepage and all on a new /insights page or in the briefing page.

Each insight must cite claimIds and sourceIds.
```

## Prompt 8 - Search and filters

```txt
Add lightweight usability filters.

Tasks:
1. Sources page: add client-side text search by title, publisher, notes, source type, geography, minerals.
2. Projects page: add client-side filters for stage, geography, status, and operating evidence.
3. Use small client components only where needed.
4. Do not add dependencies.
5. Keep server-rendered pages where possible.
```
