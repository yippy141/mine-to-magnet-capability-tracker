# 03 - Visual Design System

## Why V3 feels AI-generated

V3 uses many repeated white cards, thin borders, uppercase mono labels, and badges. This is coherent but generic. It also gives equal visual weight to every data field.

## V4 visual direction

Name: **Industrial editorial**

Mood:
- policy memo precision
- material texture
- factory schematic
- magazine feature

## Palette

Use warm and material-inspired colors rather than pure SaaS neutrals.

Suggested CSS variables:

```css
:root {
  --paper: #f7f2e8;
  --paper-soft: #fbf8f1;
  --ink: #191713;
  --muted: #6f6a5f;
  --line: #ded6c8;
  --oxide: #b65f3a;
  --magnet: #345e5a;
  --rare: #7b6aa8;
  --risk: #9f3a32;
  --signal: #c5912f;
  --ok: #3f6f57;
}
```

Do not add loud gradients. Use small accents and typographic contrast.

## Typography

- Keep clean sans-serif for body.
- Use mono sparingly for source IDs, dates, and status labels.
- Stop using mono uppercase everywhere; it makes everything feel like metadata.
- Use larger editorial headings and short body copy.

## Components to create

### `InsightPanel`
A large editorial callout for one major insight.

Fields:
- eyebrow
- title
- body
- metric or status
- link

### `LensCard`
Entry card for user journeys.

Examples:
- I buy components
- I brief policy
- I track projects
- I study workforce

### `StageRail`
A horizontal chain map with stages as segments.

Each segment shows:
- stage name
- risk intensity
- one phrase diagnosis

Clicking or selecting opens a side panel.

### `EvidenceDrawer`
Expandable drawer used across pages.

Tabs:
- Readout
- Evidence
- Watch next
- Sources

### `SourcePill`
Compact source link. Do not turn every metadata tag into a badge.

## Badge discipline

Badges should only show:
- risk
- operating evidence
- confidence when relevant

Do not badge every geography, mineral, stage, and source type in the main reading flow.
