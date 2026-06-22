# PRODUCT — Rare Earth Readiness

Accepted product decisions. This file is the tie-breaker when a design or data
choice is ambiguous. If a proposed change conflicts with a decision below, the
decision wins until this file is deliberately changed.

_Decisions accepted: 2026-06-21. Status: V0 (rare earths + NdFeB)._

## Identity

- **Product name:** Rare Earth Readiness
- **Tagline:** Intelligence on rare-earth supply-chain readiness
- **Domain:** ree.jhyip.com
- **Repo:** rare-earth-readiness

## One-line summary

An editorial intelligence product that tracks whether non-China rare-earth
and NdFeB magnet initiatives are genuinely progressing — and where critical
bottlenecks exist.

## Core tension this resolves

The product was drifting two ways at once: narrow vs. broad coverage, and a
single reader vs. a four-lens "Buyer / Policy / Project / Workforce" chooser. The
chooser is the root cause of homepage bloat, a diffuse thesis, and no clear
call-to-action. Every decision below picks **one lane** and holds it.

## Terminology

"Mine-to-magnet" is useful descriptive shorthand for the full rare-earth supply
chain in body copy. It is not part of the product name or branding. Do not use it
in titles, navigation, page metadata, or CTAs.

---

## 1. Scope — strictly rare earths + NdFeB

V0 covers **only rare earths and NdFeB permanent magnets**. Other critical
minerals (lithium, cobalt, nickel, graphite, gallium, germanium) appear **only as
comparative context, never as coverage**. Do not expand unless explicitly asked.

- **Why:** The analytical edge — the downstream bottleneck and embedded tacit
  know-how — is specific to this chain and does not transfer cleanly to others.
- **Trade-off accepted:** We forgo the larger "all critical minerals" audience and
  its search traffic, and we will look narrow to generalists. Depth on one chain
  is the moat.

## 2. Primary reader — the de-risking analyst

One persona: the analyst who **advises capital or policy on rare-earth
de-risking** — a government/think-tank policy analyst and the corporate-strategy
or investor analyst who shares their information diet. Secondary: journalists who
cite us. **No multi-lens persona chooser.**

- **Why:** Our differentiators (workforce, tacit know-how, commissioning, QA,
  permitting) matter most to someone judging whether announcements are real.
- **Trade-off accepted:** We deprioritize plant operators (closest to ground
  truth) and procurement buyers (transactional needs). Serving them would pull us
  toward proprietary depth and a SaaS shape we have ruled out.

## 3. Job to be done — "tell me what's real"

Given the flood of announcements, help the reader **judge — fast and with sources
— where non-China mine-to-magnet capacity is real, fragile, or still aspirational.**
This is an **assessment** product, not an aggregator.

- **Why:** Aggregation is commoditized; calibrated assessment is the differentiated
  value.
- **Trade-off accepted:** We hold opinions and can be wrong in public, which raises
  the editorial bar (see Decision 8).

## 4. Single analytical thesis

> **Capital and policy are arriving; capability is the bottleneck.** Whether the
> West gets magnets depends less on financing and mines than on separations and
> metallurgy know-how, qualified plants, and customer qualification — the parts you
> cannot buy with a press release.

The tacit-know-how + qualification chokepoint is the spine. "China is
concentrated" is supporting context, not the headline. Homepage carries **one**
thesis, not three findings.

- **Trade-off accepted:** The thesis is falsifiable — if a Western plant qualifies
  at volume quickly, we must say the thesis has weakened. A safe, unfalsifiable
  thesis would add nothing.

## 5. The ten-second action — one CTA

A single primary call to action: **"View the readiness tracker" → the Tracker**
(the initiative → stage matrix, with the stage where China concentration
intensifies highlighted). Briefing and projects are quiet secondary links. Not
methodology, not sources, not a lens chooser.

- **Trade-off accepted:** Projects, Applications, and Workforce become secondary —
  one extra click for readers who came specifically for them. Four co-equal CTAs
  convert none.

## 6. Homepage contents — five blocks, nothing else

1. Hero H1: "Geopolitical urgency is growing. Can the non-China supply chain keep
   up?" + subhead: "Source-backed intelligence on how rare-earth projects are
   progressing and where critical bottlenecks exist." + primary CTA: "View the
   readiness tracker" + quiet secondary links to briefing and projects
2. Current read — 3 dated bullets
3. Signature exhibit (stage heat strip, full depth) — the click target.
   Presentation to be redesigned; content is not reduced.
4. "What changed" — last update, 1–2 items, dated
5. One primary CTA + quiet links to the rest

**Off the homepage:** LensCards, Insights, WatchPoints, ProjectSnapshot, hero
metrics grid (metrics move to the briefing page), the confidence/evidence
taxonomy lecture, "This is not…" caveats, the lens chooser, the full findings
essay, and the workforce/applications/timeline modules (each gets its own page).

- **Trade-off accepted:** A lean homepage risks reading as "thin" to experts;
  mitigated by one-click depth and a visible date on every claim.

