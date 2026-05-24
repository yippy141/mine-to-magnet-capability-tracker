import { Badge } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { SectionHeader } from "@/components/SectionHeader";
import {
  confidenceTone,
  riskTone,
  transferabilityTone,
  type RiskLevel,
} from "@/components/tones";
import { capabilities } from "@/data/critical-minerals/capabilities";
import { supplyChainStages } from "@/data/critical-minerals/supply-chain-stages";

const stageById = (id: string) => supplyChainStages.find((s) => s.id === id);
const stagesOrdered = [...supplyChainStages].sort((a, b) => a.order - b.order);

function stageRiskFromCapabilities(stageId: string): "low" | "medium" | "high" {
  const linked = capabilities.filter((c) => c.stageIds.includes(stageId));
  if (linked.length === 0) return "low";
  if (linked.some((c) => c.transferability === "low")) return "high";
  if (linked.every((c) => c.transferability === "high")) return "low";
  return "medium";
}

export function MineToMagnetChain({
  sectionNumber = "03",
}: {
  sectionNumber?: string;
}) {
  return (
    <section id="chain" className="border-b border-hairline bg-paper-deep">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <SectionHeader
          eyebrow={`${sectionNumber} Mine-to-magnet chain`}
          title="The nine stages between ore and a finished magnet."
          lede="Risk badges are derived from the transferability of the capabilities each stage depends on. Low-transferability capabilities raise stage risk because they are hard to reconstruct outside the plants that already run them."
        />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stagesOrdered.map((stage) => {
            const stageRisk = stageRiskFromCapabilities(stage.id);
            const linkedCaps = capabilities
              .filter((c) => c.stageIds.includes(stage.id))
              .slice(0, 2);
            return (
              <li
                key={stage.id}
                className="flex flex-col gap-4 border border-hairline bg-surface p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                    Stage {String(stage.order).padStart(2, "0")}
                  </div>
                  <Badge tone={riskTone(stageRisk as RiskLevel)} size="xs">
                    {stageRisk} risk
                  </Badge>
                </div>
                <h3 className="text-lg font-medium tracking-tight text-foreground">
                  {stage.name}
                </h3>
                <p className="text-sm leading-6 text-ink-soft">
                  {stage.description}
                </p>
                <div className="border-t border-hairline pt-4">
                  <FieldLabel>Key output</FieldLabel>
                  <p className="mt-1.5 text-sm text-ink-soft">
                    {stage.keyOutputs[0]}
                  </p>
                </div>
                {linkedCaps.length > 0 && (
                  <div>
                    <FieldLabel>Capabilities</FieldLabel>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {linkedCaps.map((c) => (
                        <Badge key={c.id} tone="subtle" size="xs">
                          {c.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function CapabilityGrid({
  sectionNumber = "04",
}: {
  sectionNumber?: string;
}) {
  return (
    <section id="capabilities" className="border-b border-hairline bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <SectionHeader
          eyebrow={`${sectionNumber} Capabilities`}
          title="Critical capabilities in the mine-to-magnet chain."
          lede="Each capability has a transferability rating. Low transferability means the capability is concentrated in a small number of plants and people and is hard to reconstruct elsewhere on short timeframes."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <article
              key={c.id}
              className="flex flex-col gap-4 border border-hairline bg-surface p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-medium tracking-tight text-foreground">
                  {c.name}
                </h3>
                <Badge tone={transferabilityTone(c.transferability)} size="xs">
                  {c.transferability} transfer
                </Badge>
              </div>
              <div>
                <FieldLabel>Why it matters</FieldLabel>
                <p className="mt-1.5 text-sm leading-6 text-ink-soft">
                  {c.whyItMatters}
                </p>
              </div>
              <div>
                <FieldLabel>Failure mode</FieldLabel>
                <p className="mt-1.5 text-sm leading-6 text-ink-soft">
                  {c.failureMode}
                </p>
              </div>
              <div className="mt-auto border-t border-hairline pt-4">
                <FieldLabel>Stages</FieldLabel>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {c.stageIds.map((sid) => {
                    const s = stageById(sid);
                    return s ? (
                      <Badge key={sid} tone="neutral" size="xs">
                        {s.name}
                      </Badge>
                    ) : null;
                  })}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <Badge tone={confidenceTone(c.confidence)} size="xs">
                    {c.confidence} confidence
                  </Badge>
                  <span className="text-[11px] text-muted-foreground">
                    {c.requiredRoleIds.length} role
                    {c.requiredRoleIds.length === 1 ? "" : "s"}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
