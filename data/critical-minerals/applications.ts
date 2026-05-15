export type ApplicationEvidenceStatus =
  | "primary-confirmed"
  | "secondary-supported"
  | "partially-supported"
  | "unverified-lead";

export const applicationDomains = [
  { id: "photonics", label: "Photonics" },
  { id: "lasers", label: "Lasers" },
  { id: "optical-components", label: "Optical components" },
  { id: "semiconductor-tools", label: "Semiconductor tools" },
  { id: "ai-data-centers", label: "AI data centers" },
  { id: "defense-electronics", label: "Defense electronics" },
  { id: "manufacturing-exposure", label: "Manufacturing exposure" },
  { id: "recycling-end-of-life", label: "Recycling / end-of-life" },
] as const;

export type ApplicationDomain = (typeof applicationDomains)[number]["id"];

export type DomainRelevance =
  | "core"
  | "significant"
  | "selective"
  | "indirect"
  | "minimal";

export type CompanyExample = {
  company: string;
  role: string;
  evidenceNote: string;
  sourceIds: string[];
};

export type ApplicationExposure = {
  id: string;
  inputFamily: string;
  exampleMaterials: string[];
  endUses: string[];
  exposureMechanism: string;
  chinaExportControlRelevance: string;
  domainRelevance: Record<ApplicationDomain, DomainRelevance>;
  companyExamples?: CompanyExample[];
  evidenceStatus: ApplicationEvidenceStatus;
  confidence: "high" | "medium" | "low";
  caveat: string;
  sourceIds: string[];
  claimIds: string[];
};

export const applicationExposureCaveat =
  "This module is an exposure screen. It flags rare-earth inputs and adjacent critical-material families that sit inside the same export-control and qualification dynamics as the mine-to-magnet chain; it does not assert that every device, vendor, or deployment contains each input.";

