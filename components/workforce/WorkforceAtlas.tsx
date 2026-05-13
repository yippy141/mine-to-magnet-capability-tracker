import { Badge, type BadgeTone } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { SectionHeader } from "@/components/SectionHeader";
import {
  confidenceTone,
  humanize,
  operatingEvidenceTone,
  riskTone,
} from "@/components/tones";
import { roles } from "@/data/critical-minerals/roles";
import { sources } from "@/data/critical-minerals/sources";
import { supplyChainStages } from "@/data/critical-minerals/supply-chain-stages";
import {
  adjacentIndustryTransfers,
  internationalWorkforceEvidence,
  roleTrainingLadder,
  workforceEvidenceGaps,
  workforceMetrics,
  workforceWhoLayers,
  type WorkforceEvidenceStrength,
} from "@/data/critical-minerals/workforce-metrics";

const roleById = (id: string) => roles.find((role) => role.id === id);
const sourceById = (id: string) => sources.find((source) => source.id === id);
const stageById = (id: string) =>
  supplyChainStages.find((stage) => stage.id === id);

function evidenceTone(evidence: WorkforceEvidenceStrength): BadgeTone {
  switch (evidence) {
    case "direct":
      return "positive";
    case "programmatic":
      return "info";
    case "proxy":
      return "caution";
    case "gap":
      return "neutral";
  }
}

function transferTone(strength: "high" | "medium" | "low"): BadgeTone {
  return strength === "high"
    ? "positive"
    : strength === "medium"
      ? "caution"
      : "neutral";
}

function SourceLinks({ sourceIds }: { sourceIds: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
      {sourceIds.map((sourceId) => {
        const source = sourceById(sourceId);
        if (!source) return null;
        return (
          <a
            key={sourceId}
            href={source.url}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 underline decoration-zinc-300 underline-offset-4 hover:text-zinc-900 hover:decoration-zinc-700"
          >
            {source.publisher}
          </a>
        );
      })}
    </div>
  );
}

function RoleBadges({ roleIds }: { roleIds: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {roleIds.map((roleId) => {
        const role = roleById(roleId);
        if (!role) return null;
        return (
          <Badge key={roleId} tone={riskTone(role.severity)} size="xs">
            {role.title}
          </Badge>
        );
      })}
    </div>
  );
}

function StageBadges({ stageIds }: { stageIds: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {stageIds.map((stageId) => {
        const stage = stageById(stageId);
        if (!stage) return null;
        return (
          <Badge key={stageId} tone="neutral" size="xs">
            {stage.name}
          </Badge>
        );
      })}
    </div>
  );
}

