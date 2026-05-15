import type { Metadata } from "next";
import { Badge, type BadgeTone } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { SectionHeader } from "@/components/SectionHeader";
import { confidenceTone, evidenceTone, humanize } from "@/components/tones";
import {
  applicationDomains,
  applicationExposureCaveat,
  applications,
  type ApplicationExposure,
  type DomainRelevance,
} from "@/data/critical-minerals/applications";
import { claims } from "@/data/critical-minerals/claims";
import { sources } from "@/data/critical-minerals/sources";

export const metadata: Metadata = {
  title: "Applications · Mine-to-Magnet Capability Tracker",
  description:
    "Photonics and AI hardware exposure screen for rare-earth and adjacent critical-material input families.",
};

const claimById = (id: string) => claims.find((claim) => claim.id === id);
const sourceById = (id: string) =>
  sources.find((source) => source.id === id);

const relevanceOrder: DomainRelevance[] = [
  "core",
  "significant",
  "selective",
  "indirect",
  "minimal",
];

const relevanceLabels: Record<DomainRelevance, string> = {
  core: "Core",
  significant: "Significant",
  selective: "Selective",
  indirect: "Indirect",
  minimal: "Minimal",
};

function relevanceTone(relevance: DomainRelevance): BadgeTone {
  switch (relevance) {
    case "core":
      return "critical";
    case "significant":
      return "warning";
    case "selective":
      return "caution";
    case "indirect":
      return "info";
    case "minimal":
      return "subtle";
  }
}

function relevanceCellClasses(relevance: DomainRelevance) {
  switch (relevance) {
    case "core":
      return "bg-red-50 text-red-800 ring-red-100";
    case "significant":
      return "bg-orange-50 text-orange-900 ring-orange-100";
    case "selective":
      return "bg-amber-50 text-amber-900 ring-amber-100";
    case "indirect":
      return "bg-sky-50 text-sky-800 ring-sky-100";
    case "minimal":
      return "bg-white text-zinc-500 ring-zinc-200";
  }
}

function relevanceGroupClasses(relevance: DomainRelevance) {
  switch (relevance) {
    case "core":
      return "border-red-200 bg-red-50/60";
    case "significant":
      return "border-orange-200 bg-orange-50/60";
    case "selective":
      return "border-amber-200 bg-amber-50/60";
    case "indirect":
      return "border-sky-200 bg-sky-50/60";
    case "minimal":
      return "border-zinc-200 bg-white";
  }
}

