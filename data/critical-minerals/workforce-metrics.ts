export type WorkforceEvidenceStrength =
  | "direct"
  | "proxy"
  | "programmatic"
  | "gap";

export type WorkforceMetric = {
  id: string;
  geography: string;
  metric: string;
  value: string;
  period: string;
  roleFamilies: string[];
  interpretation: string;
  caveat: string;
  evidenceStrength: WorkforceEvidenceStrength;
  confidence: "high" | "medium" | "low";
  claimIds: string[];
  sourceIds: string[];
};

export type WorkforceWhoLayer = {
  id: string;
  layer: string;
  description: string;
  watchConstraint: string;
  roleIds: string[];
};

export type WorkforceGeographyEvidence = {
  id: string;
  geography: string;
  evidenceType: WorkforceEvidenceStrength;
  headline: string;
  signal: string;
  watchConstraint: string;
  caveat: string;
  sourceIds: string[];
};

export type RoleTrainingStep = {
  id: string;
  step: string;
  trainingMode: string;
  roleIds: string[];
  watchConstraint: string;
  evidenceNote: string;
  sourceIds: string[];
};

export type AdjacentIndustryTransfer = {
  id: string;
  fromIndustry: string;
  transferableStrength: "high" | "medium" | "low";
  targetRoles: string[];
  transferableBase: string;
  conversionConstraint: string;
  stageIds: string[];
  sourceIds: string[];
};

export type WorkforceEvidenceGap = {
  id: string;
  gap: string;
  whyItMatters: string;
  watchQuestion: string;
  sourceIds: string[];
};

export const workforceWhoLayers: WorkforceWhoLayer[] = [
  {
    id: "who-pipeline",
    layer: "Education pipeline",
    description:
      "Students, degree programs, vocational routes, and public career-navigation tools that make the sector legible before hiring begins.",
    watchConstraint:
      "Whether visibility tools and programs translate into mining, metallurgy, hydrometallurgy, and magnet-manufacturing entrants.",
    roleIds: ["role-mining-engineer-ree", "role-metallurgist-magnet"],
  },
  {
    id: "who-process-operators",
    layer: "Process operators and practical technicians",
    description:
      "Plant-floor workers who run flotation, leaching, solvent extraction, furnace, powder, sintering, controls, and instrumentation systems.",
    watchConstraint:
      "Whether programs teach process judgment and troubleshooting, not only classroom mineral-policy literacy.",
    roleIds: [
      "role-hydromet-process-engineer",
      "role-skilled-trades-instrumentation",
      "role-sintering-operator",
    ],
  },
  {
    id: "who-commissioning",
    layer: "Commissioning and process know-how",
    description:
      "Experienced leads who turn built assets into stable, on-spec operating plants across separations, metals, powders, and magnets.",
    watchConstraint:
      "Whether new plants can borrow adjacent-industry commissioning skill without losing rare-earth-specific process control.",
    roleIds: [
      "role-separations-engineer",
      "role-plant-commissioning-lead",
      "role-metallurgist-magnet",
    ],
  },
  {
    id: "who-qualification",
    layer: "Qualification, EHS, and customer trust",
    description:
      "QA, EHS, permitting, and customer-qualification teams that keep output acceptable to automotive, defense, industrial, and electronics buyers.",
    watchConstraint:
      "Whether non-Chinese suppliers can document stable performance, safety, and environmental compliance through long qualification cycles.",
    roleIds: ["role-magnet-qa-engineer", "role-ehs-permitting-lead"],
  },
];