export function WorkforceAtlas() {
  return (
    <>
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="01 The who layer"
            title="The constraint is layered, not generic headcount."
            lede="The tracker separates the education pipeline, process operators, commissioning know-how, and qualification/EHS layer because each fails in a different way."
          />
          <div className="mt-12 grid gap-px overflow-hidden border border-zinc-200 bg-zinc-200 md:grid-cols-2">
            {workforceWhoLayers.map((layer) => (
              <article key={layer.id} className="bg-white p-6">
                <h2 className="text-lg font-medium tracking-tight text-zinc-900">
                  {layer.layer}
                </h2>
                <p className="mt-3 text-sm leading-6 text-zinc-700">
                  {layer.description}
                </p>
                <div className="mt-5">
                  <FieldLabel>Watch constraint</FieldLabel>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {layer.watchConstraint}
                  </p>
                </div>
                <div className="mt-5">
                  <RoleBadges roleIds={layer.roleIds} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="02 U.S. pipeline indicators"
            title="The public U.S. signal is strongest upstream."
            lede="The cleanest public metrics quantify mining-engineering pipeline pressure and broad critical-materials workforce instruments. They do not yet quantify rare-earth plant staffing throughput."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {workforceMetrics.map((metric) => (
              <article
                key={metric.id}
                className="border border-zinc-200 bg-white p-6"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge tone={evidenceTone(metric.evidenceStrength)} size="xs">
                    {humanize(metric.evidenceStrength)}
                  </Badge>
                  <Badge tone={confidenceTone(metric.confidence)} size="xs">
                    {metric.confidence}
                  </Badge>
                </div>
                <h2 className="mt-4 text-base font-medium tracking-tight text-zinc-900">
                  {metric.metric}
                </h2>
                <p className="mt-2 text-2xl font-medium tracking-tight text-zinc-900">
                  {metric.value}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  {metric.period}
                </p>
                <p className="mt-5 text-sm leading-6 text-zinc-700">
                  {metric.interpretation}
                </p>
                <p className="mt-3 text-xs leading-5 text-zinc-500">
                  {metric.caveat}
                </p>
                <SourceLinks sourceIds={metric.sourceIds} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="03 International evidence map"
            title="Country coverage is asymmetric."
            lede="Some countries publish labor-market indicators; others expose training standards, academies, or broad skilled-worker proxies. The distinction matters."
          />
          <div className="mt-12 grid gap-px overflow-hidden border border-zinc-200 bg-zinc-200 lg:grid-cols-3">
            {internationalWorkforceEvidence.map((item) => (
              <article key={item.id} className="bg-white p-6">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge tone={evidenceTone(item.evidenceType)} size="xs">
                    {humanize(item.evidenceType)}
                  </Badge>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    {item.geography}
                  </span>
                </div>
                <h2 className="mt-4 text-base font-medium tracking-tight text-zinc-900">
                  {item.headline}
                </h2>
                <p className="mt-3 text-sm leading-6 text-zinc-700">
                  {item.signal}
                </p>
                <div className="mt-5">
                  <FieldLabel>Watch constraint</FieldLabel>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {item.watchConstraint}
                  </p>
                </div>
                <p className="mt-4 text-xs leading-5 text-zinc-500">
                  {item.caveat}
                </p>
                <SourceLinks sourceIds={item.sourceIds} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="04 Role-to-training ladder"
            title="Watch where role visibility becomes operating skill."
            lede="The ladder tracks whether the public architecture moves from awareness to practical process training, commissioning judgment, and customer qualification."
          />
          <div className="mt-12 border-l border-zinc-300">
            {roleTrainingLadder.map((step, index) => (
              <article
                key={step.id}
                className="relative border-b border-zinc-200 bg-white py-7 pl-8 pr-6"
              >
                <span className="absolute -left-2 top-8 h-4 w-4 rounded-full border border-zinc-400 bg-zinc-50" />
                <div className="flex flex-wrap items-center gap-3">
                  <Badge tone="subtle" size="xs">
                    Step {index + 1}
                  </Badge>
                  <h2 className="text-base font-medium tracking-tight text-zinc-900">
                    {step.step}
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-700">
                  {step.trainingMode}
                </p>
                <div className="mt-5">
                  <RoleBadges roleIds={step.roleIds} />
                </div>
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <div>
                    <FieldLabel>Watch constraint</FieldLabel>
                    <p className="mt-2 text-sm leading-6 text-zinc-600">
                      {step.watchConstraint}
                    </p>
                  </div>
                  <div>
                    <FieldLabel>Evidence note</FieldLabel>
                    <p className="mt-2 text-sm leading-6 text-zinc-600">
                      {step.evidenceNote}
                    </p>
                  </div>
                </div>
                <SourceLinks sourceIds={step.sourceIds} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="05 Adjacent-industry transfer map"
            title="Transferability is real, but not automatic."
            lede="Adjacent industries can supply useful skills. The watch point is where generic engineering or manufacturing experience must be converted into rare-earth-specific process judgment."
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {adjacentIndustryTransfers.map((transfer) => (
              <article
                key={transfer.id}
                className="border border-zinc-200 bg-white p-6"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge
                    tone={transferTone(transfer.transferableStrength)}
                    size="xs"
                  >
                    {transfer.transferableStrength} transfer
                  </Badge>
                </div>
                <h2 className="mt-4 text-base font-medium tracking-tight text-zinc-900">
                  {transfer.fromIndustry}
                </h2>
                <div className="mt-5">
                  <FieldLabel>Transferable base</FieldLabel>
                  <p className="mt-2 text-sm leading-6 text-zinc-700">
                    {transfer.transferableBase}
                  </p>
                </div>
                <div className="mt-5">
                  <FieldLabel>Conversion constraint</FieldLabel>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {transfer.conversionConstraint}
                  </p>
                </div>
                <div className="mt-5 space-y-3">
                  <RoleBadges roleIds={transfer.targetRoles} />
                  <StageBadges stageIds={transfer.stageIds} />
                </div>
                <SourceLinks sourceIds={transfer.sourceIds} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="06 Evidence gaps"
            title="The missing data are part of the diagnosis."
            lede="The tracker does not force false precision where public sources only provide proxies, program descriptions, or broad occupational categories."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {workforceEvidenceGaps.map((gap) => (
              <article
                key={gap.id}
                className="border border-zinc-200 bg-white p-6"
              >
                <Badge tone={operatingEvidenceTone("none")} size="xs">
                  Evidence gap
                </Badge>
                <h2 className="mt-4 text-base font-medium tracking-tight text-zinc-900">
                  {gap.gap}
                </h2>
                <div className="mt-5">
                  <FieldLabel>Why it matters</FieldLabel>
                  <p className="mt-2 text-sm leading-6 text-zinc-700">
                    {gap.whyItMatters}
                  </p>
                </div>
                <div className="mt-5">
                  <FieldLabel>Watch question</FieldLabel>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {gap.watchQuestion}
                  </p>
                </div>
                <SourceLinks sourceIds={gap.sourceIds} />
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
