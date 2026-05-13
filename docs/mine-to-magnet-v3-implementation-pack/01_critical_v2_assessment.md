# 01 — Critical V2 Assessment

## Overall verdict

V2 is a major improvement over V1. It now has the right product shape: homepage, source register, methodology, projects page, applications page, validation script, source-candidate staging, and a much better evidence backbone.

The core frame still works: policy-to-capability conversion, with talent and tacit process know-how treated as first-class constraints.

## What V2 gets right

- The hero metrics are now exact and better-sourced: 60% mined magnet REEs, 91% refined magnet REEs, 94% sintered permanent magnets, and the U.S. mining-engineering undergraduate pipeline figure.
- The source register expanded from a seed list to a real working source base.
- Project/facility tracking exists and is correctly cautious about operating evidence.
- The applications page correctly frames photonics/AI hardware as an exposure screen, not a bill-of-materials audit.
- The validation script is an important professional-grade feature.
- The methodology tone is mature and should stay.

## Main V2 issues

### 1. The site still calls itself V0

Header, footer, methodology text, and some docs still say V0 / 2026-05-11. This undercuts the credibility of the V2 work.

Fix: centralize release metadata and render it everywhere.

### 2. The footer is stale

The footer still says “Working-name initiatives are flagged with low confidence pending primary citation,” even though Pax Silica, Project Vault, FORGE, and DOE Career Map have now been upgraded.

Fix: replace with evergreen language about evidence states.

### 3. The homepage is still too long and too text-heavy

It is good as an analyst note, but not yet good enough as an interactive thought-leadership artifact. The matrix is useful but still heavy.

Fix: add visual summary surfaces above and around the matrix: stage heat strip, initiative scorecards, timeline, project-status snapshot, and workforce pathway visual.

### 4. app/page.tsx still needs to be split

The current directory has no components/home folder. V3 should refactor the homepage into sections so future editing is safer.

### 5. Some source URLs are still generic or fragile

Examples to check:
- generic MOFCOM homepage for April 2025 controls instead of exact announcement URL.
- generic CSIS topic page.
- generic USGS statistics page rather than exact MCS PDF or exact commodity page for specific metric claims.
- possible malformed MP 10X URL with a double slash after /news//.

Fix: add stronger source metadata and a manual or scripted link check.

### 6. Deep research is underused, but direct ingestion would be risky

The deep research packs contain valuable source trails, project lists, non-English sources, and taxonomies. They also contain overconfident language and some claims that need verification.

Fix: incorporate the structure, not the prose. Use them to expand source candidates, timeline events, workforce metrics, applications domain-intensity fields, and project evidence points.

