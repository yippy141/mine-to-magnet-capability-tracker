import { Badge } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { SectionHeader } from "@/components/SectionHeader";
import { riskTone, type RiskLevel } from "@/components/tones";
import { capabilities } from "@/data/critical-minerals/capabilities";
import {
  stageRiskFromCapabilities,
  stagesOrdered,
} from "./helpers";

const stageQuestions: Partial<Record<string, string>> = {
  "stage-mining": "Can feedstock scale without becoming the only proof point?",
  "stage-beneficiation": "Is concentrate quality stable enough for downstream conversion?",
  "stage-cracking-leaching": "Can residues, reagents, and permitting survive ramp-up?",
  "stage-separation-oxides": "Where is commercial solvent-extraction know-how visible?",
  "stage-metals-alloys": "Who can convert oxides into metals and strip-cast alloy at spec?",
  "stage-powder-production": "Is powder morphology and oxygen control proven outside China?",
  "stage-sintered-magnets": "Which lines are qualified by customers, not only opened?",
  "stage-component-integration": "Where do magnets enter motors, rotors, and precision systems?",
  "stage-recycling": "Can feedstock collection and processing move beyond pilots?",
};

export function StageHeatStrip() {
  return (
    <section id="stage-heat-strip" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <SectionHeader
          eyebrow="Stage heat strip"
          title="Where conversion risk rises across the chain."
          lede="This is a compact read of the mine-to-magnet chain. Risk is derived from the transferability of the capabilities tied to each stage, then expressed as watch questions."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-zinc-200 bg-zinc-200 lg:grid-cols-9">
          {stagesOrdered.map((stage) => {
            const risk = stageRiskFromCapabilities(stage.id);
            const linkedCapabilities = capabilities.filter((capability) =>
              capability.stageIds.includes(stage.id),
            );

            return (
              <article key={stage.id} className="flex flex-col bg-white p-4">
                <div className="flex items-start justify-between gap-2 lg:block">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    {String(stage.order).padStart(2, "0")}
                  </div>
                  <div className="mt-0 lg:mt-3">
                    <Badge tone={riskTone(risk as RiskLevel)} size="xs">
                      {risk}
                    </Badge>
                  </div>
                </div>
                <h3 className="mt-4 text-sm font-medium leading-5 tracking-tight text-zinc-900">
                  {stage.name}
                </h3>
                <p className="mt-3 text-xs leading-5 text-zinc-600">
                  {stageQuestions[stage.id]}
                </p>
                <div className="mt-auto pt-5">
                  <FieldLabel>Capabilities</FieldLabel>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    {linkedCapabilities.length}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
