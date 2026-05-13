import type { BadgeTone } from "@/components/Badge";
import type { RiskLevel } from "@/components/tones";
import { sources } from "@/data/critical-minerals/sources";
import { claims } from "@/data/critical-minerals/claims";
import { initiatives } from "@/data/critical-minerals/initiatives";
import { supplyChainStages } from "@/data/critical-minerals/supply-chain-stages";
import { capabilities } from "@/data/critical-minerals/capabilities";
import { roles } from "@/data/critical-minerals/roles";
import { assessments } from "@/data/critical-minerals/assessments";

export const stageById = (id: string) =>
  supplyChainStages.find((s) => s.id === id);
export const sourceById = (id: string) => sources.find((s) => s.id === id);
export const claimById = (id: string) => claims.find((c) => c.id === id);
export const initiativeById = (id: string) =>
  initiatives.find((i) => i.id === id);
export const capabilityById = (id: string) =>
  capabilities.find((c) => c.id === id);
export const roleById = (id: string) => roles.find((r) => r.id === id);

export const stagesOrdered = [...supplyChainStages].sort(
  (a, b) => a.order - b.order,
);

const matrixOrder = [
  "asmt-china-ree-export-controls-2025",
  "asmt-critical-minerals-ministerial",
  "asmt-project-vault",
  "asmt-pax-silica-fund",
  "asmt-doe-critical-materials-career-map",
  "asmt-netl-cmm-workforce-development",
  "asmt-forge",
  "asmt-pax-silica",
];

export const orderedAssessments = matrixOrder
  .map((id) => assessments.find((a) => a.id === id))
  .filter((a): a is (typeof assessments)[number] => Boolean(a));

export const severityGroups: {
  label: string;
  severity: RiskLevel;
  tone: BadgeTone;
}[] = [
  { label: "Very high severity", severity: "very-high", tone: "critical" },
  { label: "High severity", severity: "high", tone: "warning" },
  { label: "Medium severity", severity: "medium", tone: "caution" },
  { label: "Lower severity", severity: "low", tone: "positive" },
];

export const keyFindings = [
  {
    n: "01",
    title: "The bottleneck is downstream.",
    body: "Ore is not the binding constraint. Separations, metal and alloy conversion, powder, sintered magnets, and customer qualification are where non-Chinese capacity stalls.",
  },
  {
    n: "02",
    title: "Talent is embedded in capability, not separate from it.",
    body: "Solvent-extraction trains, sintering furnaces, and customer qualification cycles run on tacit judgment held by operators, supervisors, and process engineers, not on documents.",
  },
  {
    n: "03",
    title: "Policy moves faster than workforce.",
    body: "Loans, stockpiles, ministerials, and demand guarantees are accumulating. Programs that train and retain the operators and commissioning leads behind them are not keeping pace.",
  },
];

export const talentDimensions: {
  title: string;
  body: string;
  roleIds: string[];
}[] = [
  {
    title: "Formal education pipeline",
    body: "Universities and community colleges feeding mining, metallurgy, materials, and chemical engineering programs.",
    roleIds: ["role-mining-engineer-ree", "role-metallurgist-magnet"],
  },
  {
    title: "Experienced plant operators",
    body: "Operators who have run separation, sintering, and hydromet circuits at commercial scale and through ramp-up.",
    roleIds: ["role-sintering-operator", "role-skilled-trades-instrumentation"],
  },
  {
    title: "Process scale-up know-how",
    body: "Judgment to move a process from pilot to commercial production without losing yield, recovery, or product quality.",
    roleIds: ["role-separations-engineer", "role-plant-commissioning-lead"],
  },
  {
    title: "Quality and customer qualification",
    body: "Discipline to shepherd magnets through long automotive, defense, and industrial sampling and audit cycles.",
    roleIds: ["role-magnet-qa-engineer"],
  },
  {
    title: "EHS and permitting",
    body: "Capacity to handle NORM, tailings, water, air, and waste permitting at U.S. and allied jurisdictions.",
    roleIds: ["role-ehs-permitting-lead"],
  },
  {
    title: "Maintenance and commissioning",
    body: "Skilled trades and commissioning leads who keep plants on spec through ramp-up and steady state.",
    roleIds: [
      "role-plant-commissioning-lead",
      "role-skilled-trades-instrumentation",
    ],
  },
  {
    title: "Interdisciplinary engineering",
    body: "Chemical, materials, electrical, and process engineering capacity that can move across stages of a single plant.",
    roleIds: ["role-hydromet-process-engineer", "role-metallurgist-magnet"],
  },
];

export function stageRiskFromCapabilities(
  stageId: string,
): "low" | "medium" | "high" {
  const linked = capabilities.filter((c) => c.stageIds.includes(stageId));
  if (linked.length === 0) return "low";
  if (linked.some((c) => c.transferability === "low")) return "high";
  if (linked.every((c) => c.transferability === "high")) return "low";
  return "medium";
}

export function transparencyTone(level: "high" | "medium" | "low"): BadgeTone {
  if (level === "high") return "positive";
  if (level === "medium") return "caution";
  return "warning";
}