export const workforceMetrics: WorkforceMetric[] = [
  {
    id: "metric-us-mining-engineering-enrollment",
    geography: "United States",
    metric: "Mining-engineering undergraduate enrollment",
    value: "590 undergraduates, down from 1,449 in 2015",
    period: "Spring 2023",
    roleFamilies: ["mining", "metallurgy"],
    interpretation:
      "The mining-specific education base is small enough that retirements, program weakness, or new project demand can matter quickly.",
    caveat:
      "This is mining-engineering pipeline evidence, not a rare-earth-specific headcount count.",
    evidenceStrength: "direct",
    confidence: "high",
    claimIds: ["claim-nasem-us-mining-engineering-undergrads-2023"],
    sourceIds: ["src-nasem-mineral-resources-workforce"],
  },
  {
    id: "metric-us-mining-engineer-openings",
    geography: "United States",
    metric: "Mining and geological engineer employment and openings",
    value: "7,000 jobs; about 400 openings per year",
    period: "2024 employment, 2024-2034 outlook",
    roleFamilies: ["mining", "operations", "ehs-permitting"],
    interpretation:
      "Replacement demand can bind even when projected employment growth is slow.",
    caveat:
      "BLS covers mining and geological engineers broadly; it does not isolate rare earths, separations, or magnet supply chains.",
    evidenceStrength: "direct",
    confidence: "high",
    claimIds: [],
    sourceIds: ["src-bls-mining-geological-engineers-ooh"],
  },
  {
    id: "metric-us-career-map",
    geography: "United States",
    metric: "Critical Materials Career Map",
    value: "Operational public career-navigation tool",
    period: "Launched 2025; checked 2026-05-13",
    roleFamilies: ["mining", "metallurgy", "operations", "quality"],
    interpretation:
      "The tool improves role visibility across the critical-materials supply chain.",
    caveat:
      "A career map is workforce infrastructure; it is not evidence of training throughput or placement.",
    evidenceStrength: "programmatic",
    confidence: "high",
    claimIds: ["claim-doe-career-map-launched"],
    sourceIds: [
      "src-doe-critical-materials-career-map",
      "src-critical-materials-career-map-live",
    ],
  },
  {
    id: "metric-us-netl-workforce-portfolio",
    geography: "United States",
    metric: "NETL Critical Minerals & Materials workforce portfolio",
    value: "Funded portfolio with academic and coalition activity",
    period: "Public page checked 2026-05-13",
    roleFamilies: ["mining", "hydrometallurgy", "operations"],
    interpretation:
      "The portfolio is one of the clearest U.S. public workforce instruments tied to critical minerals and materials.",
    caveat:
      "Public materials do not yet show rare-earth-specific plant staffing, placement, or commissioning throughput.",
    evidenceStrength: "programmatic",
    confidence: "high",
    claimIds: ["claim-netl-cmm-workforce-portfolio"],
    sourceIds: ["src-netl-cmm-workforce-development"],
  },
  {
    id: "metric-us-onet-job-zone",
    geography: "United States",
    metric: "Mining and geological engineer preparation level",
    value: "O*NET Job Zone Four",
    period: "Profile checked 2026-05-13",
    roleFamilies: ["mining", "operations", "ehs-permitting"],
    interpretation:
      "The occupation usually requires substantial preparation, which makes rapid workforce expansion harder than simple headcount substitution.",
    caveat:
      "O*NET describes occupational requirements; it does not measure rare-earth-specific vacancies or separations staffing.",
    evidenceStrength: "direct",
    confidence: "high",
    claimIds: [],
    sourceIds: ["src-onet-mining-geological-engineers"],
  },
  {
    id: "metric-australia-metallurgist-profile",
    geography: "Australia",
    metric: "Metallurgist occupation profile",
    value: "1,100 workers; 49.4% in Western Australia; 50 full-time hours/week",
    period: "JSA profile checked 2026-05-13",
    roleFamilies: ["metallurgy", "hydrometallurgy", "operations"],
    interpretation:
      "The public occupation base is small and geographically concentrated where mining and processing projects compete for technical labor.",
    caveat:
      "This is metallurgist-wide occupational evidence, not a rare-earth-only workforce count.",
    evidenceStrength: "direct",
    confidence: "high",
    claimIds: [],
    sourceIds: ["src-jsa-metallurgists-profile"],
  },
  {
    id: "metric-australia-mining-graduate-shortfall",
    geography: "Australia",
    metric: "Mining-engineering graduate supply versus stated industry need",
    value: "104 graduates in 2020 versus estimated need of 160-200 per year",
    period: "2021 AusIMM workforce study",
    roleFamilies: ["mining", "metallurgy", "geotechnical"],
    interpretation:
      "Sector studies indicate that mining and metallurgical engineering supply can fall short before rare-earth projects add incremental demand.",
    caveat:
      "Professional-association study evidence should be treated as sector signal rather than official vacancy microdata.",
    evidenceStrength: "proxy",
    confidence: "medium",
    claimIds: [],
    sourceIds: ["src-ausimm-critical-moment-2021"],
  },
  {
    id: "metric-canada-mining-hiring-requirements",
    geography: "Canada",
    metric: "Cumulative mining-sector hiring requirements",
    value: "191,385 hiring requirements",
    period: "2024-2034",
    roleFamilies: ["mining", "operations", "trades", "processing"],
    interpretation:
      "Rare-earth and adjacent critical-minerals projects would draw from a broader mining labor pool already carrying large replacement and expansion requirements.",
    caveat:
      "MiHR covers the Canadian mining sector broadly; it does not isolate rare-earth projects.",
    evidenceStrength: "direct",
    confidence: "high",
    claimIds: [],
    sourceIds: ["src-mihr-canadian-mining-outlook-2024"],
  },
  {
    id: "metric-canada-mining-hiring-gap",
    geography: "Canada",
    metric: "Projected mining-sector hiring gap",
    value: "39,269-worker gap in the baseline-balanced scenario",
    period: "2024-2034",
    roleFamilies: ["mining", "operations", "trades", "processing"],
    interpretation:
      "A modeled hiring gap strengthens the watch case for staffing pressure around new critical-minerals projects.",
    caveat:
      "Scenario outputs are sector-wide projections, not confirmed rare-earth project vacancies.",
    evidenceStrength: "direct",
    confidence: "high",
    claimIds: [],
    sourceIds: ["src-mihr-canadian-mining-outlook-2024"],
  },
  {
    id: "metric-canada-mining-age-profile",
    geography: "Canada",
    metric: "Mining workforce age profile",
    value: "Under-25 share fell from 12% to 5%; 55+ share rose from 13% to 18%",
    period: "MiHR workplace profile, 2006-2021 trend",
    roleFamilies: ["mining", "operations", "trades"],
    interpretation:
      "A thinner youth share and larger older-worker share point to replacement pressure in the mining-sector labor base.",
    caveat:
      "Demographic trend evidence does not show rare-earth-specific retention, training, or retirement timing.",
    evidenceStrength: "direct",
    confidence: "high",
    claimIds: [],
    sourceIds: ["src-mihr-canadian-mining-workplace-profile-2024"],
  },
  {
    id: "metric-china-rare-earth-vocational-standard",
    geography: "China",
    metric: "Rare-earth materials vocational pathway",
    value: "Three-year dedicated rare-earth materials technology standard",
    period: "2025 standard",
    roleFamilies: ["metallurgy", "hydrometallurgy", "operations"],
    interpretation:
      "China has public rare-earth-specific training architecture; operational know-how and graduate throughput remain separate questions.",
    caveat:
      "The standard proves training architecture, not graduate counts, placement, or vacancy closure.",
    evidenceStrength: "programmatic",
    confidence: "high",
    claimIds: [],
    sourceIds: ["src-moe-china-rare-earth-materials-vocational-standard-2025"],
  },
  {
    id: "metric-china-local-rare-earth-talent-gap",
    geography: "China",
    metric: "Local rare-earth talent-gap signal",
    value: "Local official source flags a high-level talent gap",
    period: "2025 local government reply",
    roleFamilies: ["metallurgy", "hydrometallurgy", "operations"],
    interpretation:
      "Even inside China, local rare-earth clusters can frame specialized talent as a binding development issue.",
    caveat:
      "This is one local government source; do not generalize it into a national shortage statistic.",
    evidenceStrength: "gap",
    confidence: "medium",
    claimIds: [],
    sourceIds: ["src-jining-rare-earth-talent-gap-2025"],
  },
  {
    id: "metric-japan-resource-engineering-capacity",
    geography: "Japan",
    metric: "Resource-engineering education capacity",
    value: "Only a few universities; about 225 undergraduates per year",
    period: "JOGMEC-hosted presentation checked 2026-05-13",
    roleFamilies: ["mining", "beneficiation", "resource-engineering"],
    interpretation:
      "Resource-engineering capacity appears institutionally narrow, making consortium and overseas-training links important watch points.",
    caveat:
      "Presentation evidence is programmatic and should not be treated as formal national labor statistics.",
    evidenceStrength: "programmatic",
    confidence: "medium",
    claimIds: [],
    sourceIds: ["src-jogmec-resource-education-consortium"],
  },
];

