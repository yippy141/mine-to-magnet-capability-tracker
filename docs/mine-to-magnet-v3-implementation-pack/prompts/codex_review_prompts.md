# Codex Review Prompts for V3

## General V3 review

```txt
Please review this diff as a cautious senior engineer and research editor.

Project: Mine-to-Magnet Capability Tracker, a static Next.js / TypeScript editorial intelligence product.

Review for:
1. Stale V0 or pending-citation language.
2. Broken or generic source URLs.
3. Claims that overstate source evidence.
4. Any restricted or non-public material leakage.
5. Whether AI-generated research pack language was copied directly into public app copy.
6. Whether the tone is too prescriptive or sensational.
7. Whether the UI remains editorial, not SaaS/dashboard theater.
8. Whether TypeScript/data validation remains simple enough for a novice to maintain.

Suggest only small fixes. Do not rewrite the whole project.
```

## Deep research ingestion review

```txt
Review these data additions for evidence hygiene.

Rules:
- Deep research packs are internal leads, not public sources.
- A public claim must cite official, institutional, company, academic, or clearly labeled secondary sources.
- Do not allow low-confidence or signal-only material to appear as a fact.
- Do not allow dramatic language such as catastrophic, impossible, weaponized, or wartime unless it is a directly attributed quote or the page is clearly framed as analysis.
- Do not treat Project Vault job-protection language as a workforce mechanism unless there is a training/credentialing/placement apparatus.
- Do not treat FORGE price floors or tariff structures as official unless the exact source supports them.

Return a table of risky claims and proposed safer wording.
```

## UI review

```txt
Review the V3 UI for executive readability.

Questions:
1. Can a reader understand the thesis in 30 seconds?
2. Is the homepage too long before it gives insight?
3. Does the matrix reveal diagnosis in the collapsed state?
4. Are caveats visible without killing usability?
5. Are projects grouped by operating evidence clearly?
6. Does the applications page clearly say exposure screen, not BOM audit?
7. Does the workforce page make the talent layer concrete?

Suggest small UI changes only.
```
