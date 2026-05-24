# Pass 1 — Public Copy and Navigation Cleanup

Use this prompt with Codex/Claude Code:

```txt
Read AGENTS.md, app/, components/, data/critical-minerals/, and scripts/validate-data.mjs. Do not edit yet.

We are doing V6.1 corrective Pass 1. The audit found stale public V0 copy and incomplete navigation.

Goal:
Fix only public stale-copy and navigation issues. Do not redesign the site yet.

Tasks:
1. Create or update data/critical-minerals/release.ts with:
   - releaseLabel: "Public beta"
   - releaseDate: "2026-05-24"
   - scope: "Rare earths and NdFeB permanent magnets"
   - snapshotNote: "Static editorial snapshot; source-backed and periodically updated."
2. Update components/SiteHeader.tsx:
   - Remove hard-coded "V0 · 2026-05-11".
   - Use release metadata if a release badge remains, or remove the badge from the public header.
   - Top nav should only link to routes that exist right now: Brief (/), Projects (/projects), Applications (/applications), Sources (/sources). Include Methodology only if it already exists and the layout can support it without clutter.
   - Do not link /tracker, /chain, /workforce, or /timeline until those routes exist.
3. Update components/SiteFooter.tsx:
   - Remove "V0", "Static V0", and "working-name initiatives ... pending primary citation" language.
   - Use public-beta/static-editorial-snapshot language.
   - Footer may include Methodology if it exists.
   - Do not include footer links to missing routes unless this pass also creates placeholder routes.
4. Update app/methodology/page.tsx metadata and limitations copy:
   - Replace "limitations of V0" and "V0 scope" with "Current scope" or "Public beta scope".
   - Remove stale lines saying Pax Silica, Project Vault, and FORGE are pending primary documentation if data now has official sources.
5. No data model changes.
6. No visual redesign.
7. No new dependencies.

First propose the smallest safe plan. Do not edit until I approve.
```

After editing:

```bash
npm run lint
npm run build
grep -R "V0 · 2026-05-11\|Static V0\|V0 scope\|pending primary\|Primary page URL to be confirmed\|#pending-citation" app components data --exclude-dir=node_modules || true
```

Suggested commit:

```bash
git add .
git commit -m "Clean public release copy and navigation"
```
