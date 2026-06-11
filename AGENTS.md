# AI Agent Rules - Mine-to-Magnet Capability Tracker

This is an editorial intelligence product, not a SaaS dashboard.

## Product stance

The app tracks whether U.S. and allied rare-earth initiatives can convert financing, diplomacy, stockpiles, price floors, and demand guarantees into operating mine-to-magnet capacity. The key analytical lens is capability conversion, with special attention to skilled labor, tacit process know-how, plant commissioning, QA, and environmental/permitting capacity.

## Scope

Version 0 focuses only on rare earths and NdFeB permanent magnets.

Do not expand to all critical minerals unless explicitly asked.

## Style

- Calm, editorial, legible, premium.
- Think policy intelligence memo plus Economist data feature.
- Do not make it look like a SaaS dashboard, crypto dashboard, or trading terminal.
- Prioritize clarity, evidence, source discipline, and insight.

## Technical rules

- Use Next.js App Router, TypeScript, and Tailwind.
- Keep dependencies minimal.
- Use static TypeScript data in `data/critical-minerals/`.
- No database, no auth, no scraping, no APIs, no Mapbox, no charting library in V0.
- Make the smallest coherent diff.
- Do not rewrite unrelated files.
- Keep components simple and readable.

## Research rules

- Treat confidential/private memos as leads, not public sources.
- Never quote or commit confidential memo text.
- Public claims must be tied to `sourceIds`, `claimIds`, confidence labels, and evidence status.
- Separate sources from claims.
- OSINT, Reddit, LinkedIn, Substack, conference chatter, and investor forums are signal-only unless verified elsewhere.
- Do not track individual private people. Use institution-level, role-level, company-level, and public-official/executive/public-expert data only.

## End each implementation pass with

1. Files changed
2. What changed in beginner-friendly language
3. How to test it
4. Risks or TODOs
5. Suggested commit message

## Environment limits
Your sandbox cannot fetch Google Fonts or other external assets at build
time. This is a sandbox limitation, not a bug in this repo. Never remove,
replace, or work around next/font or any font loading to make your local
build pass. If the build fails only on font fetching, note it in your
review notes and rely on the Vercel preview build as the real test.