export const applications: ApplicationExposure[] = [
  {
    id: "app-rare-earth-laser-dopants-active-fibers",
    inputFamily: "Rare-earth laser dopants and active fibers",
    exampleMaterials: [
      "Yb-doped fiber",
      "Er-doped fiber",
      "Nd:YAG",
      "Tm- and Ho-doped gain media",
    ],
    endUses: [
      "Fiber lasers and amplifiers",
      "Optical communications and sensing",
      "Lidar, metrology, and directed-energy-adjacent photonics",
    ],
    exposureMechanism:
      "Small dopant quantities can sit inside high-value optical gain media; exposure is less about mass and more about purity, host compatibility, specialty fiber fabrication, and qualified supplier depth.",
    chinaExportControlRelevance:
      "Rare-earth supply chains are exposed to Chinese mining, separation, and magnet-rare-earth concentration; export-control relevance is indirect unless a specific dopant, oxide, fiber, or technology transfer is controlled.",
    domainRelevance: {
      photonics: "core",
      lasers: "core",
      "optical-components": "significant",
      "semiconductor-tools": "selective",
      "ai-data-centers": "significant",
      "defense-electronics": "significant",
      "manufacturing-exposure": "core",
      "recycling-end-of-life": "minimal",
    },
    companyExamples: [
      {
        company: "Coherent",
        role: "Rare-earth-doped fiber and laser-material supplier",
        evidenceNote:
          "Company technical material describes rare-earth-doped fibers for near-infrared lasers and amplifiers.",
        sourceIds: ["src-coherent-rare-earth-doped-fiber"],
      },
      {
        company: "IPG Photonics",
        role: "Fiber-laser product supplier",
        evidenceNote:
          "Company product page is used as clean product-family evidence for specialty fiber-laser exposure, not as a full material disclosure.",
        sourceIds: ["src-ipg-single-frequency-fiber-lasers"],
      },
    ],
    evidenceStatus: "secondary-supported",
    confidence: "medium",
    caveat:
      "This flags active-media dependence only. It does not estimate dopant mass, fiber preform sourcing, or laser-module supplier shares.",
    sourceIds: [
      "src-coherent-rare-earth-doped-fiber",
      "src-ipg-single-frequency-fiber-lasers",
      "src-mdpi-rare-earth-doped-glass-ceramics",
      "src-iea-rare-earth-elements-2026",
    ],
    claimIds: ["claim-application-rare-earth-laser-dopants"],
  },
  {
    id: "app-rare-earth-functional-oxides-ceramics-coatings",
    inputFamily: "Rare-earth functional oxides, ceramics, and coatings",
    exampleMaterials: [
      "Y2O3",
      "CeO2",
      "Lu2O3",
      "YAG and rare-earth-doped glass ceramics",
    ],
    endUses: [
      "Laser ceramics and phosphors",
      "Optical coatings and protective ceramics",
      "Semiconductor-process chamber components and high-temperature functional materials",
    ],
    exposureMechanism:
      "The exposure is functional-material substitution risk: performance can depend on purity, particle morphology, coating process, and ceramic qualification rather than bulk rare-earth tonnage.",
    chinaExportControlRelevance:
      "China relevance is mainly upstream rare-earth oxide concentration and processing know-how; the export-control signal is weaker than for explicitly controlled gallium, germanium, indium, or tellurium items.",
    domainRelevance: {
      photonics: "selective",
      lasers: "significant",
      "optical-components": "significant",
      "semiconductor-tools": "core",
      "ai-data-centers": "indirect",
      "defense-electronics": "selective",
      "manufacturing-exposure": "core",
      "recycling-end-of-life": "selective",
    },
    companyExamples: [
      {
        company: "AGC",
        role: "Yttria coating supplier for semiconductor-manufacturing equipment",
        evidenceNote:
          "Company product page describes Y2O3 and yttrium oxyfluoride coatings for etch and deposition chamber components.",
        sourceIds: ["src-agc-yttria-coating"],
      },
      {
        company: "Merck KGaA / EMD Electronics",
        role: "Advanced oxide CMP slurry supplier",
        evidenceNote:
          "Company product page describes advanced oxide CMP slurries for semiconductor fabrication.",
        sourceIds: ["src-merck-advanced-oxide-cmp"],
      },
    ],
    evidenceStatus: "secondary-supported",
    confidence: "medium",
    caveat:
      "This is a broad materials family. Product-level exposure depends on the exact oxide, coating stack, and qualified ceramic supplier.",
    sourceIds: [
      "src-agc-yttria-coating",
      "src-merck-advanced-oxide-cmp",
      "src-mdpi-rare-earth-doped-glass-ceramics",
      "src-usgs-mcs-rare-earths",
    ],
    claimIds: ["claim-application-functional-rare-earth-oxides"],
  },
  {
    id: "app-rare-earth-permanent-magnets",
    inputFamily: "Rare-earth permanent magnets",
    exampleMaterials: [
      "NdFeB magnets",
      "Dy- and Tb-containing high-coercivity magnet grades",
      "Pr-Nd alloy inputs",
    ],
    endUses: [
      "Data-center cooling and power systems",
      "Robotics and precision motion",
      "Actuators, pumps, fans, generators, and optical-positioning hardware",
    ],
    exposureMechanism:
      "Exposure runs through motion, thermal-management, power-conversion, and precision-control subsystems around AI hardware, not only through the compute package itself.",
    chinaExportControlRelevance:
      "High: China dominates refined magnet rare earths and sintered permanent magnet production. April 2025 controls cover selected magnet-critical materials; downstream availability effects should be monitored rather than assumed.",
    domainRelevance: {
      photonics: "indirect",
      lasers: "minimal",
      "optical-components": "selective",
      "semiconductor-tools": "indirect",
      "ai-data-centers": "indirect",
      "defense-electronics": "significant",
      "manufacturing-exposure": "significant",
      "recycling-end-of-life": "significant",
    },
    companyExamples: [
      {
        company: "Noveon Magnetics",
        role: "Recycled NdFeB magnet manufacturer",
        evidenceNote:
          "Company page describes its San Marcos site and magnet-to-magnet process; treat as company-disclosed context, not independent output confirmation.",
        sourceIds: ["src-noveon-dfars"],
      },
    ],
    evidenceStatus: "partially-supported",
    confidence: "medium",
    caveat:
      "This is a systems exposure signal. It is not a claim that every AI server or photonics module contains rare-earth magnets.",
    sourceIds: [
      "src-iea-rare-earth-elements-2026",
      "src-doe-critical-materials",
      "src-mofcom-china-export-2025-04",
    ],
    claimIds: ["claim-application-ree-permanent-magnets-ai-hardware"],
  },
  {
    id: "app-gallium-compound-semiconductors",
    inputFamily: "Gallium compound semiconductors",
    exampleMaterials: ["GaAs", "GaN", "GaP", "InGaAs and related III-Vs"],
    endUses: [
      "RF power amplifiers and high-frequency electronics",
      "Laser diodes, LEDs, photodetectors, and solar cells",
      "Power electronics and optical interconnect-adjacent components",
    ],
    exposureMechanism:
      "Gallium exposure appears where III-V compound semiconductors enable speed, RF performance, power density, or optoelectronic conversion that silicon alone may not provide.",
    chinaExportControlRelevance:
      "High: China announced export controls on gallium-related items in 2023, and USGS identifies gallium use in GaAs, GaN, and GaP wafers for ICs and optoelectronics.",
    domainRelevance: {
      photonics: "significant",
      lasers: "significant",
      "optical-components": "selective",
      "semiconductor-tools": "selective",
      "ai-data-centers": "significant",
      "defense-electronics": "core",
      "manufacturing-exposure": "core",
      "recycling-end-of-life": "minimal",
    },
    companyExamples: [
      {
        company: "Qorvo",
        role: "GaN RF and power-device supplier",
        evidenceNote:
          "Company technology page describes GaN solutions for RF and power applications.",
        sourceIds: ["src-qorvo-gan-solutions"],
      },
      {
        company: "Infineon",
        role: "GaN power-technology supplier for AI data-center power",
        evidenceNote:
          "Company page links GaN power technology to AI data-center power supplies; it is product-family evidence, not a device-level material audit.",
        sourceIds: ["src-infineon-ai-psu-gan"],
      },
      {
        company: "Broadcom",
        role: "AI optical-component supplier",
        evidenceNote:
          "Company release describes AI optical-component products; use as optoelectronic exposure context, not as a material declaration for every component.",
        sourceIds: ["src-broadcom-ai-optical-components-2024"],
      },
    ],
    evidenceStatus: "primary-confirmed",
    confidence: "high",
    caveat:
      "The screen identifies material-family exposure; it does not map the gallium content of any particular AI accelerator, transceiver, or RF module.",
    sourceIds: [
      "src-usgs-gallium-statistics",
      "src-mofcom-gallium-germanium-export-controls-2023",
      "src-qorvo-gan-solutions",
      "src-infineon-ai-psu-gan",
      "src-broadcom-ai-optical-components-2024",
    ],
    claimIds: ["claim-application-gallium-compound-semiconductors"],
  },
  {
    id: "app-indium-compounds-transparent-conductors",
    inputFamily: "Indium compounds and transparent conductors",
    exampleMaterials: ["Indium tin oxide", "InP", "InGaAs", "InSb"],
    endUses: [
      "Transparent electrodes and displays",
      "Photodetectors and optical communications components",
      "Sensors, imaging, and optoelectronic packaging",
    ],
    exposureMechanism:
      "Indium exposure sits at the interface of conductivity and optical transparency, plus compound-semiconductor detector and photonic-device families.",
    chinaExportControlRelevance:
      "High for control signal: Chinese government sources reported export controls on indium-related items in 2025. Device-level exposure depends on whether the architecture uses ITO or indium compound semiconductors.",
    domainRelevance: {
      photonics: "core",
      lasers: "significant",
      "optical-components": "significant",
      "semiconductor-tools": "selective",
      "ai-data-centers": "significant",
      "defense-electronics": "significant",
      "manufacturing-exposure": "core",
      "recycling-end-of-life": "selective",
    },
    companyExamples: [
      {
        company: "Lumentum",
        role: "Optical and photonic product supplier for data-center networks",
        evidenceNote:
          "Company product page presents data-center optical products; it is used as product-family evidence, not as a material disclosure for every device.",
        sourceIds: ["src-lumentum-data-center-products"],
      },
      {
        company: "Coherent",
        role: "InP optoelectronics supplier",
        evidenceNote:
          "Company product category page identifies indium phosphide optoelectronics; use as product-family evidence for InP photonics exposure.",
        sourceIds: ["src-coherent-inp-optoelectronics"],
      },
    ],
    evidenceStatus: "primary-confirmed",
    confidence: "medium",
    caveat:
      "ITO is common in displays and transparent electrodes, but this does not mean all AI hardware has material exposure at strategic scale.",
    sourceIds: [
      "src-doe-ito-touchscreens",
      "src-scio-2025-w-te-bi-mo-in-export-controls",
      "src-lumentum-data-center-products",
      "src-coherent-inp-optoelectronics",
    ],
    claimIds: ["claim-application-indium-compounds-transparent-conductors"],
  },
  {
    id: "app-germanium-materials",
    inputFamily: "Germanium materials",
    exampleMaterials: ["Ge substrates", "Ge lenses and windows", "GeCl4", "SiGe"],
    endUses: [
      "Infrared optics and thermal imaging",
      "Fiber-optic systems",
      "Semiconductor substrates and silicon-germanium electronics",
    ],
    exposureMechanism:
      "Germanium exposure is strongest where infrared transmission, fiber-optic glass chemistry, or high-speed semiconductor materials matter to sensing, communications, or packaging.",
    chinaExportControlRelevance:
      "High: China announced export controls on germanium-related items in 2023, and USGS describes germanium uses in fiber optics, infrared devices, and semiconductor substrates.",
    domainRelevance: {
      photonics: "significant",
      lasers: "selective",
      "optical-components": "core",
      "semiconductor-tools": "selective",
      "ai-data-centers": "significant",
      "defense-electronics": "core",
      "manufacturing-exposure": "core",
      "recycling-end-of-life": "significant",
    },
    companyExamples: [
      {
        company: "Umicore",
        role: "Germanium material and infrared-optics supplier",
        evidenceNote:
          "Company pages describe germanium tetrachloride and infrared-optics products.",
        sourceIds: [
          "src-umicore-germanium-tetrachloride",
          "src-umicore-infrared-optics",
        ],
      },
      {
        company: "Indium Corporation",
        role: "Germanium compound supplier",
        evidenceNote:
          "Company product page describes germanium compounds; use as specialty-material exposure evidence, not market-share evidence.",
        sourceIds: ["src-indium-corp-germanium-compounds"],
      },
    ],
    evidenceStatus: "primary-confirmed",
    confidence: "high",
    caveat:
      "The exposure depends on optical wavelength, substrate choice, and package design; silicon photonics does not automatically imply germanium material dependence at every node.",
    sourceIds: [
      "src-usgs-germanium-profile",
      "src-mofcom-gallium-germanium-export-controls-2023",
      "src-umicore-germanium-tetrachloride",
      "src-umicore-infrared-optics",
      "src-indium-corp-germanium-compounds",
    ],
    claimIds: ["claim-application-germanium-materials"],
  },
  {
    id: "app-electro-optic-dielectric-oxide-family",
    inputFamily: "Electro-optic and dielectric oxide family",
    exampleMaterials: [
      "LiNbO3",
      "LiTaO3",
      "BaTiO3",
      "KTaO3 and related oxide platforms",
    ],
    endUses: [
      "Electro-optic modulators",
      "Frequency conversion and photonic integrated circuits",
      "RF photonics, timing, sensing, and optical switching",
    ],
    exposureMechanism:
      "Exposure comes from specialized crystal growth, wafer quality, domain engineering, and thin-film platform availability rather than commodity tonnage.",
    chinaExportControlRelevance:
      "Currently indirect in this screen: niobium, tantalum, lithium, and oxide-wafer supply chains matter, but the selected source does not establish a China export-control event for this whole family.",
    domainRelevance: {
      photonics: "core",
      lasers: "selective",
      "optical-components": "core",
      "semiconductor-tools": "core",
      "ai-data-centers": "significant",
      "defense-electronics": "significant",
      "manufacturing-exposure": "core",
      "recycling-end-of-life": "selective",
    },
    companyExamples: [
      {
        company: "Coherent",
        role: "Lithium-niobate wafer supplier",
        evidenceNote:
          "Company product page describes lithium-niobate wafers for waveguides, modulators, and sensors.",
        sourceIds: ["src-coherent-lithium-niobate-wafers"],
      },
      {
        company: "Sumitomo Metal Mining",
        role: "Lithium tantalate and lithium niobate material supplier",
        evidenceNote:
          "Company product page describes lithium tantalate and lithium niobate materials for electro-optic applications.",
        sourceIds: ["src-smm-lithium-tantalate-niobate"],
      },
    ],
    evidenceStatus: "secondary-supported",
    confidence: "medium",
    caveat:
      "This family is included because of photonic function, not because a complete supply-chain control case has been established.",
    sourceIds: [
      "src-mdpi-lithium-niobate-electro-optic-devices",
      "src-coherent-lithium-niobate-wafers",
      "src-smm-lithium-tantalate-niobate",
    ],
    claimIds: ["claim-application-electro-optic-dielectric-oxides"],
  },
  {
    id: "app-tellurium-centered-ir-ao-radiation-materials",
    inputFamily: "Tellurium-centered IR, acousto-optic, and radiation materials",
    exampleMaterials: ["TeO2", "CdTe", "CdZnTe", "PbTe and related tellurides"],
    endUses: [
      "Acousto-optic modulators and deflectors",
      "Infrared and radiation-detection materials",
      "Photovoltaic and specialized optoelectronic materials",
    ],
    exposureMechanism:
      "Tellurium exposure appears in specialty crystal and compound materials where optical, acoustic, or radiation-response properties are hard to substitute quickly.",
    chinaExportControlRelevance:
      "High for control signal: Chinese government sources reported export controls on tellurium-related items in 2025; USGS also treats tellurium as a byproduct commodity with concentrated supply context.",
    domainRelevance: {
      photonics: "selective",
      lasers: "selective",
      "optical-components": "core",
      "semiconductor-tools": "selective",
      "ai-data-centers": "minimal",
      "defense-electronics": "core",
      "manufacturing-exposure": "significant",
      "recycling-end-of-life": "selective",
    },
    companyExamples: [
      {
        company: "G&H",
        role: "Tellurium-dioxide crystal supplier",
        evidenceNote:
          "Company materials page describes TeO2 crystals used in acousto-optic devices.",
        sourceIds: ["src-gh-teo2-crystals"],
      },
      {
        company: "Teledyne Space Imaging",
        role: "HgCdTe infrared focal-plane-array supplier",
        evidenceNote:
          "Company product page identifies HgCdTe infrared detector arrays; use as telluride detector-family evidence.",
        sourceIds: ["src-teledyne-hawaii-hgcdte-fpa"],
      },
      {
        company: "Kromek",
        role: "CZT radiation-detection material supplier",
        evidenceNote:
          "Company technology page describes cadmium zinc telluride radiation-detection materials.",
        sourceIds: ["src-kromek-czt"],
      },
    ],
    evidenceStatus: "primary-confirmed",
    confidence: "medium",
    caveat:
      "This is an architecture-dependent exposure family. Te-centered materials are important in specific photonic and detector systems, not universal AI hardware inputs.",
    sourceIds: [
      "src-usgs-selenium-tellurium-statistics",
      "src-gh-teo2-crystals",
      "src-teledyne-hawaii-hgcdte-fpa",
      "src-kromek-czt",
      "src-scio-2025-w-te-bi-mo-in-export-controls",
    ],
    claimIds: ["claim-application-tellurium-ir-ao-radiation"],
  },
];
