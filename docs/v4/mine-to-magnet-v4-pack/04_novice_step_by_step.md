# 04 - Novice Step-by-Step Implementation

## Before starting

Create a branch:

```bash
git status
git checkout -b v4-ui-reset
npm run validate-data
npm run build
npm run lint
```

If anything fails, fix before starting V4.

## Pass 1 - Copy and purpose reset

Goal: make the product purpose obvious.

Use Claude prompt 1 in `prompts/claude_v4_prompts.md`.

After Claude edits:

```bash
npm run validate-data
npm run build
npm run lint
```

Commit:

```bash
git add .
git commit -m "Clarify product purpose and homepage copy"
```

## Pass 2 - Move heavy homepage sections

Goal: make homepage shorter.

Move full matrix to `/tracker` and chain/capabilities/roles to `/chain`.

Use Claude prompt 2.

Test and commit:

```bash
npm run validate-data
npm run build
npm run lint
git add .
git commit -m "Restructure tracker information architecture"
```

## Pass 3 - Create the Start Here homepage

Goal: homepage becomes a 2-minute briefing.

Use Claude prompt 3.

Test desktop and mobile at:

- `/`
- `/tracker`
- `/chain`
- `/projects`
- `/applications`
- `/workforce`

Commit:

```bash
git add .
git commit -m "Rebuild homepage as briefing console"
```

## Pass 4 - Visual redesign tokens

Goal: make it less generic.

Use Claude prompt 4.

Important: Ask for the smallest visual diff. Do not let the agent redesign every page at once.

Commit:

```bash
git add .
git commit -m "Refresh editorial visual system"
```

## Pass 5 - Matrix simplification

Goal: collapsed rows become readable.

Collapsed row should show only:
- initiative name
- one-line diagnosis
- risk
- workforce mechanism
- details affordance

Everything else goes inside the drawer.

Use Claude prompt 5.

Commit:

```bash
git add .
git commit -m "Simplify policy matrix rows"
```

## Pass 6 - Applications responsive redesign

Goal: fix horizontal overflow.

Use card mode under 1100px and optional horizontal scroll above it.

Use Claude prompt 6.

Commit:

```bash
git add .
git commit -m "Improve applications exposure matrix responsiveness"
```

## Pass 7 - Incorporate deep research as insight modules

Goal: use more research without dumping prose.

Add `data/critical-minerals/insights.ts`.

Use Claude prompt 7.

Commit:

```bash
git add .
git commit -m "Add curated research insight modules"
```

## Pass 8 - Add lightweight filters/search

Goal: improve usability without building a full app.

Start with sources text search and project filters.

Use Claude prompt 8.

Commit:

```bash
git add .
git commit -m "Add basic source search and project filters"
```

## Final check

```bash
npm run validate-data
npm run build
npm run lint
grep -R "This is not\|what this tracker is not\|V0\|pending primary\|Primary page URL" app components data docs --exclude-dir=v2 --exclude-dir=deep-research-reports || true
```

Then deploy preview.
