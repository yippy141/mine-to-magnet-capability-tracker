# Research Packs

This folder is the internal gate between deep-research leads and the public
Mine-to-Magnet Capability Tracker.

Deep-research packs are not public sources. They can identify leads, candidate
URLs, contested claims, and follow-up questions, but they do not support public
claims by themselves.

## Gate Rules

- Do not commit restricted source text, raw meeting material, paid-report
  excerpts, or long generated-report passages.
- Do not cite a deep-research pack as a public source in `sources.ts`.
- Promote only public, citable material into the app data model.
- Keep sources and claims separate: a source is a public document or signal; a
  claim is a specific fact, estimate, interpretation, forecast, risk, or lead.
- Public claims must have `sourceIds`, `claimIds`, confidence labels, and
  evidence status.
- OSINT, social posts, newsletters, investor commentary, and generated summaries
  remain signal-only until verified elsewhere.

## Workflow

1. Log each research pack in `source-pack-index.md`.
2. Extract public-source candidates into
   `data/critical-minerals/source-candidates.ts`.
3. Mark each candidate as `unreviewed`, `verified`, `duplicate`, `deferred`, or
   `discarded`.
4. Promote only verified public sources into `data/critical-minerals/sources.ts`.
5. Create or update public claims only after a verified source supports the
   claim text and caveat.

## Safe Staging Content

Safe to commit here:

- Research pack titles and concise summaries.
- Public URLs and source metadata.
- Short editorial notes about verification status.
- Candidate-to-entity tags such as Pax Silica, Project Vault, FORGE, workforce,
  or concentration metrics.

Not safe to commit here:

- Restricted non-public source wording.
- Raw generated report text.
- Non-public meeting notes.
- Paid report excerpts.
- Personal details from non-public conversations.