export const internationalWorkforceEvidence: WorkforceGeographyEvidence[] = [
  {
    id: "geo-us",
    geography: "U.S.",
    evidenceType: "direct",
    headline: "Small mining-engineering pipeline plus replacement demand",
    signal:
      "National Academies and BLS sources show a compressed mining-engineering pipeline and hundreds of annual openings in a small occupation.",
    watchConstraint:
      "Whether critical-materials tools and funding connect to training seats, plant placements, and commissioning experience.",
    caveat:
      "The public data are strongest for mining engineers, weaker for rare-earth separations and magnet-specific operators.",
    sourceIds: [
      "src-nasem-mineral-resources-workforce",
      "src-bls-mining-geological-engineers-ooh",
    ],
  },
  {
    id: "geo-australia",
    geography: "Australia",
    evidenceType: "direct",
    headline: "Thin metallurgist pool with Western Australia concentration",
    signal:
      "Jobs and Skills Australia reports a small national metallurgist occupation profile with heavy concentration in Western Australia; AusIMM separately flags mining-engineering graduate supply below estimated annual industry need.",
    watchConstraint:
      "Whether allied rare-earth and battery-material projects compete for the same metallurgists, process engineers, and remote-site operators.",
    caveat:
      "The occupation profile is metallurgist-wide; it does not isolate rare-earth or hydrometallurgy specialists.",
    sourceIds: ["src-jsa-metallurgists-profile", "src-ausimm-critical-moment-2021"],
  },
  {
    id: "geo-canada",
    geography: "Canada",
    evidenceType: "direct",
    headline: "Long-run mining hiring requirements are modeled explicitly",
    signal:
      "MiHR projects large cumulative mining hiring requirements and a baseline-balanced hiring gap through 2034, with demographic evidence of fewer young workers and more older workers in the mining labor pool.",
    watchConstraint:
      "Whether critical-minerals projects can draw from mining-sector hiring pools already facing replacement pressure.",
    caveat:
      "MiHR covers the broader Canadian mining sector, not rare earths alone.",
    sourceIds: [
      "src-mihr-canadian-mining-outlook-2024",
      "src-mihr-canadian-mining-workplace-profile-2024",
    ],
  },
  {
    id: "geo-china",
    geography: "China",
    evidenceType: "programmatic",
    headline: "Rare-earth training is specified as a dedicated vocational pathway",
    signal:
      "The Ministry of Education standard shows rare-earth materials technology as a specialized vocational program with practical metallurgy and materials requirements; one local official source also flags high-level talent as a rare-earth industry constraint.",
    watchConstraint:
      "Whether specialized training standards reinforce China's accumulated process know-how in rare-earth materials.",
    caveat:
      "The standard proves training specificity; it does not provide national vacancy or shortage counts.",
    sourceIds: [
      "src-moe-china-rare-earth-materials-vocational-standard-2025",
      "src-jining-rare-earth-talent-gap-2025",
    ],
  },
  {
    id: "geo-japan",
    geography: "Japan",
    evidenceType: "programmatic",
    headline: "Resource-engineering capacity appears narrow and consortium-based",
    signal:
      "A JOGMEC-hosted presentation describes resource engineering as available at only a few domestic universities, with about 225 undergraduate students per year.",
    watchConstraint:
      "Whether resource-education consortia and overseas training links are enough to sustain mine-to-materials know-how.",
    caveat:
      "This is programmatic education evidence, not a formal labor-market shortage series.",
    sourceIds: ["src-jogmec-resource-education-consortium"],
  },
  {
    id: "geo-eu-germany",
    geography: "EU / Germany",
    evidenceType: "proxy",
    headline: "EU skills architecture is visible; Germany-specific mining disaggregation is weaker",
    signal:
      "The EU Critical Raw Materials Act includes skills architecture and a Raw Materials Academy; German labor-agency evidence shows broad skilled-worker shortages but not rare-earth-specific counts.",
    watchConstraint:
      "Whether EU-level skills programs turn into processing, recycling, and metallurgy workers in the regions where projects are built.",
    caveat:
      "Germany evidence is broad labor-market proxy evidence; treat it as competition for skilled labor, not a direct rare-earth workforce metric.",
    sourceIds: [
      "src-ec-critical-raw-materials-act",
      "src-ba-germany-skilled-worker-shortage-2025",
    ],
  },
];

