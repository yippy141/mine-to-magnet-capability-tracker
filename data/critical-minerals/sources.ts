export type SourceType =
  | "official"
  | "institutional-data"
  | "think-tank"
  | "company"
  | "news"
  | "academic"
  | "professional-association"
  | "signal";

export type Source = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  sourceType: SourceType;
  datePublished?: string;
  dateAccessed: string;
  geography?: string[];
  minerals?: string[];
  stages?: string[];
  confidence: "high" | "medium" | "low";
  notes?: string;
};

export const sources: Source[] = [
  {
    id: "src-usgs-mcs-rare-earths",
    title: "Mineral Commodity Summaries: Rare Earths",
    publisher: "U.S. Geological Survey",
    url: "https://www.usgs.gov/centers/national-minerals-information-center/rare-earths-statistics-and-information",
    sourceType: "official",
    dateAccessed: "2026-05-11",
    geography: ["global", "us"],
    minerals: ["rare-earths"],
    stages: ["stage-mining", "stage-separation-oxides"],
    confidence: "high",
    notes:
      "Authoritative annual reference for global REE production and U.S. import reliance. Cite the most recent MCS edition for the year being quoted.",
  },
  {
    id: "src-iea-rare-earth-elements-2026",
    title: "Rare Earth Elements",
    publisher: "International Energy Agency",
    url: "https://www.iea.org/reports/rare-earth-elements",
    sourceType: "institutional-data",
    datePublished: "2026",
    dateAccessed: "2026-05-13",
    geography: ["global", "china"],
    minerals: ["rare-earths", "ndfeb"],
    stages: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-sintered-magnets",
    ],
    confidence: "high",
    notes:
      "IEA 2026 report on rare-earth-element supply chains. Use for 2024 magnet-rare-earth mining, refining, and sintered permanent magnet concentration metrics.",
  },
  {
    id: "src-nasem-mineral-resources-workforce",
    title:
      "Building Capacity for the U.S. Mineral Resources Workforce: Proceedings of a Workshop",
    publisher: "National Academies of Sciences, Engineering, and Medicine",
    url: "https://www.nationalacademies.org/publications/27733",
    sourceType: "institutional-data",
    datePublished: "2024",
    dateAccessed: "2026-05-13",
    geography: ["us"],
    minerals: ["rare-earths"],
    stages: ["stage-mining", "stage-beneficiation"],
    confidence: "high",
    notes:
      "National Academies workshop proceedings on U.S. mineral resources workforce capacity. Use for mining-engineering enrollment trend context.",
  },
  {
    id: "src-dla-strategic-materials",
    title: "DLA Strategic Materials Program",
    publisher: "U.S. Defense Logistics Agency",
    url: "https://www.dla.mil/Strategic-Materials/",
    sourceType: "official",
    dateAccessed: "2026-05-11",
    geography: ["us"],
    minerals: ["rare-earths"],
    stages: ["stage-mining", "stage-separation-oxides", "stage-metals-alloys"],
    confidence: "high",
    notes:
      "Manages the National Defense Stockpile. Transaction-level acquisitions require DLA press releases or congressional reporting for specifics.",
  },
  {
    id: "src-exim-project-vault",
    title: "Fact Sheet: U.S. Strategic Critical Minerals Reserve",
    publisher: "Export-Import Bank of the United States",
    url: "https://www.exim.gov/news/fact-sheet/project-vault",
    sourceType: "official",
    dateAccessed: "2026-05-13",
    geography: ["us"],
    minerals: ["rare-earths"],
    stages: ["stage-separation-oxides", "stage-metals-alloys", "stage-sintered-magnets"],
    confidence: "high",
    notes:
      "Official EXIM fact sheet for Project Vault and the U.S. Strategic Critical Minerals Reserve. Use for announced financing and reserve structure; it does not disclose inventory, locations, drawdown rules, or downstream operating capacity.",
  },
  {
    id: "src-doe-critical-materials",
    title: "DOE Critical Materials Strategy and Programs",
    publisher: "U.S. Department of Energy",
    url: "https://www.energy.gov/eere/critical-materials",
    sourceType: "official",
    dateAccessed: "2026-05-11",
    geography: ["us"],
    minerals: ["rare-earths"],
    stages: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-powder-production",
      "stage-sintered-magnets",
      "stage-recycling",
    ],
    confidence: "high",
    notes:
      "Umbrella reference for DOE critical-materials work, including LPO loans, MESC, and the Critical Materials Innovation Hub at Ames National Laboratory.",
  },
  {
    id: "src-doe-critical-materials-career-map",
    title: "Just Launched: A Critical Materials Career Map",
    publisher: "U.S. Department of Energy",
    url: "https://www.energy.gov/cmm/articles/just-launched-critical-materials-career-map",
    sourceType: "official",
    datePublished: "2025-12-17",
    dateAccessed: "2026-05-13",
    geography: ["us"],
    minerals: ["rare-earths"],
    stages: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    confidence: "high",
    notes:
      "DOE announcement of the Critical Materials Career Map developed by AMMTO with the National Laboratory of the Rockies and Julius Education.",
  },
  {
    id: "src-critical-materials-career-map-live",
    title: "Critical Materials Career Map",
    publisher: "U.S. Department of Energy / AMMTO",
    url: "https://criticalmaterials.careerpathplatform.com/map/",
    sourceType: "official",
    dateAccessed: "2026-05-13",
    geography: ["us"],
    minerals: ["rare-earths"],
    stages: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    confidence: "medium",
    notes:
      "Live public workforce tool linked from DOE's Critical Minerals and Materials Program resources. Treat as operating evidence for the tool, not as evidence of training throughput.",
  },
  {
    id: "src-netl-cmm-workforce-development",
    title: "Critical Minerals & Materials Workforce Development",
    publisher: "National Energy Technology Laboratory",
    url: "https://www.netl.doe.gov/resource-sustainability/critical-minerals-and-materials/workforce-development",
    sourceType: "official",
    dateAccessed: "2026-05-13",
    geography: ["us"],
    minerals: ["rare-earths"],
    stages: ["stage-mining", "stage-beneficiation", "stage-separation-oxides"],
    confidence: "high",
    notes:
      "NETL overview of workforce needs and workforce-development efforts tied to critical minerals and materials, including academic research and CORE-CM activity.",
  },
  {
    id: "src-state-msp",
    title: "Minerals Security Partnership",
    publisher: "U.S. Department of State",
    url: "https://www.state.gov/minerals-security-partnership/",
    sourceType: "official",
    dateAccessed: "2026-05-11",
    geography: ["us", "allies"],
    minerals: ["rare-earths"],
    confidence: "high",
    notes:
      "Multilateral diplomatic vehicle that hosts critical-minerals ministerial-level meetings among partner economies.",
  },
  {
    id: "src-state-pax-silica-initiative",
    title: "Pax Silica Initiative",
    publisher: "U.S. Department of State",
    url: "https://www.state.gov/releases/office-of-the-spokesperson/2025/12/pax-silica-initiative/",
    sourceType: "official",
    datePublished: "2025-12-11",
    dateAccessed: "2026-05-13",
    geography: ["us", "allies"],
    minerals: ["rare-earths"],
    stages: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    confidence: "high",
    notes:
      "Official State Department announcement framing Pax Silica as a U.S.-led initiative for secure technology supply chains, including critical minerals and energy inputs.",
  },
  {
    id: "src-state-pax-silica-fund",
    title: "Department of State Launches Pax Silica Fund",
    publisher: "U.S. Department of State",
    url: "https://www.state.gov/releases/office-of-the-spokesperson/2026/03/department-of-state-launches-pax-silica-fund/",
    sourceType: "official",
    datePublished: "2026-03-26",
    dateAccessed: "2026-05-13",
    geography: ["us", "allies"],
    minerals: ["rare-earths"],
    stages: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    confidence: "high",
    notes:
      "Official State Department release announcing intended foreign-assistance funding for the Pax Silica Fund, subject to working with Congress. Use carefully: intent to allocate funding is not the same as project deployment.",
  },
  {
    id: "src-state-critical-minerals-ministerial-2026",
    title: "2026 Critical Minerals Ministerial",
    publisher: "U.S. Department of State",
    url: "https://www.state.gov/releases/office-of-the-spokesperson/2026/02/2026-critical-minerals-ministerial/",
    sourceType: "official",
    datePublished: "2026-02-04",
    dateAccessed: "2026-05-13",
    geography: ["us", "allies", "global"],
    minerals: ["rare-earths"],
    stages: [
      "stage-mining",
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    confidence: "high",
    notes:
      "Official State Department fact sheet for the 2026 Critical Minerals Ministerial, including FORGE launch context and diplomatic participation. It does not by itself evidence operating capacity.",
  },
  {
    id: "src-mofcom-china-export-2025-04",
    title:
      "Announcement on Export Controls of Certain Medium and Heavy Rare-Earth Items",
    publisher: "Ministry of Commerce of the People's Republic of China",
    url: "https://english.mofcom.gov.cn/",
    sourceType: "official",
    datePublished: "2025-04-04",
    dateAccessed: "2026-05-11",
    geography: ["china", "global"],
    minerals: ["rare-earths"],
    stages: [
      "stage-separation-oxides",
      "stage-metals-alloys",
      "stage-sintered-magnets",
    ],
    confidence: "medium",
    notes:
      "Primary Chinese-government announcement of expanded export-licensing requirements on medium and heavy rare earths in April 2025. Confirm bulletin URL against the official Chinese-language gazette and cross-check element coverage with English-language wire reporting before quoting specifics.",
  },
  {
    id: "src-csis-critical-minerals",
    title: "CSIS Critical Minerals coverage",
    publisher: "Center for Strategic and International Studies",
    url: "https://www.csis.org/topics/critical-minerals",
    sourceType: "think-tank",
    dateAccessed: "2026-05-11",
    geography: ["us", "global"],
    minerals: ["rare-earths"],
    confidence: "medium",
    notes:
      "Think-tank program publishing recurring analysis of REE supply chains, allied coordination, and Chinese policy. Treat specific interpretations as secondary.",
  },
];
