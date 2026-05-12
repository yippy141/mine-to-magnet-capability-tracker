import type { BadgeTone } from "./Badge";

export type Confidence = "high" | "medium" | "low";
export type RiskLevel = "low" | "medium" | "high" | "very-high";
export type Workforce =
  | "none-found"
  | "implicit"
  | "explicit"
  | "funded"
  | "operational";
export type EvidenceStatus =
  | "primary-confirmed"
  | "secondary-supported"
  | "partially-supported"
  | "unverified-lead"
  | "contested";
export type OperatingEvidence =
  | "none"
  | "announced"
  | "pilot"
  | "commercial-scale"
  | "independent-confirmation";
export type Transferability = "low" | "medium" | "high";
export type EvidenceStrength = "strong" | "partial" | "weak";

export function confidenceTone(c: Confidence): BadgeTone {
  return c === "high" ? "positive" : c === "medium" ? "caution" : "neutral";
}

export function riskTone(r: RiskLevel): BadgeTone {
  return r === "low"
    ? "positive"
    : r === "medium"
    ? "caution"
    : r === "high"
    ? "warning"
    : "critical";
}

export function workforceTone(w: Workforce): BadgeTone {
  switch (w) {
    case "none-found":
      return "critical";
    case "implicit":
      return "caution";
    case "explicit":
      return "info";
    case "funded":
      return "positive";
    case "operational":
      return "positive";
  }
}

export function evidenceTone(e: EvidenceStatus): BadgeTone {
  switch (e) {
    case "primary-confirmed":
      return "positive";
    case "secondary-supported":
      return "info";
    case "partially-supported":
      return "caution";
    case "unverified-lead":
      return "neutral";
    case "contested":
      return "critical";
  }
}

export function operatingEvidenceTone(o: OperatingEvidence): BadgeTone {
  switch (o) {
    case "none":
      return "critical";
    case "announced":
      return "caution";
    case "pilot":
      return "info";
    case "commercial-scale":
      return "positive";
    case "independent-confirmation":
      return "positive";
  }
}

export function transferabilityTone(t: Transferability): BadgeTone {
  return t === "low" ? "warning" : t === "medium" ? "caution" : "positive";
}

export const humanize = (s: string) => s.replace(/-/g, " ");
