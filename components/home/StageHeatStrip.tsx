import { Badge } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { SectionHeader } from "@/components/SectionHeader";
import {
  confidenceTone,
  transferabilityTone,
} from "@/components/tones";
import { capabilities } from "@/data/critical-minerals/capabilities";
import { stageById } from "./helpers";

export function StageHeatStrip() {
  return (
    <section id="capabilities" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <SectionHeader
          eyebrow="04 Capabilities"
          title="What converts policy into product."
          lede="Each capability has a transferability rating. Low transferability means the capability is concentrated in a small number of plants and people and is hard to reconstruct elsewhere on short timeframes."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <article
              key={c.id}
              className="flex flex-col gap-4 border border-zinc-200 bg-white p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-medium tracking-tight text-zinc-900">
                  {c.name}
                </h3>
                <Badge tone={transferabilityTone(c.transferability)} size="xs">
                  {c.transferability} transfer
                </Badge>
              </div>
              <div>
                <FieldLabel>Why it matters</FieldLabel>
                <p className="mt-1.5 text-sm leading-6 text-zinc-700">
                  {c.whyItMatters}
                </p>
              </div>
              <div>
                <FieldLabel>Failure mode</FieldLabel>
                <p className="mt-1.5 text-sm leading-6 text-zinc-600">
                  {c.failureMode}
                </p>
              </div>
              <div className="mt-auto border-t border-zinc-100 pt-4">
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
                  <span className="text-[11px] text-zinc-500">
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