export const roleTrainingLadder: RoleTrainingStep[] = [
  {
    id: "ladder-awareness",
    step: "Sector visibility",
    trainingMode: "Career maps, educators, public role definitions",
    roleIds: ["role-mining-engineer-ree", "role-metallurgist-magnet"],
    watchConstraint:
      "Visibility is necessary but does not prove that students enter or remain in the pipeline.",
    evidenceNote:
      "DOE's career map is live public workforce infrastructure for role discovery.",
    sourceIds: [
      "src-doe-critical-materials-career-map",
      "src-critical-materials-career-map-live",
    ],
  },
  {
    id: "ladder-technical-base",
    step: "Technical base",
    trainingMode: "Mining, metallurgy, chemical engineering, materials, and technician programs",
    roleIds: [
      "role-mining-engineer-ree",
      "role-hydromet-process-engineer",
      "role-skilled-trades-instrumentation",
    ],
    watchConstraint:
      "Public education metrics rarely separate rare-earth, solvent-extraction, and mineral-processing pathways cleanly.",
    evidenceNote:
      "National Academies and O*NET evidence show the broader preparation burden for mining and geological engineering roles.",
    sourceIds: [
      "src-nasem-mineral-resources-workforce",
      "src-onet-mining-geological-engineers",
    ],
  },
  {
    id: "ladder-practical-process",
    step: "Practical process training",
    trainingMode: "Pilot plants, labs, co-ops, apprenticeships, and employer-built curricula",
    roleIds: [
      "role-separations-engineer",
      "role-hydromet-process-engineer",
      "role-sintering-operator",
    ],
    watchConstraint:
      "Hands-on process judgment is the hard layer to scale without operating plants and experienced supervisors.",
    evidenceNote:
      "DOE and NETL sources support critical-materials workforce development, but public throughput metrics remain thin.",
    sourceIds: [
      "src-doe-critical-materials",
      "src-netl-cmm-workforce-development",
    ],
  },
  {
    id: "ladder-commissioning",
    step: "Commissioning judgment",
    trainingMode: "Plant start-up, upset recovery, on-spec ramp, maintenance, and process control",
    roleIds: [
      "role-plant-commissioning-lead",
      "role-separations-engineer",
      "role-metallurgist-magnet",
    ],
    watchConstraint:
      "Commissioning experience is scarce because non-Chinese rare-earth and magnet plants are still limited in number.",
    evidenceNote:
      "Role evidence in the tracker treats commissioning as tacit capability rather than a standard occupational count.",
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
  },
  {
    id: "ladder-qualification",
    step: "Customer qualification and compliance",
    trainingMode: "QA systems, EHS permits, defense/automotive documentation, and customer audits",
    roleIds: ["role-magnet-qa-engineer", "role-ehs-permitting-lead"],
    watchConstraint:
      "A plant can be technically built before it is trusted by demanding customers.",
    evidenceNote:
      "Qualification and EHS are tracked as conversion constraints because they determine whether nominal capacity becomes usable supply.",
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
  },
];

