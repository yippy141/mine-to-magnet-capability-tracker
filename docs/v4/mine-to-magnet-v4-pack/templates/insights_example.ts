export type Insight = {
  id: string;
  title: string;
  dek: string;
  body: string;
  visualType: "metric-step" | "stage-risk" | "matrix" | "timeline" | "evidence-map";
  relatedPage: "/tracker" | "/projects" | "/applications" | "/workforce" | "/timeline" | "/chain";
  claimIds: string[];
  sourceIds: string[];
  confidence: "high" | "medium" | "low";
};

export const insights: Insight[] = [
  {
    id: "insight-downstream-step-up",
    title: "The chain gets more concentrated downstream.",
    dek: "China's position is strong in mining, dominant in refining, and near-total in sintered magnets.",
    body: "For magnet rare earths, the sharper risk is not just ore access. It is the conversion chain from separated oxides into metals, alloys, powders, and qualified magnets.",
    visualType: "metric-step",
    relatedPage: "/chain",
    claimIds: ["claim-iea-china-magnet-ree-2024"],
    sourceIds: ["src-iea-rare-earth-elements-2026"],
    confidence: "high",
  },
];
