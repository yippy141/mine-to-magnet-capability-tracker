# Mine-to-Magnet Capability Tracker V6.1 Correction Pack

Purpose: adjust the V6 implementation plan to the actual repo state surfaced by Codex Prompt 0.

The audit shows that the current repo is behind the intended V6 architecture: stale V0 public copy remains, top navigation is incomplete, the planned tracker/chain/workforce/timeline routes do not yet exist, the validation script is scanning internal docs too broadly, and the visual-token refresh will not show until hard-coded zinc/white classes are converted.

This pack replaces the first part of V6. Do these correction passes before continuing to the visual-brief redesign.

## Decision
Do not continue straight into the V6 visual homepage. First run:

1. Branch/deployment sanity check
2. Public stale-copy and nav cleanup
3. Validation script scope fix
4. Route scaffolding for Tracker / Chain / Workforce / Timeline
5. Homepage-to-brief migration
6. Visual tokenization pass
7. Claude Design component integration, adapted to actual data paths

## Why
Broken nav and stale V0 copy are public credibility issues. Missing routes are architecture issues. Validation failure from docs/v6 is a tooling-scope issue, not a data-integrity issue. Hard-coded zinc/white utilities are a design implementation issue. Claude Design components are useful, but they must be adapted rather than copied blindly.
