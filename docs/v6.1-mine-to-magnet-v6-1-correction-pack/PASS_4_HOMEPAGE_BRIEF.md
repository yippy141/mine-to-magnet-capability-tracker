# Pass 4 — Homepage as Visual Brief

After routes exist, shorten the homepage.

Use this prompt:

```txt
Rebuild the homepage as a short visual brief, not a full database.

Goal:
The homepage should answer: what is this, why does it matter, what is the main finding, where do I click next?

Sections:
1. Hero
   H1: "Rare earths are a processing problem before they are a mining problem."
   Subhead: "China's position strengthens as the chain moves from ore to refined oxides to permanent magnets. This brief tracks where non-China capacity is being built, where it remains thin, and why process know-how and workforce matter."
2. Concentration visual
   Use an inline SVG or simple visual with 60% mined magnet rare earths, 91% refined magnet rare earths, 94% sintered permanent magnets.
3. Current read
   3-4 bullets only:
   - China's advantage rises downstream.
   - Non-China capacity is being built, but remains fragmented.
   - The hard gaps sit in separation, metals/alloys, magnets, qualification, and workforce.
   - Active export controls make licensing and qualification timing strategic.
4. Project-stage snapshot
   Compact grid or preview linking to /projects.
5. Workforce/process-know-how snapshot
   Short preview linking to /workforce or /chain.
6. What to watch
   Five watch points, not recommendations.
7. Evidence room links
   Tracker, Projects, Applications, Workforce, Timeline, Sources.

Remove full matrix, full stage cards, full capabilities, full role bottlenecks, and long methodology preview from the homepage. They now live on drill-down pages.

Tone:
Plain, editorial, direct. Avoid AI-speak such as "where X becomes real," "actually," "honest risk note," and repeated "not X but Y" constructions.
```

After editing:

```bash
npm run validate-data
npm run lint
npm run build
```

Suggested commit:

```bash
git add .
git commit -m "Rebuild homepage as visual brief"
```
