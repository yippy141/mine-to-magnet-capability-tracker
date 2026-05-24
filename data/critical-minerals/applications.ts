export type ApplicationEvidenceStatus =
  | "primary-confirmed"
  | "secondary-supported"
  | "partially-supported"
  | "unverified-lead";

export type ApplicationIntensity =
  | "core"
  | "major"
  | "specific"
  | "indirect"
  | "limited";

export type ApplicationDomainId =
  | "compute"
  | "optical-links"
  | "sensing"
  | "rf-power"
  | "photonic-integration"
  | "thermal-motion";

export type ApplicationDomain = {
  id: ApplicationDomainId;
  label: string;
  shortLabel: string;
  description: string;
};

export const applicationDomains: ApplicationDomain[] = [
  {
    id: "compute",
    label: "Compute and memory",
    shortLabel: "Compute",
    description:
      "Semiconductor substrates, advanced compute packaging, and memory adjacency.",
  },
  {
    id: "optical-links",
    label: "Optical links",
    shortLabel: "Optical links",
    description:
      "Fiber lasers, transceivers, and optical communications, including data-center interconnect.",
  },
  {
    id: "sensing",
    label: "Sensing and imaging",
    shortLabel: "Sensing",
    description:
      "Lidar, infrared imaging, photodetectors, radiation detection, and machine perception.",
  },
  {
    id: "rf-power",
    label: "RF and power",
    shortLabel: "RF and power",
    description:
      "RF amplifiers, high-frequency electronics, and power-conversion devices around compute.",
  },
  {
    id: "photonic-integration",
    label: "Photonic integration",
    shortLabel: "PIC",
    description:
      "Photonic integrated circuits, modulators, switching, and frequency conversion.",
  },
  {
    id: "thermal-motion",
    label: "Thermal and motion",
    shortLabel: "Thermal/motion",
    description:
      "Magnets, motors, fans, pumps, and motion-control hardware in data-center and robotics systems.",
  },
];

export const applicationIntensityDefinitions: {
  id: ApplicationIntensity;
  label: string;
  description: string;
}[] = [
  {
    id: "core",
    label: "Core",
    description: "Primary performance-limiting input in this domain.",
  },
  {
    id: "major",
    label: "Major",
    description:
      "Common enabling input, though not universal across all systems.",
  },
  {
    id: "specific",
    label: "Specific",
    description:
      "Important in selected device classes, architectures, or components.",
  },
  {
    id: "indirect",
    label: "Indirect",
    description:
      "Mainly present through supporting subsystems, tools, or materials.",
  },
  {
    id: "limited",
    label: "Limited",
    description: "Niche, episodic, or weakly evidenced relevance.",
  },
];

export type ApplicationExposure = {
  id: string;
  inputFamily: string;
  exampleMaterials: string[];
  endUses: string[];
  exposureMechanism: string;
  chinaExportControlRelevance: string;
  evidenceStatus: ApplicationEvidenceStatus;
  confidence: "high" | "medium" | "low";
  intensities: Partial<Record<ApplicationDomainId, ApplicationIntensity>>;
  caveat: string;
  sourceIds: string[];
  claimIds: string[];
};

export const applicationExposureCaveat =
  "Exposure screen. Presence and strategic relevance are public-source based; exact bill-of-material quantities are usually not disclosed.";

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
    evidenceStatus: "secondary-supported",
    confidence: "medium",
    intensities: {
      "optical-links": "core",
      sensing: "major",
      "photonic-integration": "specific",
      compute: "limited",
      "rf-power": "limited",
      "thermal-motion": "limited",
    },
    caveat:
      "This flags active-media dependence only. It does not estimate dopant mass, fiber preform sourcing, or laser-module supplier shares.",
    sourceIds: [
      "src-coherent-rare-earth-doped-fiber",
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
    evidenceStatus: "secondary-supported",
    confidence: "medium",
    intensities: {
      "optical-links": "major",
      compute: "specific",
      sensing: "specific",
      "photonic-integration": "specific",
      "thermal-motion": "indirect",
      "rf-power": "indirect",
    },
    caveat:
      "This is a broad materials family. Product-level exposure depends on the exact oxide, coating stack, and qualified ceramic supplier.",
    sourceIds: [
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
      "High: China dominates refined magnet rare earths and sintered permanent magnet production, and rare-earth export controls can affect magnet-critical materials and downstream availability.",
    evidenceStatus: "partially-supported",
    confidence: "medium",
    intensities: {
      "thermal-motion": "core",
      "rf-power": "major",
      compute: "indirect",
      sensing: "indirect",
      "optical-links": "indirect",
      "photonic-integration": "limited",
    },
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
    evidenceStatus: "primary-confirmed",
    confidence: "high",
    intensities: {
      "rf-power": "core",
      "optical-links": "core",
      sensing: "major",
      "photonic-integration": "major",
      compute: "specific",
      "thermal-motion": "limited",
    },
    caveat:
      "The screen identifies material-family exposure; it does not map the gallium content of any particular AI accelerator, transceiver, or RF module.",
    sourceIds: [
      "src-usgs-gallium-statistics",
      "src-mofcom-gallium-germanium-export-controls-2023",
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
    evidenceStatus: "primary-confirmed",
    confidence: "medium",
    intensities: {
      "optical-links": "major",
      sensing: "major",
      "photonic-integration": "major",
      compute: "specific",
      "rf-power": "specific",
      "thermal-motion": "limited",
    },
    caveat:
      "ITO is common in displays and transparent electrodes, but this does not mean all AI hardware has material exposure at strategic scale.",
    sourceIds: ["src-doe-ito-touchscreens", "src-scio-2025-w-te-bi-mo-in-export-controls"],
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
    evidenceStatus: "primary-confirmed",
    confidence: "high",
    intensities: {
      sensing: "core",
      "optical-links": "major",
      compute: "major",
      "photonic-integration": "major",
      "rf-power": "specific",
      "thermal-motion": "limited",
    },
    caveat:
      "The exposure depends on optical wavelength, substrate choice, and package design; silicon photonics does not automatically imply germanium material dependence at every node.",
    sourceIds: [
      "src-usgs-germanium-profile",
      "src-mofcom-gallium-germanium-export-controls-2023",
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
    evidenceStatus: "secondary-supported",
    confidence: "medium",
    intensities: {
      "photonic-integration": "core",
      "optical-links": "core",
      "rf-power": "major",
      sensing: "specific",
      compute: "limited",
      "thermal-motion": "limited",
    },
    caveat:
      "This family is included because of photonic function, not because a complete supply-chain control case has been established.",
    sourceIds: ["src-mdpi-lithium-niobate-electro-optic-devices"],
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
    evidenceStatus: "primary-confirmed",
    confidence: "medium",
    intensities: {
      sensing: "major",
      "photonic-integration": "specific",
      "optical-links": "specific",
      compute: "limited",
      "rf-power": "limited",
      "thermal-motion": "limited",
    },
    caveat:
      "This is an architecture-dependent exposure family. Te-centered materials are important in specific photonic and detector systems, not universal AI hardware inputs.",
    sourceIds: [
      "src-usgs-selenium-tellurium-statistics",
      "src-gh-teo2-crystals",
      "src-scio-2025-w-te-bi-mo-in-export-controls",
    ],
    claimIds: ["claim-application-tellurium-ir-ao-radiation"],
  },
];
