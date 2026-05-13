export type HeroMetric = {
  id: string;
  eyebrow: string;
  value: string;
  label: string;
  asOfDate: string;
  claimIds: string[];
  sourceIds: string[];
  caveat?: string;
};

export const heroMetrics: HeroMetric[] = [
  {
    id: "metric-china-mined-magnet-ree-share-2024",
    eyebrow: "Mined magnet rare earths",
    value: "60%",
    label: "China share of global mined production in 2024",
    asOfDate: "2024",
    claimIds: ["claim-iea-2024-china-mined-magnet-ree-share"],
    sourceIds: ["src-iea-rare-earth-elements-2026"],
  },
  {
    id: "metric-china-refined-magnet-ree-share-2024",
    eyebrow: "Refined magnet rare earths",
    value: "91%",
    label: "China share of global refined output in 2024",
    asOfDate: "2024",
    claimIds: ["claim-iea-2024-china-refined-magnet-ree-share"],
    sourceIds: ["src-iea-rare-earth-elements-2026"],
  },
  {
    id: "metric-china-sintered-magnet-share-2024",
    eyebrow: "Sintered permanent magnets",
    value: "94%",
    label: "China share of global production in 2024",
    asOfDate: "2024",
    claimIds: ["claim-iea-2024-china-sintered-magnet-share"],
    sourceIds: ["src-iea-rare-earth-elements-2026"],
  },
  {
    id: "metric-us-mining-engineering-undergrads-2023",
    eyebrow: "U.S. mining-engineering pipeline",
    value: "590",
    label: "Undergraduates in spring 2023, down from 1,449 in 2015",
    asOfDate: "2023",
    claimIds: ["claim-nasem-us-mining-engineering-undergrads-2023"],
    sourceIds: ["src-nasem-mineral-resources-workforce"],
  },
];
