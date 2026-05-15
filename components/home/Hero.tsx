import Link from "next/link";
import { Badge } from "@/components/Badge";
import { confidenceTone, evidenceTone, humanize } from "@/components/tones";
import { heroMetrics } from "@/data/critical-minerals/hero-metrics";
import { claimById, sourceById } from "./helpers";

const heroCtas = [
  { href: "/briefing", label: "Executive brief" },
  { href: "/tracker", label: "Explore tracker" },
  { href: "/projects", label: "See projects" },
];

export function Hero() {
  return (
    <section className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
          Editorial intelligence &middot; Rare earths and NdFeB magnets
        </p>
        <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
          Where rare-earth de-risking becomes real &mdash; and where it still breaks.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600 sm:text-xl">
          A source-backed tracker of the policies, facilities, supply-chain
          stages, and workforce constraints behind non-China rare-earth and
          permanent-magnet capacity.
        </p>

        <nav
          aria-label="Primary entry points"
          className="mt-10 flex flex-wrap gap-x-6 gap-y-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500"
        >
          {heroCtas.map((cta) => (
            <Link
              key={cta.href}
              href={cta.href}
              className="underline decoration-zinc-300 underline-offset-4 hover:text-zinc-900 hover:decoration-zinc-700"
            >
              {cta.label} &rarr;
            </Link>
          ))}
        </nav>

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
