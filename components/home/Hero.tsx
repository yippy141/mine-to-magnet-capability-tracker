import { Badge } from "@/components/Badge";
import { confidenceTone, evidenceTone, humanize } from "@/components/tones";
import { heroMetrics } from "@/data/critical-minerals/hero-metrics";
import { claimById, sourceById } from "./helpers";

export function Hero() {
  return (
    <section className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
          Editorial intelligence &middot; Rare earths and NdFeB magnets
        </p>
        <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
          Can U.S. and allied rare-earth initiatives become operating capacity?
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600 sm:text-xl">
          This tracker assesses whether financing, diplomacy, stockpiles, price
          floors, and demand guarantees are converting into operating
          mine-to-magnet capacity &mdash; with a particular eye on skilled labor,
          tacit process know-how, plant commissioning, and environmental and
          permitting capacity.
        </p>

        <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-4">
          {heroMetrics.map((m) => {
            const c = m.claimIds[0] ? claimById(m.claimIds[0]) : undefined;
            const src = m.sourceIds[0] ? sourceById(m.sourceIds[0]) : undefined;
            return (
              <div key={m.id} className="bg-white p-6 sm:p-7">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  {m.eyebrow}
                </div>
                <div className="mt-4 text-3xl font-medium tracking-tight text-zinc-900 sm:text-4xl">
                  {m.value}
                </div>
                <div className="mt-3 text-sm leading-5 text-zinc-600">
                  {m.label}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500">
                  {src && <span>{src.publisher}</span>}
                  {c && (
                    <>
                      <span aria-hidden="true">&middot;</span>
                      <Badge tone={confidenceTone(c.confidence)} size="xs">
                        {c.confidence}
                      </Badge>
                      <Badge tone={evidenceTone(c.evidenceStatus)} size="xs">
                        {humanize(c.evidenceStatus)}
                      </Badge>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
