# Pass 0 — Sanity Check

Run these locally before editing:

```bash
git status
git branch --show-current
git log --oneline -8
npm run lint
npm run build
npm run validate-data

grep -R "V0 · 2026-05-11\|Static V0\|V0 scope\|pending primary\|Primary page URL to be confirmed\|#pending-citation" app components data docs --exclude-dir=node_modules || true
grep -R "const navItems" app components --exclude-dir=node_modules || true
find app -maxdepth 2 -name page.tsx | sort
```

If the current branch does not match the Vercel deployment branch, stop and switch to the correct branch before editing.
