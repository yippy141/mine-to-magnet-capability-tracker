# Final Launch Checklist

## Code checks

Run:

```bash
npm run validate-data
npm run build
npm run lint
```

Then run:

```bash
grep -R "V0\|pending primary\|#pending-citation\|Primary page URL" app components data docs || true
grep -R "confidential\|private memo\|Paul" app components data docs || true
grep -R "actually\|honest\|this tracker is built to\|where .* becomes real\|still breaks" app components data docs || true
```

None of those should return launch-facing strings, except in archived docs clearly not rendered publicly.

## Navigation checks

Open every page manually:

```txt
/
/tracker
/projects
/applications
/sources
/chain
/workforce
/timeline
/methodology
```

Confirm:

- Top nav works.
- Footer links work.
- No 404s.
- No stale V0 label.
- No hidden pages that should be visible.

## Homepage 10-second test

Ask someone unfamiliar with the project:

1. What is this about?
2. What is the main insight?
3. What would you click next?

They should be able to answer:

1. Rare-earth mine-to-magnet supply chains outside China.
2. The bottleneck is downstream processing/magnets and the workforce/process know-how needed to run them.
3. Tracker, projects, applications, or sources depending on interest.

If they cannot, the homepage copy is still too abstract.

## Visual checks

Desktop:

- Homepage chart visible above first few scrolls.
- SupplyChainFlow readable.
- Applications matrix does not clip without scroll affordance.
- Project-stage grid readable.
- Sources page not badge-overloaded.

Mobile:

- Header wraps cleanly.
- Matrix/table views have card or scroll fallback.
- No horizontal body overflow except explicit scroll tables.
- Popovers do not block content.

Print/PDF:

- Homepage prints legibly.
- Brief can be saved as PDF.
- Nav and decorative controls do not dominate print.

## Research hygiene checks

- Every hero metric has sourceIds and claimIds.
- Every public chart has a local source note.
- Company project claims are labeled as company-disclosed when not independently confirmed.
- Applications intensity scale has definitions on page.
- Methodology explains confidence versus operating evidence.
- Private docs and generated research packs are not cited as public sources.

## LinkedIn readiness

Before posting:

1. Deploy to production, not a preview URL with long query string.
2. Test the public URL in incognito.
3. Add a proper title and description in metadata.
4. Add Open Graph image if feasible. A screenshot of the concentration chart + project-stage grid is enough.
5. Record a 20–30 second screen capture showing the homepage, project grid, and applications page.
6. Ask one colleague to read the homepage only and explain the purpose back to you.

## Final public label

Use:

```txt
Public beta · May 2026
```

Avoid:

```txt
V0
Prototype
Experimental toy
AI-generated tracker
```

