import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Badge } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { humanize, riskTone } from "@/components/tones";
import { capabilities } from "@/data/critical-minerals/capabilities";
import { events } from "@/data/critical-minerals/events";
import { projects } from "@/data/critical-minerals/projects";
import { release } from "@/data/critical-minerals/release";
import { roles } from "@/data/critical-minerals/roles";
import { sources } from "@/data/critical-minerals/sources";
import { supplyChainStages } from "@/data/critical-minerals/supply-chain-stages";
import {
  workforceEvidenceGaps,
  workforceWhoLayers,
} from "@/data/critical-minerals/workforce-metrics";

export const metadata: Metadata = {
  title: "Briefing · Mine-to-Magnet Capability Tracker",
  description:
    "Print-friendly executive briefing on rare-earth mine-to-magnet capability conversion.",
};

const sourceById = (id: string) => sources.find((source) => source.id === id);
const roleById = (id: string) => roles.find((role) => role.id === id);
const stageById = (id: string) =>
  supplyChainStages.find((stage) => stage.id === id);

const currentRead = [
  "April 2025 remains the live rare-earth licensing constraint; the October 2025 broader package is tracked as suspended, not erased.",
  "The capability problem concentrates downstream of ore: separations, metals/alloys, powder, sintered magnets, commissioning, and qualification.",
  "Allied finance and diplomacy are becoming more visible than the workforce and operating-readiness systems behind them.",
  "The useful next evidence is not announcement volume. It is throughput, customer qualification, staffing, license processing, and repeatable output.",
];

const buyerQuestions = [
  "Which material, grade, and processing stage is actually exposed: oxide, metal, alloy, powder, finished magnet, or qualified component?",
  "Is the supplier evidence operating output, commissioning, construction, or announced capacity?",
  "Which China licensing event is relevant: April 2025 active controls, October 2025 suspended template, or adjacent gallium/germanium/indium/tellurium controls?",
  "Where is customer qualification visible, and where is it still inferred from facility opening or company statements?",
  "Which roles are gating the supplier path: separations engineers, metallurgists, sintering operators, QA leads, EHS/permitting, or commissioning leads?",
];

const evidenceToMonitor = [
  "License approval timing and customs implementation for April 2025 medium/heavy rare-earth controls.",
  "Routine-output evidence from separation, metal/alloy, powder, and sintered-magnet facilities.",
  "Customer qualification, sampling, and audit evidence for non-Chinese magnet suppliers.",
  "Workforce throughput: completions, placements, operator training, experienced commissioning teams, and retention.",
  "Whether suspended October 2025 controls expire, extend, narrow, or return in another form.",
];

const changedEvents = events
  .filter((event) => event.date >= "2026-01-01")
  .slice(-3);

const lowTransferCapabilities = capabilities.filter(
  (capability) => capability.transferability === "low",
);

const projectWatchlist = projects
  .filter(
    (project) =>
      project.candidateOnly ||
      ["construction", "commissioning", "announced", "mixed"].includes(
        project.operatingEvidence,
      ),
  )
  .slice(0, 8);

const sourceNoteIds = [
  "src-mofcom-china-export-2025-04",
  "src-mofcom-october-controls-suspension-2025-11",
  "src-iea-rare-earth-elements-2026",
  "src-nasem-mineral-resources-workforce",
  "src-doe-critical-materials-career-map",
];

function BriefingSection({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="break-inside-avoid border-t border-zinc-300 pt-7 print:pt-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl font-medium tracking-tight text-zinc-950 print:text-xl">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="grid gap-px overflow-hidden border border-zinc-200 bg-zinc-200 md:grid-cols-2 print:grid-cols-2">
      {items.map((item, index) => (
        <li key={item} className="bg-white p-4 print:p-3">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
            {String(index + 1).padStart(2, "0")}
          </div>
          <p className="mt-2 text-sm leading-6 text-zinc-700 print:text-[12px] print:leading-5">
            {item}
          </p>
        </li>
      ))}
    </ol>
  );
}

