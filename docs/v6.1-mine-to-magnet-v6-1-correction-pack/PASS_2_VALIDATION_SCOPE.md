# Pass 2 — Validation Scope Fix

The audit found that npm run validate-data failed because internal docs/v6 files contain forbidden audit/checklist words. That is a tooling issue if the public app/data are clean.

Use this prompt:

```txt
Fix scripts/validate-data.mjs so validation checks the public/runtime surface, not internal implementation docs.

Requirements:
1. Keep all referential integrity checks for data/critical-minerals.
2. Keep checks that public app/components/data do not contain forbidden public-copy terms such as "#pending-citation" and "Primary page URL to be confirmed".
3. Do not fail validation because docs/v6 or implementation-pack docs contain words used in internal checklists.
4. Add a clear allowlist or path-scope constant near the top of the script, such as:
   PUBLIC_TEXT_PATHS = ["app", "components", "data/critical-minerals"]
   INTERNAL_DOCS_EXCLUDED = ["docs/v6", "docs/internal", "private"]
5. If docs are scanned at all, scan only docs meant for public users, such as docs/DESIGN_TOKENS.md or docs/METHODOLOGY.md if they exist.
6. Print a short summary of which paths were scanned.
7. No UI changes.
8. No new dependencies.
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
git commit -m "Scope validation to public app data"
```

Before making the GitHub repo public, either move docs/v6 into private/ or sanitize internal names and confidential-language examples.
