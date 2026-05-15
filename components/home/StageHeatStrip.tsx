import { Badge } from "@/components/Badge";
import { riskTone, type RiskLevel } from "@/components/tones";
import { stageRiskFromCapabilities, stagesOrdered } from "./helpers";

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

const riskAccent: Record<"low" | "medium" | "high", string> = {
  low: "bg-ok",
  medium: "bg-signal",
  high: "bg-risk",
};

export function StageHeatStrip() {
  return (
    <section id="stage-heat-strip" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 text-[12px] font-medium tracking-[0.04em] text-muted">
            <span aria-hidden="true" className="h-px w-6 bg-oxide" />
            Stage heat strip
          </p>
          <h2 className="mt-5 text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Where the chain is under pressure.
          </h2>
          <p className="mt-5 text-base leading-7 text-ink/75 sm:text-lg">
            A compact read of the mine-to-magnet chain. Risk follows the
            transferability of each stage&rsquo;s capabilities, expressed as the
            question to watch.
          </p>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden border border-line bg-line lg:grid-cols-9">
          {stagesOrdered.map((stage) => {
            const risk = stageRiskFromCapabilities(stage.id);
            return (
              <article
                key={stage.id}
                className="relative flex flex-col bg-paper-soft p-4 pt-5"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 h-0.5 w-full ${riskAccent[risk]}`}
                />
                <div className="flex items-start justify-between gap-2 lg:flex-col lg:items-start lg:gap-3">
                  <span className="font-mono text-[20px] font-light leading-none text-ink/40">
                    {String(stage.order).padStart(2, "0")}
                  </span>
                  <Badge tone={riskTone(risk as RiskLevel)} size="xs">
                    {risk} risk
                  </Badge>
                </div>
                <h3 className="mt-4 text-sm font-medium leading-5 tracking-tight text-ink">
                  {stage.name}
                </h3>
                <p className="mt-3 text-[12.5px] leading-[1.5] text-ink/70">
                  {stageQuestions[stage.id]}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