## 7. Explicitly out of scope

- Other critical minerals as coverage (context only — see Decision 1)
- Real-time price, market, or trading data; dashboards; trading-terminal styling
- Individual private persons (institution-, role-, company-, and public-figure
  level only)
- Confidential-memo text, or private leads stated as public claims
- Prescriptive advice ("companies should…", "policymakers must…")
- Stock or investment recommendations
- V0 SaaS stack: auth, database, scraping, live APIs, Mapbox, charting library

- **Trade-off accepted:** Excluding price/market data and other minerals forgoes
  obvious traffic and the "one tracker for everything" ambition.

## 8. Evidence bar before anything is public

Every public claim must carry `sourceIds`, `claimType`, `evidenceStatus`,
`confidence`, and `asOfDate`, and link **at least one non-signal source**
(official, institutional-data, think-tank, company, news, academic, or
professional-association).

- Signal sources (OSINT, Reddit, LinkedIn, Substack, conference chatter) are
  **never the sole basis** for a public claim.
- Quantitative claims need a primary or institutional source, or are downgraded to
  "estimate."
- Claims load-bearing to the thesis (a "real vs. fragile" call) should carry **two
  independent sources** where feasible.
- `unverified-lead` and `contested` items may appear **only** when visibly labeled
  and never stated as fact.
- Confidential leads may guide research; their text is never committed or quoted.

- **Why:** This is the entire credibility basis of an assessment product. The data
  model already encodes these fields — the decision is to **enforce** them.
- **Trade-off accepted:** A hard bar slows publishing and sometimes blocks the most
  interesting thing a lead told us. That is the price of being trusted.

## 9. Navigation

- **Header nav:** Brief, Tracker, Projects, Applications, Workforce, Sources
- **Footer:** Methodology
- **Page titles:** "Page · Rare Earth Readiness"
- Chain, insights, and timeline pages are candidates for consolidation into
  existing pages in a future pass.

---

## How to use this file

- Before adding a page, module, or homepage block: does it serve Decision 2's
  reader doing Decision 3's job? If not, cut it or move it off the homepage.
- Before publishing a claim: does it clear Decision 8's bar?
- Before broadening coverage: re-read Decision 1. Broadening is a deliberate
  re-decision, not a default.

---

## Register

Product, with a brand-forward homepage and personal-portfolio context.

## Brand Personality

Authoritative · Premium · Precise

This is a personal-brand product, not tied to a company or organization. It
will be showcased on a personal portfolio. The craft of the interface is itself a
credential: it demonstrates research depth, analytical rigor, and the ability to
present complex intelligence beautifully.

Premium here means strong hierarchy, deliberate typography, custom analytical
visuals, careful spacing, and restrained interaction. It does not mean gradients,
excessive animation, decorative cards, gloss, or spectacle.

Voice: lead with the analytical conclusion. State uncertainty concisely whenever
it materially affects interpretation. Avoid repetitive defensive caveats and
self-negating phrases such as "this is not."

## References

References sit in a deliberate hierarchy:

- **The Economist data features** and **Our World in Data**: primary references
  for explanation and evidence presentation.
- **CSIS interactive reports** and **AI Futures Project**: references for
  interactive policy storytelling.
- **SemiAnalysis**: a reference for analytical depth, not visual imitation.
- **McKinsey Insights**: a reference for hierarchy only, not consultant-card
  layouts.

## Anti-references

- Crypto dashboards (CoinMarketCap, etc.): noisy, speculative, metric-heavy
- Generic SaaS dashboards: card grids, hero metrics, empty calories
- Bloomberg Terminal: density without editorial hierarchy
- Notion: too consumer-casual, no editorial authority
- AI slop: gradient text, identical card grids
- Generic beige editorial templates, especially uniform cream card grids with
  weak contrast and no domain-specific visual logic
- Repetitive uppercase tracked labels used as a default eyebrow on every section.
  The treatment is fine in itself; the problem is reflexive, repetitive use.

## Design Principles

1. **Evidence first.** Every substantive analytical claim earns its place with
   sources, dates, and confidence. Provenance is accessible without forcing
   dates, confidence labels, and citations into every visible sentence.
2. **Depth on demand.** Main insights are immediately clear to laypeople and
   experts alike. The next click answers the next question intelligently.
   Detail is one interaction away, never hidden but never competing.
3. **Earned opinion.** This is an assessment product, not an aggregator. The
   design conveys a confident editorial voice with direct, substantiated calls.
4. **Craft as credential.** Interface quality is proof of analytical rigor.
   Every detail signals thorough, careful work.
5. **Show the chain.** Use the rare-earth chain as the primary organizing model.
   Use charts and tables when they answer a specific analytical question rather
   than as generic dashboard decoration.

## Accessibility

- WCAG 2.1 AA: ≥4.5:1 contrast for body text, ≥3:1 for large text
- Keyboard navigable, screen-reader compatible
- `prefers-reduced-motion` respected on all animations
- No meaning encoded in color alone (shape, text, or icon as secondary signal)