export const adjacentIndustryTransfers: AdjacentIndustryTransfer[] = [
  {
    id: "transfer-base-metals-mining",
    fromIndustry: "Base-metals mining and mineral processing",
    transferableStrength: "high",
    targetRoles: ["role-mining-engineer-ree", "role-skilled-trades-instrumentation"],
    transferableBase:
      "Mine planning, beneficiation, maintenance, safety systems, and remote-site operations.",
    conversionConstraint:
      "Rare-earth mineralogy, radioactivity, and downstream impurity control still require project-specific learning.",
    stageIds: ["stage-mining", "stage-beneficiation"],
    sourceIds: [
      "src-bls-mining-geological-engineers-ooh",
      "src-jsa-metallurgists-profile",
    ],
  },
  {
    id: "transfer-chemical-hydromet",
    fromIndustry: "Chemical processing, hydrometallurgy, uranium, nickel, and copper",
    transferableStrength: "medium",
    targetRoles: ["role-hydromet-process-engineer", "role-separations-engineer"],
    transferableBase:
      "Leaching, solvent handling, process control, safety culture, and continuous plant operation.",
    conversionConstraint:
      "REE separations require very high selectivity, impurity control, and long train-tuning experience.",
    stageIds: ["stage-cracking-leaching", "stage-separation-oxides"],
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
  },
  {
    id: "transfer-powder-furnace",
    fromIndustry: "Powder metallurgy, furnace operations, and precision manufacturing",
    transferableStrength: "medium",
    targetRoles: ["role-metallurgist-magnet", "role-sintering-operator"],
    transferableBase:
      "Powder handling, furnace operation, atmosphere control, heat treatment, and precision process discipline.",
    conversionConstraint:
      "Magnet alloy chemistry, grain control, alignment, coating, and reject reduction remain rare-earth-specific.",
    stageIds: [
      "stage-metals-alloys",
      "stage-powder-production",
      "stage-sintered-magnets",
    ],
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
  },
  {
    id: "transfer-advanced-manufacturing-qa",
    fromIndustry: "Advanced manufacturing, automotive, aerospace, and semiconductor QA",
    transferableStrength: "medium",
    targetRoles: ["role-magnet-qa-engineer", "role-plant-commissioning-lead"],
    transferableBase:
      "Documentation discipline, customer audits, statistical quality control, and supplier qualification systems.",
    conversionConstraint:
      "Qualification evidence must still be built around magnet performance, coating reliability, and customer-specific use cases.",
    stageIds: ["stage-sintered-magnets", "stage-component-integration"],
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
  },
  {
    id: "transfer-ehs-norm",
    fromIndustry: "Environmental consulting, nuclear materials, waste management, and permitting",
    transferableStrength: "medium",
    targetRoles: ["role-ehs-permitting-lead"],
    transferableBase:
      "Permitting files, waste plans, radiation-adjacent controls, water management, and regulator communication.",
    conversionConstraint:
      "Local geology, NORM profile, community trust, and permit history determine whether the transferable base is enough.",
    stageIds: ["stage-mining", "stage-cracking-leaching", "stage-recycling"],
    sourceIds: ["src-usgs-mcs-rare-earths", "src-doe-critical-materials"],
  },
];

