import { Badge } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { SectionHeader } from "@/components/SectionHeader";
import { riskTone, type RiskLevel } from "@/components/tones";
import { capabilities } from "@/data/critical-minerals/capabilities";
import {
  stageRiskFromCapabilities,
  stagesOrdered,
} from "./helpers";

export function MineToMagnetChain() {
  return (
    <section id="chain" className="border-b border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <SectionHeader
          eyebrow="03 Mine-to-magnet chain"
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
                className="flex flex-col gap-4 border border-zinc-200 bg-white p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                    Stage {String(stage.order).padStart(2, "0")}
                  </div>
                  <Badge tone={riskTone(stageRisk as RiskLevel)} size="xs">
                    {stageRisk} risk
                  </Badge>
                </div>
                <h3 className="text-lg font-medium tracking-tight text-zinc-900">
                  {stage.name}
                </h3>
                <p className="text-sm leading-6 text-zinc-600">
                  {stage.description}
                </p>
                <div className="border-t border-zinc-100 pt-4">
                  <FieldLabel>Key output</FieldLabel>
                  <p className="mt-1.5 text-sm text-zinc-700">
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
