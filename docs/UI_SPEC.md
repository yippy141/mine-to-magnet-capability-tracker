# UI Spec - Visual Matrix, Not Spreadsheet

## Design target

The interface should feel like:

- Bloomberg policy intelligence
- Economist data feature
- high-end consulting briefing
- calm geopolitical research system

It should not feel like:

- SaaS dashboard
- crypto terminal
- academic database
- raw spreadsheet

## Homepage layout

### 1. Hero

Headline:

Mine-to-Magnet Capability Tracker

Subhead:

Can U.S. and allied rare-earth initiatives become operating capacity?

Three small metric cards:

- China share of magnet rare-earth refining
- China share of sintered permanent magnets
- U.S. mining engineering undergraduate decline

### 2. Key findings

Three cards:

1. The bottleneck is downstream.
2. Talent is embedded in capability, not separate from it.
3. Policy architecture is moving faster than workforce architecture.

### 3. Policy-to-capability matrix

Desktop view:

A table-like matrix with strong visual affordances.

Column ideas:

- Initiative
- Instrument
- Stages touched
- Required capabilities
- Workforce mechanism
- Operating evidence
- Risk
- Confidence

Make each row expandable. Expanded drawer includes:

- summary
- key claims
- risk note
- source list
- what would change this assessment

Mobile view:

Each row becomes a card.

### 4. Mine-to-magnet chain

Horizontal stage cards on desktop. Stacked cards on mobile.

Stages:

1. Mining
2. Beneficiation
3. Cracking / leaching
4. Separation into oxides
5. Metals / alloys
6. Powder production
7. Sintered NdFeB magnets
8. Component integration
9. Recycling

Each stage card shows:

- output
- 1-2 capabilities
- 1-2 role bottlenecks
- risk badge

### 5. Capability cards

Use cards with:

- capability name
- why it matters
- failure mode
- stage chips
- required roles
- transferability
- confidence

### 6. Talent and tacit know-how layer

A narrative module showing that talent is not just headcount.

Break talent into:

- formal education pipeline
- experienced plant operators
- process scale-up know-how
- quality/customer qualification experience
- EHS/permitting knowledge
- equipment maintenance and commissioning
- interdisciplinary engineering capacity

### 7. Role bottleneck cards

Cards grouped by severity:

- Very high
- High
- Medium

Each card shows:

- role
- stages
- rationale
- uncertainty
- evidence basis mini-grid

## Visual language

Use:

- subtle borders
- generous spacing
- neutral background
- restrained accent color
- typography hierarchy
- compact badges

Avoid:

- excessive gradients
- huge animations
- dashboard clutter
- fake real-time indicators
- neon colors

## Interaction plan

V0:

- static matrix
- CSS-only responsive layout
- optional details/summary for expanded drawers

V1:

- client-side filters by stage, risk, and workforce mechanism
- no database needed

V2:

- export / share views
- quarterly update archive
- signal log filters
