import Link from "next/link";
import { Badge } from "@/components/Badge";
import { confidenceTone } from "@/components/tones";
import { heroMetrics } from "@/data/critical-minerals/hero-metrics";
import { claimById, sourceById } from "./helpers";

const heroCtas = [
  { href: "/briefing", label: "Executive brief" },
  { href: "/tracker", label: "Explore tracker" },
  { href: "/projects", label: "See projects" },
];

export function Hero() {
  return (
    <section className="border-b border-line bg-paper-soft">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
        <p className="flex items-center gap-3 text-[12px] font-medium tracking-[0.04em] text-muted">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-oxide"
          />
          Editorial intelligence &middot; Rare earths and NdFeB magnets
        </p>
        <h1 className="mt-7 max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
          Where rare-earth de-risking becomes real &mdash; and where it still breaks.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-ink/80 sm:text-xl">
          A source-backed tracker of the policies, facilities, supply-chain
          stages, and workforce constraints behind non-China rare-earth and
          permanent-magnet capacity.
        </p>

        <nav
          aria-label="Primary entry points"
          className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[13px] font-medium tracking-[0.02em] text-ink"
        >
          {heroCtas.map((cta) => (
            <Link
              key={cta.href}
              href={cta.href}
              className="underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-oxide"
            >
              {cta.label} <span aria-hidden="true">&rarr;</span>
            </Link>
          ))}
        </nav>

        <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {heroMetrics.map((m) => {
            const c = m.claimIds[0] ? claimById(m.claimIds[0]) : undefined;
            const src = m.sourceIds[0] ? sourceById(m.sourceIds[0]) : undefined;
            return (
              <div key={m.id} className="bg-paper-soft p-6 sm:p-7">
                <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                  {m.eyebrow}
                </div>
                <div className="mt-4 text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                  {m.value}
                </div>
                <div className="mt-3 text-sm leading-5 text-ink/75">
                  {m.label}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
                  {src && <span>{src.publisher}</span>}
                  {c && (
                    <>
                      <span aria-hidden="true">&middot;</span>
                      <Badge tone={confidenceTone(c.confidence)} size="xs">
                        {c.confidence}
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
