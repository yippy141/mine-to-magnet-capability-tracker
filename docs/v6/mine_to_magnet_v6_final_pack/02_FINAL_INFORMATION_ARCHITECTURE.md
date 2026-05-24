# Final Information Architecture

## Principle

The homepage should answer “why should I care?” The rest of the site answers “show me the evidence.”

## Top navigation

Use five primary nav links only:

```txt
Brief | Tracker | Projects | Applications | Sources
```

Secondary links can live in the footer:

```txt
Chain | Workforce | Timeline | Methodology
```

Do not put every page in the top nav. Too many equal-weight links make the product feel like a documentation site.

## Routes

```txt
/              Visual brief and front door
/tracker       Policy-to-capability matrix
/projects      Facilities and project tracker
/applications  Material exposure screen
/sources       Source register

/chain         Mine-to-magnet chain, capabilities, roles
/workforce     Talent and process know-how evidence
/timeline      China controls and policy timeline
/methodology   Evidence standards and scope notes
```

## Homepage brief structure

Keep the homepage to 5–6 sections max.

### 1. Hero

**Headline:** Rare earths are a processing problem before they are a mining problem.

**Subhead:** China’s position strengthens as the chain moves from ore to refined oxides to permanent magnets. This brief tracks the facilities, policies, and workforce constraints behind non-China mine-to-magnet capacity.

**CTA row:**

- Read the brief
- Open the tracker
- See projects

### 2. The concentration step-up

One inline SVG chart:

```txt
Mined magnet rare earths    60% China
Refined magnet rare earths  91% China
Sintered magnets            94% China
```

Short readout:

> China’s advantage grows downstream. Mining matters, but separation and magnet manufacturing are where non-China supply is thinnest.

### 3. What changed

A short timeline strip:

```txt
2023 gallium / germanium controls
2025 February indium / tellurium / tungsten controls
2025 April medium / heavy rare-earth controls — active
2025 October broader rare-earth package — suspended, but important template
```

Short readout:

> The April 2025 controls are the live operating shock. The suspended October package shows how broader controls could reach equipment, technology, and foreign-made goods if reactivated.

### 4. Where non-China capacity is building

Use a compact project-stage grid, not long project cards.

Rows: MP Materials, Lynas, Iluka, Serra Verde, Neo, Noveon, e-VAC, USA Rare Earth, Caremag, Ucore.

Columns:

```txt
Mining | Concentrate | Separation | Metals / Alloys | Magnets | Recycling
```

Cell states:

```txt
Operating | Commissioning / construction | Announced / planned | Not present
```

Short readout:

> Non-China capacity is real but fragmented. The strongest nodes do not yet form a complete, scalable mine-to-magnet chain.

### 5. Where people and process know-how bind

Use the SupplyChainFlow diagram. Keep it compact.

Short readout:

> The workforce problem is not only the number of graduates. It is the operating knowledge needed to commission and run separation, metallization, powder, sintering, QA, EHS, and customer qualification systems.

### 6. What to watch next

Five watch points, each linking to a detail page:

1. Heavy-REE separation outside China.
2. Oxide-to-metal and alloy conversion.
3. Commercial qualification of non-China magnets.
4. Licensing delays under active Chinese controls.
5. Workforce programs tied to real plants, not only career maps.

## What moves off the homepage

Move these to `/chain` or `/workforce`:

- Full nine-stage card grid.
- Full capability card grid.
- Full role bottleneck grid.
- Long methodology disclaimers.

Move full policy matrix to `/tracker`.

Move long applications content to `/applications`.

Move long project cards to `/projects`.

## The `/brief` question

Do not create a separate `/brief` if `/` is already the brief. Make `/` the public brief. You can create `/briefing` later as a print-optimized version, but for launch, one landing experience is better.