function MiniSourceLinks({ sourceIds }: { sourceIds: string[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
      {sourceIds.map((sourceId) => {
        const source = sourceById(sourceId);
        if (!source) return null;
        return (
          <a
            key={sourceId}
            href={source.url}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 underline decoration-zinc-300 underline-offset-4 print:no-underline"
          >
            {source.publisher}
          </a>
        );
      })}
    </div>
  );
}

export default function BriefingPage() {
  return (
    <main className="briefing-page bg-zinc-100 text-zinc-950 print:bg-white">
      <div className="mx-auto max-w-5xl px-6 py-10 lg:px-10 print:max-w-none print:px-0 print:py-0">
        <article className="border border-zinc-200 bg-white p-8 shadow-sm print:border-0 print:p-0 print:shadow-none">
          <header className="break-inside-avoid border-b border-zinc-300 pb-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                  Mine-to-Magnet Capability Tracker
                </p>
                <h1 className="mt-5 max-w-3xl text-4xl font-medium leading-[1.05] tracking-tight text-zinc-950 print:text-3xl">
                  Rare-earth capability conversion briefing
                </h1>
              </div>
              <div className="min-w-44 border border-zinc-200 p-4 text-sm print:p-3">
                <FieldLabel>Release</FieldLabel>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-700">
                  {release.label}
                </p>
                <p className="mt-1 text-xs text-zinc-500">{release.date}</p>
              </div>
            </div>
            <p className="mt-7 max-w-3xl text-base leading-7 text-zinc-700 print:text-sm print:leading-6">
              A static editorial snapshot of whether U.S. and allied rare-earth
              initiatives can convert finance, diplomacy, stockpiles, and demand
              signals into operating mine-to-magnet capacity. This briefing is
              designed for print and screenshots; it is not a live dashboard.
            </p>
          </header>

          <div className="mt-8 space-y-10 print:mt-6 print:space-y-7">
            <BriefingSection eyebrow="01 Current read" title="The short version">
              <NumberedList items={currentRead} />
            </BriefingSection>

            <BriefingSection
              eyebrow="02 What changed this quarter"
              title="Policy architecture became more visible than operating proof"
            >
              <div className="grid gap-3 md:grid-cols-3 print:grid-cols-3">
                {changedEvents.map((event) => (
                  <article
                    key={event.id}
                    className="border border-zinc-200 p-4 print:p-3"
                  >
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge
                        tone={
                          event.currentStatus === "operational"
                            ? "positive"
                            : event.currentStatus === "announced"
                              ? "caution"
                              : "neutral"
                        }
                        size="xs"
                      >
                        {humanize(event.currentStatus)}
                      </Badge>
                    </div>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                      {event.date}
                    </p>
                    <h3 className="mt-2 text-sm font-medium leading-5 text-zinc-950">
                      {event.title}
                    </h3>
                    <p className="mt-3 text-xs leading-5 text-zinc-600">
                      {event.watchPoint}
                    </p>
                  </article>
                ))}
              </div>
            </BriefingSection>

            <BriefingSection
              eyebrow="03 Capability risk"
              title="Risk concentrates where transferability is low"
            >
              <div className="grid gap-3 md:grid-cols-2 print:grid-cols-2">
                {lowTransferCapabilities.map((capability) => (
                  <article
                    key={capability.id}
                    className="break-inside-avoid border border-zinc-200 p-4 print:p-3"
                  >
                    <div className="flex flex-wrap gap-1.5">
                      <Badge tone="critical" size="xs">
                        Low transferability
                      </Badge>
                      {capability.stageIds.slice(0, 2).map((stageId) => {
                        const stage = stageById(stageId);
                        return stage ? (
                          <Badge key={stageId} tone="neutral" size="xs">
                            {stage.name}
                          </Badge>
                        ) : null;
                      })}
                    </div>
                    <h3 className="mt-3 text-sm font-medium leading-5 text-zinc-950">
                      {capability.name}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-zinc-600">
                      {capability.failureMode}
                    </p>
                  </article>
                ))}
              </div>
            </BriefingSection>

            <BriefingSection
              eyebrow="04 Project watchlist"
              title="Announcements and openings still need operating evidence"
            >
              <div className="overflow-hidden border border-zinc-200">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-zinc-50">
                    <tr className="border-b border-zinc-200">
                      <th className="px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                        Project
                      </th>
                      <th className="px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                        Evidence
                      </th>
                      <th className="px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                        Watch point
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {projectWatchlist.map((project) => (
                      <tr key={project.id} className="border-b border-zinc-100">
                        <td className="px-3 py-3 align-top">
                          <div className="font-medium text-zinc-950">
                            {project.name}
                          </div>
                          <div className="mt-1 text-xs text-zinc-500">
                            {project.company} · {project.geography}
                          </div>
                        </td>
                        <td className="px-3 py-3 align-top">
                          <Badge
                            tone={
                              project.candidateOnly
                                ? "subtle"
                                : riskTone(
                                    project.operatingEvidence === "operating" ||
                                      project.operatingEvidence ===
                                        "commercial-production"
                                      ? "low"
                                      : project.operatingEvidence ===
                                          "announced"
                                        ? "medium"
                                        : "high",
                                  )
                            }
                            size="xs"
                          >
                            {project.candidateOnly
                              ? "Candidate"
                              : humanize(project.operatingEvidence)}
                          </Badge>
                        </td>
                        <td className="px-3 py-3 align-top text-xs leading-5 text-zinc-600">
                          {project.nextMilestone ?? project.caveat}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </BriefingSection>

            <BriefingSection
              eyebrow="05 The who layer"
              title="The workforce constraint is not a single labor shortage"
            >
              <div className="grid gap-3 md:grid-cols-2 print:grid-cols-2">
                {workforceWhoLayers.map((layer) => (
                  <article
                    key={layer.id}
                    className="break-inside-avoid border border-zinc-200 p-4 print:p-3"
                  >
                    <h3 className="text-sm font-medium leading-5 text-zinc-950">
                      {layer.layer}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-zinc-600">
                      {layer.watchConstraint}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {layer.roleIds.map((roleId) => {
                        const role = roleById(roleId);
                        if (!role) return null;
                        return (
                          <Badge
                            key={roleId}
                            tone={riskTone(role.severity)}
                            size="xs"
                          >
                            {role.title}
                          </Badge>
                        );
                      })}
                    </div>
                  </article>
                ))}
              </div>
            </BriefingSection>

            <BriefingSection
              eyebrow="06 Questions for buyers"
              title="Questions that separate supply exposure from headline comfort"
            >
              <NumberedList items={buyerQuestions} />
            </BriefingSection>

            <BriefingSection
              eyebrow="07 Evidence to monitor"
              title="The next evidence is operational, not rhetorical"
            >
              <div className="grid gap-4 md:grid-cols-[1fr_0.9fr] print:grid-cols-2">
                <NumberedList items={evidenceToMonitor} />
                <div className="border border-zinc-200 p-4 print:p-3">
                  <FieldLabel>Known evidence gaps</FieldLabel>
                  <ul className="mt-3 space-y-3">
                    {workforceEvidenceGaps.slice(0, 3).map((gap) => (
                      <li key={gap.id} className="text-xs leading-5 text-zinc-600">
                        <span className="font-medium text-zinc-900">
                          {gap.gap}
                        </span>{" "}
                        {gap.watchQuestion}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </BriefingSection>

            <BriefingSection eyebrow="08 Source note" title="How to read this page">
              <div className="grid gap-5 md:grid-cols-[1fr_0.85fr] print:grid-cols-2">
                <div className="text-sm leading-6 text-zinc-700 print:text-xs print:leading-5">
                  <p>
                    {release.note} Deep-research packs are treated as
                    source-candidate guidance only. Public-facing assertions are
                    tied back to records in the static data files with source,
                    confidence, and evidence-status fields.
                  </p>
                  <p className="mt-3">
                    Announced capacity is not treated as operating output.
                    Company claims are useful evidence of company position, but
                    not independent confirmation of sustained production.
                  </p>
                </div>
                <div className="border border-zinc-200 p-4 print:p-3">
                  <FieldLabel>Selected source anchors</FieldLabel>
                  <MiniSourceLinks sourceIds={sourceNoteIds} />
                </div>
              </div>
            </BriefingSection>
          </div>
        </article>
      </div>
    </main>
  );
}
