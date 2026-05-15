export type Insight = {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  body: string;
  whyItMatters: string;
  claimIds: string[];
  sourceIds: string[];
  homepage: boolean;
};

export const insights: Insight[] = [
  {
    id: "insight-downstream-concentration",
    number: "01",
    eyebrow: "Chain concentration",
    title: "Concentration rises as you move downstream.",
    body: "Ore is the least concentrated part of the rare-earth chain. The bottleneck sits in cracking, separation, metals and alloy, powder, and sintered magnet production — where China holds the dominant share and where rebuilding capacity outside it requires plants, processes, and people that are not transferable on paper.",
    whyItMatters:
      "Reading a deficit at the mine misses the harder problem. Capacity outside China is most fragile at the separation and magnet end, not at feedstock.",
    claimIds: [
      "claim-china-refining-share",
      "claim-china-sintered-magnet-share",
      "claim-iea-2024-china-refined-magnet-ree-share",
      "claim-iea-2024-china-sintered-magnet-share",
      "claim-downstream-bottleneck",
    ],
    sourceIds: [
      "src-usgs-mcs-rare-earths",
      "src-iea-rare-earth-elements-2026",
    ],
    homepage: true,
  },
  {
    id: "insight-non-china-narrow",
    number: "02",
    eyebrow: "Operating capacity",
    title: "Non-China capacity is real but narrow.",
    body: "A small set of plants — MP Materials, Lynas, Iluka Eneabba, Solvay La Rochelle, Neo Silmet, Noveon, Serra Verde — now produce separated oxides, metals, or sintered magnets at commercial scale outside China. The set is growing but remains thin at each step, especially in heavy rare-earth separations and in customer-qualified magnet output.",
    whyItMatters:
      "Headcounts of announcements overstate redundancy. The operating set is concentrated in a handful of facilities, and one outage propagates fast.",
    claimIds: [
      "claim-project-mp-integrated-platform",
      "claim-project-lynas-integrated-platform",
      "claim-project-iluka-eneabba-refinery",
      "claim-project-noveon-san-marcos",
      "claim-project-neo-silmet-narva",
      "claim-project-serra-verde-pela-ema",
    ],
    sourceIds: [
      "src-mp-materials-mountain-pass",
      "src-lynas-about-us",
      "src-iluka-eneabba-fid",
      "src-noveon-san-marcos-grand-opening",
      "src-neo-silmet-hree-line",
      "src-serra-verde-commercial-production",
    ],
    homepage: false,
  },
  {
    id: "insight-april-live-october-suspended",
    number: "03",
    eyebrow: "Export controls",
    title: "April is the live shock. October is the suspended template.",
    body: "The April 2025 MOFCOM controls on seven medium and heavy rare earths plus listed magnet inputs are the active licensing regime. The broader October 2025 package — adding extraterritorial reach, equipment, and technology — was announced, then suspended in November 2025. Treat April as the live constraint and October as the template that can be reactivated.",
    whyItMatters:
      "Conflating the two understates current friction or overstates resolution. The right read is one rule in force and a second rule held in reserve.",
    claimIds: [
      "claim-china-export-controls-2025-apr",
      "claim-china-april-2025-magnet-materials-listed",
      "claim-china-october-2025-package-suspended",
    ],
    sourceIds: [
      "src-mofcom-china-export-2025-04",
      "src-mofcom-rare-earth-equipment-materials-2025-10",
      "src-mofcom-october-controls-suspension-2025-11",
    ],
    homepage: true,
  },
  {
    id: "insight-ai-hardware-broader-than-chips",
    number: "04",
    eyebrow: "Applications exposure",
    title: "AI hardware exposure is wider than chips.",
    body: "Rare-earth and adjacent critical-material exposure in AI hardware sits in optical transceivers and laser sources, dielectric and electro-optic oxides, magnet-based motors and actuators, wide-bandgap power devices, and specialty coatings — not only in the logic and memory silicon that dominates the public conversation.",
    whyItMatters:
      "Procurement and policy framed around 'chips' miss the input families where supplier concentration and qualification depth actually bite.",
    claimIds: [
      "claim-application-rare-earth-laser-dopants",
      "claim-application-ree-permanent-magnets-ai-hardware",
      "claim-application-electro-optic-dielectric-oxides",
      "claim-application-functional-rare-earth-oxides",
    ],
    sourceIds: [
      "src-coherent-rare-earth-doped-fiber",
      "src-broadcom-ai-optical-components-2024",
      "src-lumentum-data-center-products",
      "src-infineon-ai-psu-gan",
      "src-agc-yttria-coating",
    ],
    homepage: false,
  },
  {
    id: "insight-workforce-layered",
    number: "05",
    eyebrow: "Workforce",
    title: "Workforce risk is layered, not a single headcount gap.",
    body: "The U.S. and allied talent constraint is several distinct shortfalls stacked: shrinking mining and metallurgical engineering pipelines, thin commercial-scale separations and sintering operators, scarce commissioning and qualification leads, and limited EHS and permitting capacity. Each layer has different lead times and different fixes.",
    whyItMatters:
      "Treating workforce as one number — engineers, or operators, or PhDs — produces interventions that miss the actual binding role.",
    claimIds: [
      "claim-us-mining-eng-decline",
      "claim-nasem-us-mining-engineering-undergrads-2023",
      "claim-workforce-policy-gap",
    ],
    sourceIds: [
      "src-nasem-mineral-resources-workforce",
      "src-bls-mining-geological-engineers-ooh",
      "src-jining-rare-earth-talent-gap-2025",
      "src-mihr-canadian-mining-outlook-2024",
    ],
    homepage: true,
  },
  {
    id: "insight-policy-vs-operations",
    number: "06",
    eyebrow: "Policy vs. operations",
    title: "Policy architecture is more visible than operating mechanisms.",
    body: "Allied financing vehicles, ministerials, and workforce programs — Project Vault, the PAx Silica fund, FORGE, the DOE Critical Materials career map, NETL's workforce portfolio — are accumulating quickly. The operating evidence behind them — disbursement, license processing, customer-qualified output, retained staff — lags and is harder to read from the outside.",
    whyItMatters:
      "Announcement density is not implementation. The watch is whether vehicles convert into operating throughput.",
    claimIds: [
      "claim-pax-silica-official",
      "claim-pax-silica-fund-intent",
      "claim-project-vault-official",
      "claim-forge-launched",
      "claim-doe-career-map-launched",
      "claim-netl-cmm-workforce-portfolio",
    ],
    sourceIds: [
      "src-state-pax-silica-initiative",
      "src-state-pax-silica-fund",
      "src-exim-project-vault",
      "src-doe-critical-materials",
      "src-doe-critical-materials-career-map",
      "src-netl-cmm-workforce-development",
    ],
    homepage: false,
  },
];

export const homepageInsights = insights.filter((i) => i.homepage);
