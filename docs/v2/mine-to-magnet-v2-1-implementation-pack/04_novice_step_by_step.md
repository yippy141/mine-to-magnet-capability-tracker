# 04 Novice Step-by-Step Guide

## Step 0: Make a safe branch

In VS Code terminal:

```bash
git status
git checkout -b v2-1-research-ingestion
npm run build
npm run lint
```

If build or lint fails, fix that before continuing.

## Step 1: Add the research ingestion gate

Ask Claude Code to create only internal staging files and data candidate types. No UI changes.

Use the prompt in `05_claude_prompts.md`, Prompt 1.

Then run:

```bash
npm run build
npm run lint
```

Commit:

```bash
git add .
git commit -m "Add research ingestion staging layer"
```

## Step 2: Update official initiative sources

Use Prompt 2.

Goal: update Pax Silica, Pax Silica Fund, Project Vault, FORGE, Critical Minerals Ministerial, DOE Career Map, DOE/NETL workforce portfolio.

Then run:

```bash
npm run build
npm run lint
grep -R "pending-citation" data app docs || true
grep -R "Primary page URL to be confirmed" data app docs || true
```

Commit:

```bash
git add .
git commit -m "Update initiative sources and assessment confidence"
```

## Step 3: Replace hero metrics

Use Prompt 3.

Hero metrics should become:

- 60%: China share of mined magnet rare earths in 2024.
- 91%: China share of refined magnet rare earths in 2024.
- 94%: China share of sintered permanent magnets in 2024.
- 590: U.S. mining-engineering undergraduates in spring 2023, down from 1,449 in 2015.

Commit:

```bash
git add .
git commit -m "Replace hero metrics with verified figures"
```

## Step 4: Add validation script

Use Prompt 4.

Run:

```bash
npm run validate-data
npm run build
npm run lint
```

Commit:

```bash
git add .
git commit -m "Add data validation script"
```

## Step 5: Improve matrix usability

Use Prompt 5.

This is the first UI improvement. Keep it focused on the matrix.

Commit:

```bash
git add .
git commit -m "Add diagnoses and watch points to matrix"
```

## Step 6: Add project tracker preview, not full universe

Use Prompt 6.

Start with no more than 10 projects.

Commit:

```bash
git add .
git commit -m "Add initial rare earth project tracker"
```

## Step 7: Add photonics applications page

Use Prompt 7.

Commit:

```bash
git add .
git commit -m "Add photonics and AI hardware exposure module"
```

## Step 8: Final local demo checklist

Before showing anyone:

```bash
npm run validate-data
npm run build
npm run lint
grep -R "pending-citation" data app docs || true
grep -R "private memo\|confidential\|Paul" data app docs || true
```

Open the app locally and click every page.