function Caret() {
  return (
    <svg
      className="h-4 w-4 flex-none text-zinc-400 transition-transform group-open:rotate-90"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M7 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DomainIntensityTable() {
  return (
    <div className="hidden overflow-x-auto border border-zinc-200 min-[1100px]:block">
      <table className="min-w-[980px] w-full border-collapse bg-white text-left">
        <caption className="sr-only">
          Domain-intensity matrix for application exposure families
        </caption>
        <thead>
          <tr className="border-b border-zinc-200 bg-zinc-50">
            <th
              scope="col"
              className="sticky left-0 z-10 w-64 bg-zinc-50 px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] text-zinc-500"
            >
              Input family
            </th>
            {applicationDomains.map((domain) => (
              <th
                key={domain.id}
                scope="col"
                className="min-w-28 px-3 py-3 text-xs font-medium uppercase tracking-[0.14em] text-zinc-500"
              >
                {domain.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {applications.map((application) => (
            <tr key={application.id} className="border-b border-zinc-100">
              <th
                scope="row"
                className="sticky left-0 z-10 max-w-64 bg-white px-4 py-4 text-sm font-medium leading-5 text-zinc-900"
              >
                {application.inputFamily}
              </th>
              {applicationDomains.map((domain) => {
                const relevance = application.domainRelevance[domain.id];
                return (
                  <td key={domain.id} className="px-3 py-4 align-top">
                    <span
                      className={
                        "inline-flex rounded-sm px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ring-1 ring-inset " +
                        relevanceCellClasses(relevance)
                      }
                    >
                      {relevanceLabels[relevance]}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DomainCardGroup({
  application,
}: {
  application: ApplicationExposure;
}) {
  const byRelevance = relevanceOrder.map((level) => {
    const domains = applicationDomains.filter(
      (d) => application.domainRelevance[d.id] === level,
    );
    return { level, domains };
  });

  return (
    <article className="border border-zinc-200 bg-white p-5">
      <h3 className="text-base font-medium tracking-tight text-zinc-900">
        {application.inputFamily}
      </h3>
      <p className="mt-2 text-sm leading-6 text-zinc-700">
        {application.exposureMechanism}
      </p>
      <div className="mt-5 space-y-2.5">
        {byRelevance.map(({ level, domains }) => {
          if (domains.length === 0) return null;
          return (
            <div
              key={level}
              className={
                "flex flex-col gap-2 border px-3 py-2.5 sm:flex-row sm:items-baseline sm:gap-3 " +
                relevanceGroupClasses(level)
              }
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600 sm:w-24 sm:flex-none">
                {relevanceLabels[level]}
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm leading-6 text-zinc-800">
                {domains.map((d, i) => (
                  <span key={d.id}>
                    {d.label}
                    {i < domains.length - 1 && (
                      <span aria-hidden="true" className="text-zinc-400">
                        {" "}
                        &middot;
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}

function DomainIntensityCards() {
  return (
    <div className="grid gap-4 min-[1100px]:hidden">
      {applications.map((application) => (
        <DomainCardGroup key={application.id} application={application} />
      ))}
    </div>
  );
}

function TextList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-700">
      {items.map((item) => (
        <li key={item} className="border-l-2 border-zinc-200 pl-3">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ApplicationsPage() {
  return (
    <main className="text-zinc-900">
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            Applications exposure screen
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight text-zinc-900 sm:text-5xl">
            Where rare-earth and adjacent critical-material inputs create downstream exposure.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600">
            Rare earths and NdFeB magnets do not sit alone. They share supply
            concentration and qualification dynamics with adjacent
            critical-material families &mdash; gallium, germanium, indium,
            tellurium, specialty oxides, and electro-optic crystals &mdash; that
            move through the same export-control regimes and the same long
            customer-qualification cycles.
          </p>
          <div className="mt-10 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            <span>{applications.length} input families</span>
            <span aria-hidden="true">&middot;</span>
            <span>Exposure screen across input families</span>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
          <p className="max-w-3xl text-sm leading-6 text-zinc-700">
            <span className="font-medium text-zinc-900">Caveat:</span>{" "}
            {applicationExposureCaveat}
          </p>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="Initial module"
            title="Rare-earth and adjacent input families"
            lede="Rows flag rare-earth inputs and adjacent critical-material families where supply concentration, export-control signaling, specialty processing, or qualification depth could matter. Relevance varies by device class."
          />

          <div className="mt-12">
            <DomainIntensityTable />
            <DomainIntensityCards />
          </div>
          <div className="mt-5 hidden flex-wrap gap-1.5 min-[1100px]:flex">
            {relevanceOrder.map((level) => (
              <Badge key={level} tone={relevanceTone(level)} size="xs">
                {relevanceLabels[level]}
              </Badge>
            ))}
          </div>

          <div className="mt-12 border-t border-zinc-200">
            {applications.map((application) => (
              <details
                key={application.id}
                className="group border-b border-zinc-200"
              >
                <summary className="cursor-pointer px-1 py-7 hover:bg-zinc-50/70">
                  <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(420px,1fr)] lg:items-start">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 max-w-2xl">
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                          Input family
                        </div>
                        <h2 className="mt-1.5 text-lg font-medium tracking-tight text-zinc-900">
                          {application.inputFamily}
                        </h2>
                        <p className="mt-3 text-sm leading-6 text-zinc-700">
                          {application.exposureMechanism}
                        </p>
                      </div>
                      <Caret />
                    </div>
                    <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 lg:pr-8">
                      <div>
                        <FieldLabel>Evidence</FieldLabel>
                        <div className="mt-1.5">
                          <Badge
                            tone={evidenceTone(application.evidenceStatus)}
                          >
                            {humanize(application.evidenceStatus)}
                          </Badge>
                        </div>
                      </div>
                      <div>
                        <FieldLabel>Confidence</FieldLabel>
                        <div className="mt-1.5">
                          <Badge tone={confidenceTone(application.confidence)}>
                            {application.confidence}
                          </Badge>
                        </div>
                      </div>
                      <div>
                        <FieldLabel>Sources</FieldLabel>
                        <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                          {application.sourceIds.length}
                        </p>
                      </div>
                    </div>
                  </div>
                </summary>

                <div className="grid gap-10 px-1 pb-10 pt-2 lg:grid-cols-2 lg:gap-12">
                  <div className="space-y-6">
                    <div>
                      <FieldLabel>Example materials</FieldLabel>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {application.exampleMaterials.map((material) => (
                          <Badge key={material} tone="neutral" size="xs">
                            {material}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <FieldLabel>End uses</FieldLabel>
                      <TextList items={application.endUses} />
                    </div>
                    {application.companyExamples &&
                      application.companyExamples.length > 0 && (
                        <div>
                          <FieldLabel>Company examples</FieldLabel>
                          <ul className="mt-3 space-y-4">
                            {application.companyExamples.map((example) => (
                              <li
                                key={example.company}
                                className="border-l-2 border-zinc-200 pl-3"
                              >
                                <div className="text-sm font-medium text-zinc-900">
                                  {example.company}
                                </div>
                                <p className="mt-1 text-sm leading-6 text-zinc-700">
                                  {example.role}
                                </p>
                                <p className="mt-1 text-xs leading-5 text-zinc-500">
                                  {example.evidenceNote}
                                </p>
                                <div className="mt-2 flex flex-wrap gap-2">
                                  {example.sourceIds.map((sourceId) => {
                                    const source = sourceById(sourceId);
                                    if (!source) return null;
                                    return (
                                      <a
                                        key={sourceId}
                                        href={source.url}
                                        className="text-xs text-zinc-700 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-700"
                                        target="_blank"
                                        rel="noreferrer"
                                      >
                                        {source.publisher}
                                      </a>
                                    );
                                  })}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    <div>
                      <FieldLabel>China / export-control relevance</FieldLabel>
                      <p className="mt-2 text-sm leading-6 text-zinc-700">
                        {application.chinaExportControlRelevance}
                      </p>
                    </div>
                    <div>
                      <FieldLabel>Row note</FieldLabel>
                      <p className="mt-2 text-sm leading-6 text-zinc-700">
                        {application.caveat}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <FieldLabel>Claims</FieldLabel>
                      <ul className="mt-3 space-y-3">
                        {application.claimIds.map((claimId) => {
                          const claim = claimById(claimId);
                          if (!claim) return null;
                          return (
                            <li
                              key={claimId}
                              className="border-l-2 border-zinc-200 pl-3"
                            >
                              <div className="flex flex-wrap items-center gap-1.5">
                                <Badge
                                  tone={evidenceTone(claim.evidenceStatus)}
                                  size="xs"
                                >
                                  {humanize(claim.evidenceStatus)}
                                </Badge>
                                <Badge
                                  tone={confidenceTone(claim.confidence)}
                                  size="xs"
                                >
                                  {claim.confidence}
                                </Badge>
                                <Badge tone="subtle" size="xs">
                                  {claim.claimType}
                                </Badge>
                              </div>
                              <p className="mt-2 text-sm leading-6 text-zinc-700">
                                {claim.text}
                              </p>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div>
                      <FieldLabel>Sources</FieldLabel>
                      <ul className="mt-3 space-y-3">
                        {application.sourceIds.map((sourceId) => {
                          const source = sourceById(sourceId);
                          if (!source) return null;
                          return (
                            <li key={sourceId} className="text-sm leading-5">
                              <a
                                href={source.url}
                                className="text-zinc-800 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-700"
                                target="_blank"
                                rel="noreferrer"
                              >
                                {source.title}
                              </a>
                              <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-500">
                                <span>{source.publisher}</span>
                                <Badge tone="subtle" size="xs">
                                  {humanize(source.sourceType)}
                                </Badge>
                                <Badge
                                  tone={confidenceTone(source.confidence)}
                                  size="xs"
                                >
                                  {source.confidence}
                                </Badge>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-[200px_1fr] lg:items-start">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
              Methodology note
            </p>
            <div className="max-w-3xl space-y-3 text-sm leading-6 text-zinc-700">
              <p>
                Relevance is read on a five-step scale &mdash; Core, Significant,
                Selective, Indirect, Minimal &mdash; reflecting how often an
                input family shows up in a domain&rsquo;s working systems, not
                the share of any single device&rsquo;s bill of materials.
              </p>
              <p>
                Editorial scope for this release is rare earths and NdFeB
                permanent magnets. Adjacent critical-material families are
                included here because their supply-concentration patterns inform
                rare-earth and magnet exposure, not because the tracker has
                widened to all critical minerals.
              </p>
              <p className="text-zinc-600">{applicationExposureCaveat}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
