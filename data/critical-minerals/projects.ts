export type ProjectOperatingEvidence =
  | "announced"
  | "construction"
  | "commissioning"
  | "commercial-production"
  | "operating"
  | "mixed";

export type RareEarthProject = {
  id: string;
  name: string;
  company: string;
  geography: string;
  stageIds: string[];
  announcedCapacity?: string;
  currentStatus: string;
  operatingEvidence: ProjectOperatingEvidence;
  keyRisks: string[];
  workforceSignals?: string[];
  claimIds: string[];
  sourceIds: string[];
  confidence: "high" | "medium" | "low";
  caveat: string;
};

export const projects: RareEarthProject[] = [
  {
    id: "project-mp-mountain-pass-independence-10x",
    name: "Mountain Pass / Independence / Northlake 10X",
    company: "MP Materials",
    geography: "California and North Texas, United States",
    stageIds: [
      "stage-mining",
      "stage-beneficiation",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-powder-production",
      "stage-sintered-magnets",
      "stage-recycling",
    ],
    announcedCapacity:
      "10X is expected to contribute to roughly 10,000 metric tons per year of total MP U.S. NdFeB magnet capacity once operational.",
    currentStatus:
      "Mountain Pass and Independence are operating assets; Northlake 10X is a planned expansion with commissioning expected later.",
    operatingEvidence: "mixed",
    keyRisks: [
      "Scaling from operating assets to 10X nameplate magnet capacity.",
      "Heavy rare-earth availability and qualification for high-coercivity magnets.",
      "Customer qualification and sustained production yield during ramp-up.",
    ],
    workforceSignals: [
      "The 10X release cites more than 1,500 planned direct manufacturing and engineering jobs.",
      "MP frames North Texas manufacturing depth as part of the site-selection logic.",
    ],
    claimIds: ["claim-project-mp-integrated-platform"],
    sourceIds: [
      "src-mp-materials-mountain-pass",
      "src-mp-materials-independence",
      "src-mp-materials-10x-northlake",
    ],
    confidence: "high",
    caveat:
      "Do not treat the 10X capacity figure as current operating output; it is tied to a planned campus and later commissioning.",
  },
  {
    id: "project-lynas-mt-weld-kalgoorlie-malaysia-seadrift",
    name: "Mt Weld / Kalgoorlie / Malaysia / Seadrift",
    company: "Lynas Rare Earths",
    geography: "Western Australia, Malaysia, and Texas, United States",
    stageIds: [
      "stage-mining",
      "stage-beneficiation",
      "stage-cracking-leaching",
      "stage-separation-oxides",
    ],
    currentStatus:
      "Integrated operating chain across Mt Weld, Kalgoorlie, and Malaysia, with Seadrift in development.",
    operatingEvidence: "mixed",
    keyRisks: [
      "Integration of Kalgoorlie cracking and leaching with downstream separation.",
      "U.S. Seadrift project timing, permitting, and funding conversion.",
      "Residue management, community acceptance, and feedstock flexibility.",
    ],
    workforceSignals: [
      "Lynas cites Kalgoorlie's skilled residential workforce as a site attribute.",
      "The Seadrift update cites proximity to a skilled workforce as part of site selection.",
    ],
    claimIds: ["claim-project-lynas-integrated-platform"],
    sourceIds: [
      "src-lynas-about-us",
      "src-lynas-kalgoorlie",
      "src-lynas-us-project-update",
    ],
    confidence: "high",
    caveat:
      "This entry mixes operating and development assets; Seadrift is not counted as operating U.S. separation capacity.",
  },
  {
    id: "project-iluka-eneabba",
    name: "Eneabba Rare Earths Refinery",
    company: "Iluka Resources",
    geography: "Eneabba, Western Australia",
    stageIds: ["stage-beneficiation", "stage-separation-oxides"],
    announcedCapacity:
      "17.5 thousand tonnes per annum TREO modeled capacity; Iluka also cites 23 thousand tonnes per annum plant capacity with all circuits fully utilised.",
    currentStatus:
      "Refinery under construction, with current company materials pointing to expected commissioning in 2027.",
    operatingEvidence: "construction",
    keyRisks: [
      "Schedule and capital-cost discipline through construction and commissioning.",
      "Solvent-extraction scale-up and product finishing at commercial specification.",
      "Long-term feedstock availability beyond the Eneabba stockpile.",
    ],
    workforceSignals: [
      "Iluka says the refinery will employ about 270 people once operational.",
      "Company materials cite a peak construction workforce of roughly 700 to 900 people.",
    ],
    claimIds: ["claim-project-iluka-eneabba-refinery"],
    sourceIds: [
      "src-iluka-eneabba-resource-development",
      "src-iluka-eneabba-fid",
    ],
    confidence: "high",
    caveat:
      "Capacity is source-backed, but it is not yet operating capacity until commissioning and routine production are visible.",
  },
  {
    id: "project-serra-verde-pela-ema",
    name: "Pela Ema",
    company: "Serra Verde Group",
    geography: "Minaçu, Goiás, Brazil",
    stageIds: ["stage-mining", "stage-beneficiation"],
    currentStatus:
      "Commercial production of mixed rare-earth concentrate from Phase I began in early 2024.",
    operatingEvidence: "commercial-production",
    keyRisks: [
      "Sustained ramp-up and optimization of ionic-clay processing.",
      "Conversion of mixed concentrate into separated oxides outside Asia.",
      "Expansion timing and commercial terms under changing ownership and offtake structures.",
    ],
    claimIds: ["claim-project-serra-verde-pela-ema"],
    sourceIds: [
      "src-serra-verde-operations",
      "src-serra-verde-commercial-production",
    ],
    confidence: "high",
    caveat:
      "The selected company sources confirm commercial production and magnetic rare-earth scope, but not a detailed audited output run rate.",
  },
  {
    id: "project-neo-silmet-narva",
    name: "Silmet / Narva",
    company: "Neo Performance Materials",
    geography: "Sillamäe and Narva, Estonia",
    stageIds: ["stage-separation-oxides", "stage-sintered-magnets"],
    currentStatus:
      "Narva magnet facility opened in 2025; Silmet heavy rare-earth separation line was announced as commissioned in 2026.",
    operatingEvidence: "commissioning",
    keyRisks: [
      "Moving from opening and commissioning milestones to stable routine output.",
      "Customer qualification for European automotive and wind customers.",
      "Feedstock security for heavy rare-earth separation and magnet production.",
    ],
    claimIds: ["claim-project-neo-silmet-narva"],
    sourceIds: ["src-neo-narva-opening", "src-neo-silmet-hree-line"],
    confidence: "high",
    caveat:
      "Opening and commissioning are meaningful evidence, but throughput, yield, and customer qualification need separate monitoring.",
  },
  {
    id: "project-noveon-san-marcos",
    name: "San Marcos Magnet Facility",
    company: "Noveon Magnetics",
    geography: "San Marcos, Texas, United States",
    stageIds: ["stage-sintered-magnets", "stage-recycling"],
    currentStatus:
      "Company-reported active sintered NdFeB magnet production using magnet-to-magnet recycling.",
    operatingEvidence: "operating",
    keyRisks: [
      "Public evidence of sustained throughput and product mix is limited.",
      "Scrap and end-of-life magnet feedstock availability.",
      "Customer qualification and defense-compliance documentation.",
    ],
    workforceSignals: [
      "Noveon's grand-opening article described a team of 65 at the time of opening.",
    ],
    claimIds: ["claim-project-noveon-san-marcos"],
    sourceIds: ["src-noveon-san-marcos-grand-opening", "src-noveon-dfars"],
    confidence: "medium",
    caveat:
      "The operating claim is company-sourced; public capacity and independent output evidence remain thin.",
  },
  {
    id: "project-evac-sumter",
    name: "Project Eagle / Sumter Magnet Facility",
    company: "e-VAC Magnetics / VAC Group",
    geography: "Sumter, South Carolina, United States",
    stageIds: ["stage-sintered-magnets"],
    currentStatus:
      "Company page says the facility opened in fall 2025 and is scaling toward full capacity in early 2026.",
    operatingEvidence: "commissioning",
    keyRisks: [
      "Separating company-reported start-up status from independently verified output.",
      "Raw-material and oxide supply for NdFeB production.",
      "Customer qualification and delivery performance during ramp-up.",
    ],
    claimIds: ["claim-project-evac-sumter"],
    sourceIds: ["src-evac-magnetics-sumter", "src-doe-evac-ea-fonsi"],
    confidence: "medium",
    caveat:
      "DOE environmental materials support project scope and location, but not commercial output or a financing decision.",
  },
  {
    id: "project-usare-stillwater-round-top",
    name: "Stillwater / Round Top",
    company: "USA Rare Earth",
    geography: "Oklahoma and Texas, United States",
    stageIds: [
      "stage-mining",
      "stage-beneficiation",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    announcedCapacity:
      "Phase 1a is expected to ramp to 600 mtpa by late 2026; 1,200 mtpa active Stillwater capacity is anticipated in early 2027.",
    currentStatus:
      "Stillwater Phase 1a magnet production has been commissioned; Round Top remains development-stage feedstock.",
    operatingEvidence: "commissioning",
    keyRisks: [
      "Stillwater ramp-up from commissioning to customer deliveries.",
      "Feedstock availability before Round Top is developed.",
      "Round Top permitting, financing, and technical scale-up.",
    ],
    workforceSignals: [
      "USA Rare Earth says the Stillwater process is managed by more than 100 facility employees.",
    ],
    claimIds: ["claim-project-usare-stillwater-round-top"],
    sourceIds: ["src-usare-stillwater-phase-1a", "src-usare-operations"],
    confidence: "high",
    caveat:
      "Stillwater has commissioning evidence; Round Top is not yet an operating mine or processing source.",
  },
  {
    id: "project-caremag-lacq",
    name: "Caremag Lacq",
    company: "Carester / Caremag",
    geography: "Lacq, Nouvelle-Aquitaine, France",
    stageIds: ["stage-separation-oxides", "stage-recycling"],
    announcedCapacity:
      "Designed to recycle 2,000 tonnes of magnets and refine 5,000 tonnes of mining concentrates annually, producing 600 tonnes of Dy/Tb oxides and 800 tonnes of Nd/Pr oxides.",
    currentStatus:
      "Financed and under development, with operations expected by late 2026.",
    operatingEvidence: "construction",
    keyRisks: [
      "Commissioning a first-of-kind European heavy rare-earth recycling and refining flow.",
      "Availability and collection of end-of-life magnet feedstock.",
      "Customer qualification of recycled and refined oxides.",
    ],
    claimIds: ["claim-project-caremag-lacq"],
    sourceIds: ["src-carester-caremag-launch", "src-carester-our-plant"],
    confidence: "high",
    caveat:
      "Source-backed capacity is planned capacity; operating proof depends on start-up and routine production.",
  },
  {
    id: "project-ucore-louisiana-smc",
    name: "Louisiana Strategic Metals Complex",
    company: "Ucore Rare Metals",
    geography: "Alexandria, Louisiana, United States",
    stageIds: ["stage-separation-oxides"],
    announcedCapacity:
      "Earlier company materials cite a planned 7,500-tonne rare-earth separation plant.",
    currentStatus:
      "Development-stage separation and oxide-production facility at England Airpark.",
    operatingEvidence: "announced",
    keyRisks: [
      "RapidSX technology scale-up from demonstration to commercial operations.",
      "Securing feedstock, customers, and financing for staged expansion.",
      "Moving from site and incentive milestones to commissioning evidence.",
    ],
    claimIds: ["claim-project-ucore-louisiana-smc"],
    sourceIds: ["src-ucore-louisiana-smc", "src-ucore-louisiana-tax-exemption"],
    confidence: "medium",
    caveat:
      "Clean company sources exist for the planned facility, but operating capacity is not yet public.",
  },
];
