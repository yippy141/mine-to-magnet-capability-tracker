export type SupplyChainStage = {
  id: string;
  name: string;
  order: number;
  description: string;
  keyOutputs: string[];
  capabilityIds: string[];
  claimIds: string[];
  sourceIds: string[];
};

export const supplyChainStages: SupplyChainStage[] = [
  {
    id: "stage-mining",
    name: "Mining",
    order: 1,
    description:
      "Extraction of rare-earth-bearing ore from open-pit or underground operations, typically as bastnäsite-, monazite-, or ion-adsorption-clay-hosted resources.",
    keyOutputs: ["Run-of-mine rare-earth ore"],
    capabilityIds: ["cap-norm-waste-management", "cap-ehs-permitting"],
    claimIds: [],
    sourceIds: ["src-usgs-mcs-rare-earths"],
  },
  {
    id: "stage-beneficiation",
    name: "Beneficiation",
    order: 2,
    description:
      "Physical concentration of ore — crushing, grinding, flotation, magnetic and gravity separation — to produce an upgraded mineral concentrate.",
    keyOutputs: ["Upgraded REE mineral concentrate (TREO basis)"],
    capabilityIds: ["cap-norm-waste-management", "cap-skilled-operator-pipeline"],
    claimIds: [],
    sourceIds: ["src-usgs-mcs-rare-earths"],
  },
  {
    id: "stage-cracking-leaching",
    name: "Cracking and Leaching",
    order: 3,
    description:
      "Chemical attack on the mineral concentrate (acid bake, caustic crack, or pressure leach) to put rare earths into solution and reject gangue and radioactive byproducts.",
    keyOutputs: ["Mixed rare-earth pregnant leach solution", "Solid residues incl. NORM"],
    capabilityIds: [
      "cap-hydrometallurgical-process-control",
      "cap-norm-waste-management",
      "cap-ehs-permitting",
    ],
    claimIds: ["claim-china-refining-share"],
    sourceIds: ["src-usgs-mcs-rare-earths", "src-doe-critical-materials"],
  },
  {
    id: "stage-separation-oxides",
    name: "Separation into Oxides",
    order: 4,
    description:
      "Counter-current solvent-extraction (or ion-exchange) trains that resolve the mixed REE solution into individual high-purity oxides, the central bottleneck for non-Chinese capacity.",
    keyOutputs: [
      "Nd2O3, Pr6O11, Dy2O3, Tb4O7 and other individual REE oxides at magnet-grade purity",
    ],
    capabilityIds: [
      "cap-solvent-extraction-scaleup",
      "cap-hydrometallurgical-process-control",
      "cap-process-tacit-knowhow",
    ],
    claimIds: ["claim-china-refining-share", "claim-downstream-bottleneck"],
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
  },
  {
    id: "stage-metals-alloys",
    name: "Metals and Alloys",
    order: 5,
    description:
      "Reduction of REE oxides to metals (typically via molten-salt electrolysis or calciothermic routes) and strip-casting of NdFeB master alloy.",
    keyOutputs: ["Nd, Pr, Dy, Tb metals", "NdFeB strip-cast alloy"],
    capabilityIds: ["cap-metal-alloy-conversion", "cap-process-tacit-knowhow"],
    claimIds: ["claim-downstream-bottleneck"],
    sourceIds: ["src-doe-critical-materials"],
  },
  {
    id: "stage-powder-production",
    name: "Powder Production",
    order: 6,
    description:
      "Hydrogen decrepitation and jet milling of strip-cast alloy to produce fine, anisotropy-controlled NdFeB powder ready for pressing and sintering.",
    keyOutputs: ["Fine NdFeB powder"],
    capabilityIds: ["cap-powder-metallurgy", "cap-process-tacit-knowhow"],
    claimIds: [
      "claim-china-sintered-magnet-share",
      "claim-downstream-bottleneck",
    ],
    sourceIds: ["src-doe-critical-materials"],
  },
  {
    id: "stage-sintered-magnets",
    name: "Sintered NdFeB Magnets",
    order: 7,
    description:
      "Aligned pressing, vacuum sintering, heat treatment, machining, and surface coating to produce finished sintered NdFeB permanent magnets.",
    keyOutputs: ["Finished sintered NdFeB magnets"],
    capabilityIds: [
      "cap-powder-metallurgy",
      "cap-magnet-qa",
      "cap-plant-commissioning",
    ],
    claimIds: [
      "claim-china-sintered-magnet-share",
      "claim-downstream-bottleneck",
    ],
    sourceIds: ["src-doe-critical-materials", "src-csis-critical-minerals"],
  },
  {
    id: "stage-component-integration",
    name: "Component Integration",
    order: 8,
    description:
      "Magnetization and assembly of magnets into rotors, generators, motors, sensors, and other end-use components.",
    keyOutputs: ["Magnet sub-assemblies for motors, generators, and devices"],
    capabilityIds: ["cap-magnet-qa"],
    claimIds: [],
    sourceIds: ["src-doe-critical-materials"],
  },
  {
    id: "stage-recycling",
    name: "Recycling",
    order: 9,
    description:
      "Recovery of rare-earth content from end-of-life magnets, manufacturing swarf, and electronic scrap via short-loop or hydrometallurgical routes.",
    keyOutputs: [
      "Recovered REE oxides or alloys from end-of-life magnets and swarf",
    ],
    capabilityIds: [
      "cap-hydrometallurgical-process-control",
      "cap-ehs-permitting",
    ],
    claimIds: [],
    sourceIds: ["src-doe-critical-materials"],
  },
];
