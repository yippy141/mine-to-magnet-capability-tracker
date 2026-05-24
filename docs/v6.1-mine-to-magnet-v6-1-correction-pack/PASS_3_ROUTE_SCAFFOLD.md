# Pass 3 — Route Scaffolding

The intended V6 nav references Tracker, Chain, Workforce, and Timeline, but the current repo does not have those routes. Create routes before linking them.

Use this prompt:

```txt
Add route scaffolding for the V6 information architecture.

Create:
- app/tracker/page.tsx
- app/chain/page.tsx
- app/workforce/page.tsx
- app/timeline/page.tsx

Requirements:
1. /tracker should render the existing PolicyCapabilityMatrix component/data. If no reusable component exists, extract the current matrix section from the homepage into components/tracker/PolicyCapabilityMatrix.tsx and import it into both /tracker and the homepage temporarily.
2. /chain should render the mine-to-magnet chain and capability/role sections currently on the homepage, or a concise version if extraction is too large.
3. /workforce should render the existing workforce/talent section and role bottleneck grid currently on the homepage, or a concise version if extraction is too large.
4. /timeline should render a simple page using existing events data if it exists. If no events data exists, create a minimal page that says the timeline is being assembled from source-backed public events, but do not link it in top nav yet.
5. Add these routes to footer secondary links only after they exist.
6. Do not redesign the homepage yet.
7. No new dependencies.
8. Avoid duplicate data definitions.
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
git commit -m "Add tracker chain workforce and timeline routes"
```
