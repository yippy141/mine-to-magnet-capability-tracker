import type { Metadata } from "next";
import { ExposureMatrix } from "@/components/applications/ExposureMatrix";
import { Badge } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { SectionHeader } from "@/components/SectionHeader";
import { confidenceTone, evidenceTone, humanize } from "@/components/tones";
import {
  applicationExposureCaveat,
  applications,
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

function Caret() {
  return (
    <svg
      className="h-4 w-4 flex-none text-muted-foreground transition-transform group-open:rotate-90"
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

function TextList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-soft">
      {items.map((item) => (
        <li key={item} className="border-l-2 border-hairline pl-3">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ApplicationsPage() {
  return (
    <main className="text-foreground">
      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            Applications exposure screen
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            Photonics and AI hardware exposure is broader than chips.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-ink-soft">
            This first module screens material families that can matter around
            optical links, sensing, motion control, thermal systems, RF
            electronics, and specialized photonic devices. It is intentionally
            not a device-level bill-of-materials audit.
          </p>
          <div className="mt-10 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            <span>{applications.length} input families</span>
            <span aria-hidden="true">&middot;</span>
            <span>Exposure screen, not BOM audit</span>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-paper-deep">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
          <p className="max-w-3xl text-sm leading-6 text-ink-soft">
            <span className="font-medium text-foreground">Caveat:</span>{" "}
            {applicationExposureCaveat}
          </p>
        </div>
      </section>

      <section className="border-b border-hairline bg-paper-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="01 Exposure matrix"
            title="Where each input family matters across photonics and AI hardware."
            lede="Each cell is a qualitative judgment of how central the material family is to that domain, derived from the per-row exposure mechanism and end-use text. Empty dashes mean the cell has not been assessed in this first cut."
          />
          <div className="mt-12">
            <ExposureMatrix applications={applications} />
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="02 Input families"
            title="Expanded notes on each material family."
            lede="Rows flag material families where supply concentration, export-control signaling, specialty processing, or qualification depth could matter. They do not assert universal use across all AI hardware."
          />

          <div className="mt-12 border-t border-hairline">
            {applications.map((application) => (
              <details
                key={application.id}
                className="group border-b border-hairline"
              >
                <summary className="cursor-pointer px-1 py-7 hover:bg-paper-deep/70">
                  <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(420px,1fr)] lg:items-start">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 max-w-2xl">
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                          Input family
                        </div>
                        <h2 className="mt-1.5 text-lg font-medium tracking-tight text-foreground">
                          {application.inputFamily}
                        </h2>
                        <p className="mt-3 text-sm leading-6 text-ink-soft">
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
                        <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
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
                    <div>
                      <FieldLabel>China / export-control relevance</FieldLabel>
                      <p className="mt-2 text-sm leading-6 text-ink-soft">
                        {application.chinaExportControlRelevance}
                      </p>
                    </div>
                    <div>
                      <FieldLabel>Caveat</FieldLabel>
                      <p className="mt-2 text-sm leading-6 text-ink-soft">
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
                              className="border-l-2 border-hairline pl-3"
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
                              <p className="mt-2 text-sm leading-6 text-ink-soft">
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
                                className="text-foreground underline decoration-hairline-strong underline-offset-2 hover:decoration-foreground"
                                target="_blank"
                                rel="noreferrer"
                              >
                                {source.title}
                              </a>
                              <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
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
    </main>
  );
}
