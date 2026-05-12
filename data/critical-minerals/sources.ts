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
  {
    id: "src-signal-pax-silica-framing",
    title:
      "Analyst commentary on a U.S.-led critical-minerals alliance framing ('Pax Silica')",
    publisher: "Various analyst commentary",
    url: "#pending-citation",
    sourceType: "signal",
    dateAccessed: "2026-05-11",
    geography: ["us", "allies"],
    minerals: ["rare-earths"],
    confidence: "low",
    notes:
      "'Pax Silica' is an analytical framing used in commentary, not a chartered program name. Treat as signal-only pending a primary citation; URL is a placeholder.",
  },
];
