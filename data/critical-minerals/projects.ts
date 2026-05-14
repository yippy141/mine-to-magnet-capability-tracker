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
  platformType?:
    | "integrated"
    | "upstream"
    | "midstream"
    | "downstream"
    | "recycling"
    | "multi-site";
  announcedCapacity?: string;
  nextMilestone?: string;
  lastChecked?: string;
  evidencePoints?: {
    label: string;
    evidenceType: "company" | "government" | "filing" | "independent";
    sourceIds: string[];
  }[];
  dependencies?: string[];
  candidateOnly?: boolean;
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
    platformType: "integrated",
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
    nextMilestone:
      "Watch for Northlake 10X financing, construction, commissioning, and customer qualification evidence.",
    lastChecked: "2026-05-13",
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
    platformType: "multi-site",
    stageIds: [
      "stage-mining",
      "stage-beneficiation",
      "stage-cracking-leaching",
      "stage-separation-oxides",
    ],
    currentStatus:
      "Integrated operating chain across Mt Weld, Kalgoorlie, and Malaysia, with Seadrift in development.",
    operatingEvidence: "mixed",
    nextMilestone:
      "Watch whether Seadrift moves from development support into public construction and commissioning evidence.",
    lastChecked: "2026-05-13",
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
    platformType: "midstream",
    stageIds: ["stage-beneficiation", "stage-separation-oxides"],
    announcedCapacity:
      "17.5 thousand tonnes per annum TREO modeled capacity; Iluka also cites 23 thousand tonnes per annum plant capacity with all circuits fully utilised.",
    currentStatus:
      "Refinery under construction, with current company materials pointing to expected commissioning in 2027.",
    operatingEvidence: "construction",
    nextMilestone:
      "Commissioning evidence and first product from the integrated refinery.",
    lastChecked: "2026-05-13",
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
    platformType: "upstream",
    stageIds: ["stage-mining", "stage-beneficiation"],
    currentStatus:
      "Commercial production of mixed rare-earth concentrate from Phase I began in early 2024.",
    operatingEvidence: "commercial-production",
    nextMilestone:
      "Public evidence of sustained MREC output, shipments, and downstream conversion pathway.",
    lastChecked: "2026-05-13",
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
    platformType: "multi-site",
    stageIds: ["stage-separation-oxides", "stage-sintered-magnets"],
    currentStatus:
      "Narva magnet facility opened in 2025; Silmet heavy rare-earth separation line was announced as commissioned in 2026.",
    operatingEvidence: "commissioning",
    nextMilestone:
      "Commercial ramp evidence at Narva and routine-output evidence for Silmet heavy rare-earth separation.",
    lastChecked: "2026-05-13",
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
    platformType: "downstream",
    stageIds: ["stage-sintered-magnets", "stage-recycling"],
    currentStatus:
      "Company-reported active sintered NdFeB magnet production using magnet-to-magnet recycling.",
    operatingEvidence: "operating",
    nextMilestone:
      "Public evidence of sustained current output, product mix, and customer qualification.",
    lastChecked: "2026-05-13",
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
    platformType: "downstream",
    stageIds: ["stage-sintered-magnets"],
    currentStatus:
      "Company page says the facility opened in fall 2025 and is scaling toward full capacity in early 2026.",
    operatingEvidence: "commissioning",
    nextMilestone:
      "Evidence that start-up has converted into routine qualified deliveries.",
    lastChecked: "2026-05-13",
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
    platformType: "multi-site",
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
    nextMilestone:
      "Stillwater customer delivery evidence and Round Top permitting, financing, and construction progress.",
    lastChecked: "2026-05-13",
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
    platformType: "recycling",
    stageIds: ["stage-separation-oxides", "stage-recycling"],
    announcedCapacity:
      "Designed to recycle 2,000 tonnes of magnets and refine 5,000 tonnes of mining concentrates annually, producing 600 tonnes of Dy/Tb oxides and 800 tonnes of Nd/Pr oxides.",
    currentStatus:
      "Financed and under development, with operations expected by late 2026.",
    operatingEvidence: "construction",
    nextMilestone:
      "Start-up evidence and first routine oxide production from recycled magnets and concentrate feed.",
    lastChecked: "2026-05-13",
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
    platformType: "midstream",
    stageIds: ["stage-separation-oxides"],
    announcedCapacity:
      "Earlier company materials cite a planned 7,500-tonne rare-earth separation plant.",
    currentStatus:
      "Development-stage separation and oxide-production facility at England Airpark.",
    operatingEvidence: "announced",
    nextMilestone:
      "Financing, construction, and commissioning evidence for commercial RapidSX deployment.",
    lastChecked: "2026-05-13",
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
  {
    id: "project-solvay-la-rochelle",
    name: "La Rochelle Rare Earths Hub",
    company: "Solvay",
    geography: "La Rochelle, France",
    platformType: "midstream",
    stageIds: ["stage-separation-oxides", "stage-recycling"],
    announcedCapacity:
      "Company materials describe expanded rare-earth production for permanent magnets and an ambition to serve up to 30% of European permanent-magnet rare-earth demand by 2030; no clean public nameplate tonnage is used here.",
    nextMilestone:
      "Public evidence of sustained magnet-rare-earth oxide output, recycled feed processing volumes, and repeat customer qualification.",
    lastChecked: "2026-05-13",
    evidencePoints: [
      {
        label: "La Rochelle expansion announced",
        evidenceType: "company",
        sourceIds: ["src-solvay-la-rochelle-expansion"],
      },
      {
        label: "Cyclic recycled MREO supply agreement",
        evidenceType: "company",
        sourceIds: ["src-solvay-cyclic-rmreo-supply"],
      },
      {
        label: "Noveon light and heavy rare-earth materials partnership",
        evidenceType: "company",
        sourceIds: ["src-solvay-noveon-supply-partnership"],
      },
    ],
    dependencies: [
      "Recycled MREO feedstock supply",
      "Qualified magnet-oxide customers",
      "Separation and purification ramp evidence",
    ],
    currentStatus:
      "Operating rare-earth chemistry platform with company-disclosed expansion toward permanent-magnet rare-earth production, recycled-feed integration, and magnet-customer supply links.",
    operatingEvidence: "mixed",
    keyRisks: [
      "Separating La Rochelle's existing rare-earth chemistry base from new magnet-value-chain output.",
      "Visibility into recycled feed volumes and qualified customer demand.",
    ],
    claimIds: ["claim-project-solvay-la-rochelle"],
    sourceIds: [
      "src-solvay-la-rochelle-expansion",
      "src-solvay-cyclic-rmreo-supply",
      "src-solvay-noveon-supply-partnership",
    ],
    confidence: "medium",
    caveat:
      "Core tracker entry because there is an operating rare-earth platform and clean customer/feedstock evidence; do not treat the 2030 demand-share ambition as present capacity.",
  },
  {
    id: "candidate-reetec-heroya",
    name: "Herøya Separation Plant",
    company: "REEtec",
    geography: "Porsgrunn, Norway",
    platformType: "midstream",
    stageIds: ["stage-separation-oxides"],
    announcedCapacity:
      "Herøya Industrial Park describes annual production of 720 tonnes from the first plant; company financing materials describe the first industrial plant and offtake context.",
    nextMilestone:
      "Public evidence that the industrial plant has moved from construction or pre-commissioning into routine production.",
    lastChecked: "2026-05-13",
    evidencePoints: [
      {
        label: "Industrial plant under construction",
        evidenceType: "company",
        sourceIds: ["src-reetec-heroya-industrial-park"],
      },
      {
        label: "Industrial plant financing and offtake context",
        evidenceType: "company",
        sourceIds: ["src-reetec-industrial-plant-financing"],
      },
    ],
    dependencies: [
      "Feedstock contracts",
      "Industrial plant commissioning",
      "Offtake conversion into routine deliveries",
    ],
    currentStatus:
      "Industrial separation plant under construction or pre-commissioning, with demo operations already disclosed.",
    operatingEvidence: "construction",
    keyRisks: [
      "Construction and commissioning schedule has moved over time.",
      "Commercial output needs to be distinguished from demonstration-plant experience.",
    ],
    claimIds: ["claim-project-reetec-heroya"],
    sourceIds: [
      "src-reetec-heroya-industrial-park",
      "src-reetec-about",
      "src-reetec-industrial-plant-financing",
    ],
    confidence: "medium",
    caveat:
      "Candidate watchlist entry. The source-backed capacity is planned industrial capacity, not confirmed routine output.",
    candidateOnly: true,
  },
  {
    id: "project-hypromag-tyseley",
    name: "Tyseley Rare Earth Magnet Recycling Facility",
    company: "HyProMag / Mkango",
    geography: "Birmingham, United Kingdom",
    platformType: "recycling",
    stageIds: ["stage-sintered-magnets", "stage-recycling"],
    announcedCapacity:
      "Mkango materials cite 100 tonnes per year on a single shift and over 300 tonnes on multiple shifts.",
    nextMilestone:
      "Evidence of repeat customer shipments and sustained production beyond opening and first commercial-scale runs.",
    lastChecked: "2026-05-13",
    evidencePoints: [
      {
        label: "Official opening",
        evidenceType: "company",
        sourceIds: ["src-mkango-hypromag-tyseley-opening"],
      },
      {
        label: "Early production and shipment update",
        evidenceType: "company",
        sourceIds: ["src-mkango-hypromag-uk-update-2026"],
      },
    ],
    dependencies: [
      "Scrap magnet feedstock",
      "Customer qualification",
      "Scale-up from batch and early production evidence",
    ],
    currentStatus:
      "Facility officially opened in January 2026 and has company-disclosed early production and shipment evidence while ramping recycled magnet production.",
    operatingEvidence: "mixed",
    keyRisks: [
      "Small scale relative to automotive and industrial magnet demand.",
      "Named customer and repeat-shipment evidence remains limited in public sources.",
    ],
    claimIds: ["claim-project-hypromag-tyseley"],
    sourceIds: [
      "src-mkango-hypromag-tyseley-opening",
      "src-mkango-hypromag-uk-update-2026",
    ],
    confidence: "medium",
    caveat:
      "Core tracker entry because opening plus shipped-product evidence clears the candidate threshold, but current public evidence is still ramp evidence rather than normalized output.",
  },
  {
    id: "project-energy-fuels-white-mesa",
    name: "White Mesa Mill Rare Earth Separation",
    company: "Energy Fuels",
    geography: "Utah, United States",
    platformType: "midstream",
    stageIds: ["stage-separation-oxides"],
    announcedCapacity:
      "Company materials cite commercial mixed rare-earth carbonate production and Phase 1 separated NdPr capacity, with heavy rare-earth oxides still moving through pilot and qualification evidence.",
    nextMilestone:
      "Commercial-scale heavy rare-earth separation evidence and repeat qualification by magnet manufacturers.",
    lastChecked: "2026-05-13",
    evidencePoints: [
      {
        label: "Commercial separated NdPr production",
        evidenceType: "company",
        sourceIds: ["src-energy-fuels-commercial-ndpr-2024"],
      },
      {
        label: "REE production overview",
        evidenceType: "company",
        sourceIds: ["src-energy-fuels-ree-production"],
      },
      {
        label: "Heavy rare-earth pilot output",
        evidenceType: "company",
        sourceIds: ["src-energy-fuels-heavy-ree-2026"],
      },
    ],
    dependencies: [
      "Monazite feedstock",
      "Heavy rare-earth circuit scale-up",
      "Magnet manufacturer qualification",
    ],
    currentStatus:
      "Commercial mixed rare-earth carbonate and light rare-earth separation are company-disclosed; heavy rare-earth oxide output is still pilot and qualification evidence.",
    operatingEvidence: "mixed",
    keyRisks: [
      "Pilot-scale heavy rare-earth success may not translate directly into routine commercial output.",
      "Feedstock and customer qualification remain central to the platform claim.",
    ],
    claimIds: ["claim-project-energy-fuels-white-mesa"],
    sourceIds: [
      "src-energy-fuels-commercial-ndpr-2024",
      "src-energy-fuels-ree-production",
      "src-energy-fuels-heavy-ree-2026",
    ],
    confidence: "medium",
    caveat:
      "Core tracker entry because commercial light rare-earth separation is public; keep heavy rare-earth language separate because that evidence is still pilot and qualification oriented.",
  },
  {
    id: "candidate-pensana-longonjo-saltend",
    name: "Longonjo / Saltend",
    company: "Pensana",
    geography: "Huambo Province, Angola and Humber, United Kingdom",
    platformType: "multi-site",
    stageIds: ["stage-mining", "stage-beneficiation", "stage-separation-oxides"],
    announcedCapacity:
      "Pensana materials describe Longonjo MREC production and Saltend separated rare-earth oxide capacity, but the mine and separation hub remain financially and operationally distinct.",
    nextMilestone:
      "Longonjo construction progress, first MREC, and clear financing or construction evidence for Saltend.",
    lastChecked: "2026-05-13",
    evidencePoints: [
      {
        label: "Longonjo construction update",
        evidenceType: "company",
        sourceIds: ["src-pensana-longonjo-construction-2026"],
      },
      {
        label: "2027 first-production target",
        evidenceType: "company",
        sourceIds: ["src-pensana-construction-on-track-2027"],
      },
    ],
    dependencies: [
      "Longonjo construction execution",
      "Saltend financing",
      "Offtake and feedstock integration between Angola and the U.K.",
    ],
    currentStatus:
      "Longonjo construction is company-described as well underway with first production targeted in 2027; Saltend remains dependent on follow-on financing and execution.",
    operatingEvidence: "construction",
    keyRisks: [
      "Longonjo without Saltend is an upstream/intermediate-material story.",
      "Saltend without secured feed and financing remains a planned separation hub.",
    ],
    claimIds: ["claim-project-pensana-longonjo-saltend"],
    sourceIds: [
      "src-pensana-longonjo-construction-2026",
      "src-pensana-construction-on-track-2027",
    ],
    confidence: "medium",
    caveat:
      "Candidate watchlist entry. Treat stated capacity as planned capacity until construction, commissioning, and routine output are public.",
    candidateOnly: true,
  },
];