export const workforceEvidenceGaps: WorkforceEvidenceGap[] = [
  {
    id: "gap-rare-earth-occupation-codes",
    gap: "No clean public occupation code for rare-earth solvent-extraction operators or magnet-process supervisors.",
    whyItMatters:
      "The most binding roles are hidden inside broader mining, metallurgy, chemical, technician, and manufacturing categories.",
    watchQuestion:
      "Do public agencies or industry groups start reporting rare-earth-specific process roles, credentials, or placements?",
    sourceIds: [
      "src-nasem-mineral-resources-workforce",
      "src-bls-mining-geological-engineers-ooh",
      "src-onet-mining-geological-engineers",
    ],
  },
  {
    id: "gap-throughput",
    gap: "Training throughput and placement are rarely public.",
    whyItMatters:
      "A program announcement is weaker evidence than graduates entering operating plants or commissioning teams.",
    watchQuestion:
      "Which programs disclose completions, employer placements, retention, or plant-assignment outcomes?",
    sourceIds: [
      "src-doe-critical-materials-career-map",
      "src-netl-cmm-workforce-development",
    ],
  },
  {
    id: "gap-commissioning-experience",
    gap: "Commissioning know-how is harder to measure than degrees.",
    whyItMatters:
      "Nominal capacity can stall if new plants lack people who have stabilized rare-earth or magnet processes before.",
    watchQuestion:
      "Do project updates disclose start-up teams, experienced operating partners, or repeated on-spec production?",
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
  },
  {
    id: "gap-country-comparability",
    gap: "Country evidence is not equally granular.",
    whyItMatters:
      "The U.S., Australia, and Canada have stronger labor data; China, Japan, and EU/Germany evidence is more programmatic or proxy-based.",
    watchQuestion:
      "Can future public sources separate mining, mineral processing, hydrometallurgy, rare-earth materials, and magnet production cleanly?",
    sourceIds: [
      "src-jsa-metallurgists-profile",
      "src-mihr-canadian-mining-outlook-2024",
      "src-moe-china-rare-earth-materials-vocational-standard-2025",
      "src-jogmec-resource-education-consortium",
      "src-ec-critical-raw-materials-act",
      "src-ba-germany-skilled-worker-shortage-2025",
    ],
  },
];
