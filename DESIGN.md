---
name: Rare Earth Readiness
description: Intelligence on rare-earth supply-chain readiness
colors:
  oxblood: "#7E2B22"
  oxblood-soft: "#A6463B"
  tide: "#356B66"
  sonar: "#4FB3BF"
  confidence-high: "#2F5D4A"
  confidence-medium: "#9A6B27"
  confidence-low: "#6B6258"
  ink: "#1E1A16"
  ink-2: "#5A5249"
  paper: "#F4F0E6"
  paper-2: "#ECE7D9"
  rule: "#D8D1BE"
  deep-water: "#07100F"
  deep-water-2: "#0C1A17"
  deep-water-ink: "#EDEFEA"
  deep-water-muted: "#9DB0A8"
  deep-water-rule: "#1C2B27"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(2.5rem, 5vw, 3.75rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  title:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.3
  body:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  sm: "2px"
  md: "4px"
spacing:
  section-x: "1.5rem"
  section-x-lg: "2.5rem"
  section-y: "4rem"
  section-y-lg: "6rem"
  card: "1.5rem"
  gap-grid: "1px"
components:
  badge-confidence-high:
    backgroundColor: "#ecfdf5"
    textColor: "#2F5D4A"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  badge-confidence-medium:
    backgroundColor: "#fffbeb"
    textColor: "#9A6B27"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  badge-confidence-low:
    backgroundColor: "#f5f5f0"
    textColor: "#6B6258"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  badge-risk:
    backgroundColor: "#fef2f2"
    textColor: "#7E2B22"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  filter-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    padding: "4px 12px"
  filter-chip-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "4px 12px"
---

# Design System: Rare Earth Readiness

> **Authority order.** When guidance conflicts, follow this precedence:
> CONSTITUTION > PRODUCT.md > DESIGN.md > .impeccable/design.json.

## 1. Overview

**Creative North Star: "The Analyst's Dossier"**

Two registers sit on top of each other and never blur.

The **reading room** is where analysis lives: warm archival paper, an editorial serif carrying the argument, mono type marking the evidence, hairline rules for structure. This register governs the tracker, projects, applications, workforce, and sources pages. Every element earns its place through evidence, not decoration. The interface is calm when scanning and dense when drilling. It rewards the reader who stays, without punishing the one who skims.

The **deep water** is where atmosphere and personality live: an oceanic near-black surface, the homepage front door, the single place where motion and presence are permitted. The homepage carries the product thesis, the signature stage-heat-strip exhibit, and a current-read briefing. It is brand-forward and portfolio-grade. It is also the only surface where ambient motion (slow, tidal, 400-900ms) is allowed.

The boundary is strict. Deep water does not leak into the reading room. Reading-room sobriety does not constrain the homepage. Typography encodes the north star directly: the serif voice carries the analysis (confident presentation); the mono layer carries the evidence (humble architecture). When you see mono type, the machinery is being shown honestly.

This system explicitly rejects: crypto-dashboard noise, SaaS card grids with hero metrics, Bloomberg-style density without hierarchy, consumer-casual interfaces, and any visual pattern that reads as AI-generated.

**Key Characteristics:**
- Two explicit registers (reading room, deep water) with no blending
- Serif-driven editorial hierarchy: Newsreader carries analysis, IBM Plex Mono carries provenance
- Evidence is native: source attribution, confidence badges, and dated claims are first-class UI elements
- Flat by default: depth from tonal layering and hairline rules, never shadows
- Supply-chain color is functional, never decorative: every accent maps to a data concept
- Printable: the briefing page renders cleanly on letter-size paper

## 2. Colors

Two palettes, one per register. Color is never decorative. Every accent use maps to a data role or interaction state.

### Primary

- **Oxblood** (#7E2B22): The single sharp accent across both registers. Primary actions, links, the visual anchor. Appears on fewer than 10% of any given screen. Its rarity is the point.
- **Oxblood Soft** (#A6463B): Hover and lighter state of the primary accent. Used for link hover underlines and interactive feedback.

### Secondary

- **Tide** (#356B66): Oceanic teal. Sparing use in the reading room (downstream supply-chain stages). Carries more weight in deep water as a secondary atmospheric note.
- **Sonar** (#4FB3BF): Rare highlight. Deep-water register only. Never in the reading room.

### Tertiary

- **Confidence High** (#2F5D4A): Deep green-slate. The top level of whichever single dimension a label names (high confidence, or confirmed evidence, or low risk). One green token never asserts all three at once. Calm, not celebratory.
- **Confidence Medium** (#9A6B27): Ochre. The middle level of whichever single dimension a label names (medium confidence, partially-supported evidence, or medium risk). Direction is clear but sourcing is thin.
- **Confidence Low** (#6B6258): Warm gray. The lowest level of whichever single dimension a label names (low confidence, or an unverified lead). Visible but muted.

### Neutral: Reading Room

- **Ink** (#1E1A16): Primary text. Warm near-black, never pure black.
- **Ink 2** (#5A5249): Secondary text, metadata, muted labels.
- **Paper** (#F4F0E6): Primary surface. Warm archival ivory, never pure white.
- **Paper 2** (#ECE7D9): Card and panel surface. Slightly deeper, sits visually forward.
- **Rule** (#D8D1BE): Hairline borders, dividers, grid lines.

### Neutral: Deep Water

- **Abyss** (#07100F): Primary surface. Blue-green-black.
- **Abyss Panel** (#0C1A17): Card and panel surface on dark.
- **Deep Water Ink** (#EDEFEA): Primary text on dark. Off-white, slightly cool.
- **Deep Water Muted** (#9DB0A8): Secondary text on dark. Sea-gray.
- **Deep Water Rule** (#1C2B27): Borders on dark.

### Named Rules

**The Functional Color Rule.** Every accent color maps to a data concept (confidence level, risk rating, evidence status, supply-chain stage). Never use oxblood, tide, confidence-high, confidence-medium, or confidence-low for decoration. If a color appears without a data reason, remove it.

**The Register Boundary Rule.** Sonar (#4FB3BF) is deep-water only. Paper/ink tokens do not appear on deep-water surfaces. Deep-water tokens do not appear in reading-room pages. The homepage is the boundary; it lives in deep water.

**The One Accent Rule.** Oxblood is the only sharp accent. It never competes with a second saturated color on the same surface. If two saturated colors appear simultaneously (other than in a badge or data visualization), one is wrong.

**The Separate Dimensions Rule.** Four semantic dimensions stay distinct and are never collapsed into one signal: confidence, evidence or claim status, operating status, and risk. A single color token does not simultaneously assert high confidence, operational status, and low risk. Each dimension carries an explicit text label and is never communicated by color alone.

## 3. Typography

**Display & Body Font:** Newsreader (with Georgia, serif fallback). An editorial serif designed for screen reading. Use its optical sizing.
**Chrome Font:** IBM Plex Sans (with ui-sans-serif, system-ui fallback). Technical and humanist. Navigation, labels, buttons, metadata, captions.
**Evidence Font:** IBM Plex Mono (with ui-monospace, monospace fallback). Source IDs, confidence ratings, coordinates, status tags, dates: anything from the evidence layer.

**Character:** Three typefaces, three voices. Newsreader carries the analysis with the authority of a policy brief. IBM Plex Sans handles the chrome: navigation, buttons, card titles, anything structural where the reader is orienting, not reading. IBM Plex Mono marks the evidence layer: when you see mono type, the machinery is being shown honestly. The serif says "here is what we think." The mono says "here is why."

### Hierarchy

- **Display** (400, clamp(2.5rem, 5vw, 3.75rem), line-height 1.1, tracking -0.02em): Page-level headlines only. Newsreader. One per page. The homepage hero may go larger, up to 6-8x body. Inner pages stay restrained.
- **Headline** (400, 1.875rem stepping to 2.25rem, line-height 1.25, tracking -0.015em): Section titles. Newsreader. Introduces a new analytical block.
- **Title** (500, 1.125rem, line-height 1.3): Card headings, article titles, disclosure summaries, nav labels. IBM Plex Sans. The structural voice.
- **Body** (400, 1.125rem / 18px, line-height 1.65): Narrative text, claim descriptions, analytical prose. Newsreader. Long reading should feel unhurried. Cap at 65-75ch line length.
- **Small** (400, 0.875rem / 14px, line-height 1.5): Metadata, small print. IBM Plex Sans or IBM Plex Mono depending on content type.
- **Label** (500, 0.875rem / 14px, IBM Plex Mono, tracking 0.04em): Eyebrow labels, badge text, dates, counts, filter chips. The evidence voice of the system. Uppercase only when the label is a structural marker (navigation, section eyebrow), not by default.

### Named Rules

**The Three Voices Rule.** Newsreader is for reading (analysis, headlines, body copy). IBM Plex Sans is for chrome (buttons, navigation, card titles, metadata labels). IBM Plex Mono is for evidence (source IDs, confidence, dates, status tags, badge text). Never use mono for body copy. Never use serif for buttons or navigation. Never use sans for evidence apparatus. Newsreader is the default analytical voice, but dense tables, compact product descriptions, controls, and other interfaces where serif body text reduces scanability may use IBM Plex Sans.

**The Single-Eyebrow Rule.** Each section gets at most one eyebrow label (mono, with an oxblood accent line when appropriate). Sections without a natural label get none. Eyebrows are not mandatory scaffolding.

## 4. Elevation

This system is flat by default. No drop shadows appear on cards, containers, or interactive elements in the reading room.

**Reading room:** Depth is conveyed through tonal layering. Alternating paper (#F4F0E6) and paper-2 (#ECE7D9) between sections creates subtle stacking. Hairline rules (1px, --rule) provide structure. The gap-px grid pattern (CSS grid with a rule-colored background and gap-px) creates implicit grid lines between cells without any shadow.

**Deep water:** Depth comes from gradient and atmospheric fog, not drop shadows. Layers are distinguished by surface tone (#07100F vs #0C1A17) and border darkness.

### Named Rules

**The No-Shadow Rule.** Shadows are prohibited on cards, sections, and containers in both registers. If an element needs to stand out, use a border, a background shift, or typographic weight. The one exception: print styles may add a faint shadow for separation where tonal alternation is lost on paper.

## 5. Components

### Badges

The system's primary evidence-encoding element. Semantic tones map directly to the evidence contract: confidence levels, risk ratings, evidence status, and operating stage. Always IBM Plex Mono, 14px, with a 1px inset ring border. Calm, never an alarm.

- **Shape:** Barely rounded (2px radius)
- **Sizing:** Default (px-2 py-0.5 text-sm); compact (px-1.5 py-0.5 text-xs) for inline use
- **Tones:** confidence-high (green-slate bg + text), confidence-medium (ochre bg + text), confidence-low (warm gray bg + text), risk (oxblood bg + text)
- **States:** Static. Badges are read-only indicators, not interactive.

### Status Tags

Claim-status indicators from the evidence contract. Dashed border and muted fill for mock data, solid for everything else.

- **confirmed:** Solid, confidence-high tint
- **reported:** Solid, confidence-medium tint
- **projected:** Solid, confidence-low tint
- **mock:** Dashed border, muted fill, visibly different from real data

### Filter Chips

IBM Plex Mono toggle controls for filtering projects, sources, and data views.

- **Shape:** Barely rounded (2px radius), 1px border
- **Default:** Paper background, ink-2 text, rule border
- **Hover:** Border darkens, text to ink
- **Active:** Inverted: ink background, paper text
- **Transition:** `transition-colors`, 150ms

### Cards and Containers

Not traditional cards. Containers are grid cells defined by hairline rules.

- **Corner style:** Sharp or barely rounded (4px max)
- **Background:** Paper or paper-2 depending on section context
- **Border:** 1px hairline in --rule, part of the parent grid's gap-px pattern
- **Internal padding:** 1.5rem standard, 1.75rem for larger containers
- **No shadow, no hover elevation change**

### Navigation

- **Header:** IBM Plex Sans, medium weight. Muted default, ink on hover. No underlines, no background change. The product name may use Newsreader for editorial character.
- **Footer:** Same typographic treatment. Secondary links grouped with metadata (source/claim/initiative counts in mono).
- **In-page CTAs:** Underline-styled links with rule-colored decoration, underline-offset 6px, thickened to 2px. Hover shifts underline to oxblood. Arrow suffix.

### Disclosure (Details/Summary)

Progressive disclosure is the primary drill-down pattern. Not modals, not drawers.

- **Summary:** Full-width, padded (py-6 to py-7), subtle hover background
- **Caret:** Rotates 90 degrees on open with transition-transform
- **Expanded content:** Grid layout below the summary, generous bottom padding

### Stage Heat Strip

The signature exhibit: a 9-column grid representing the mine-to-magnet supply chain. This is the product's analytical centerpiece and the primary click target from the homepage.

- **Layout:** 9-column grid with gap-px grid lines on large screens
- **Risk indicator:** 2px colored bar at top of each cell (confidence-high / confidence-medium / oxblood mapping)
- **Stage number:** IBM Plex Mono, 20px, font-light, 40% opacity
- **Content:** Stage name (IBM Plex Sans, medium weight), analytical question (Newsreader, body size)

### Homepage: Deep Water Register

The homepage operates in the deep-water register. Components here use dark surfaces, light text, and are permitted ambient motion (400-900ms, ease-out, tidal feel). The homepage carries exactly five blocks per PRODUCT.md:

1. Hero with thesis headline + primary CTA
2. Current read (3 dated bullets)
3. Stage heat strip (full depth, the click target)
4. What changed (last update, 1-2 items)
5. Closing CTA + quiet secondary links

Motion on the homepage respects `prefers-reduced-motion` and provides a still fallback. Spring animation is permitted only lightly. No bounce on serious content.

## 6. Do's and Don'ts

### Do:

- **Do** use Newsreader as the default voice for analytical text: headlines, body copy, claim descriptions. IBM Plex Sans may carry dense tables, compact product descriptions, controls, and other interfaces where serif text reduces scanability.
- **Do** use IBM Plex Mono exclusively for evidence apparatus: source IDs, confidence labels, dates, badge text, status tags. When a reader sees mono, they know they are looking at the machinery.
- **Do** use oxblood (#7E2B22) only as a visual anchor: the eyebrow accent line, link hover underlines, primary action buttons. Its rarity is what makes it register.
- **Do** alternate section backgrounds between paper (#F4F0E6) and paper-2 (#ECE7D9) for rhythm.
- **Do** use the gap-px grid pattern for structured data (stage strip, current read, project grids). It creates order without decoration.
- **Do** make every substantive analytical claim traceable to a source. Keep provenance accessible at the point of use, but do not visibly repeat source, date, and confidence beside every sentence.
- **Do** use `<details>` for progressive disclosure. Modals are a last resort.
- **Do** keep body text at 65-75ch max width for readability.
- **Do** test every page in print view. The briefing page must render cleanly on letter paper.
- **Do** enforce the evidence contract: every public claim traces to a source record, every confidence label uses the three-level scale (high, medium, low), mock data is visibly labeled and never mistaken for real.

### Don't:

- **Don't** use Geist, Inter, Roboto, Space Grotesk, Poppins, Montserrat, or system-ui as a deliberate brand choice. These are banned.
- **Don't** add drop shadows to cards, containers, or sections. Depth is tonal, not elevated.
- **Don't** use accent colors for decoration. Every accent use must map to a data concept.
- **Don't** apply border-radius greater than 4px to any element except full-pill tags. This is an editorial system, not a bubbly one.
- **Don't** use purple, indigo, or violet gradients. No neon. No glassmorphism. No gradient text.
- **Don't** use pure black (#000000) or pure white (#FFFFFF). Use ink (#1E1A16) and paper (#F4F0E6).
- **Don't** use traffic-light red/yellow/green for confidence. Use the evidence-contract colors (green-slate, ochre, warm gray).
- **Don't** build a centered hero with a gradient-filled headline, oversized pill buttons, or a three-up row of big rounded feature cards with icons on top.
- **Don't** let deep-water tokens (sonar, abyss surfaces) leak into reading-room pages, or reading-room tokens (paper, warm ink) into the homepage.
- **Don't** make it look like a crypto dashboard, a SaaS dashboard, a Bloomberg Terminal, or Notion.
- State material uncertainty whenever it affects interpretation. Avoid repetitive defensive caveats and self-negating phrases.
- **Don't** add border-left stripes as accent decoration on cards or callouts.
- **Don't** use uppercase tracked eyebrows on every section. One per section maximum, and only when the label carries real information.
- **Don't** present mock or placeholder data as real. Mock is always visibly labeled and styled differently (dashed border, muted fill).
