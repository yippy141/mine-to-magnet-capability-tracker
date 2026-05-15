import Link from "next/link";
import { Badge, type BadgeTone } from "@/components/Badge";
import { SectionHeader } from "@/components/SectionHeader";

const watchPoints: {
  lens: string;
  tone: BadgeTone;
  title: string;
  body: string;
  href: string;
  cta: string;
}[] = [
  {
    lens: "Licensing",
    tone: "warning",
    title: "Whether April 2025 licensing throughput speeds up or drags.",
    body: "The live constraint is processing time, not just the rule. Watch publicly reported license issuance and any new restrictions stacking on top.",
    href: "/timeline",
    cta: "Timeline",
  },
  {
    lens: "Qualification",
    tone: "critical",
    title: "Customer-qualified magnet lines outside China.",
    body: "Facility openings are not the metric. The signal is automotive, defense, and industrial customers accepting parts off a sintered-magnet line at spec.",
    href: "/tracker",
    cta: "Initiatives",
  },
  {
    lens: "Project",
    tone: "caution",
    title: "Commissioning that holds schedule, cost, and yield.",
    body: "Several U.S. and allied facilities are mid-ramp. The watch is whether they convert into routine production rather than stalling at start-up.",
    href: "/projects",
    cta: "Projects",
  },
  {
    lens: "Workforce",
    tone: "warning",
    title: "Operators and commissioning leads, not headcount.",
    body: "Allied financing is outrunning the supply of separations engineers, sintering operators, and qualification leads who can actually run the plants.",
    href: "/workforce",
    cta: "Workforce",
  },
  {
    lens: "Policy",
    tone: "subtle",
    title: "Whether the suspended October 2025 package reactivates.",
    body: "It remains a template, not a dead letter. Watch for partial reinstatement, scope changes, or use as leverage in adjacent trade tracks.",
    href: "/timeline",
    cta: "Timeline",
  },
];

export function WatchPoints() {
  return (
    <section id="watch-points" className="border-b border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <SectionHeader
          eyebrow="Watch points"
          title="The five questions worth checking back on."
          lede="Editorial picks from across the tracker. Each links to where the underlying evidence sits."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-3">
          {watchPoints.map((point) => (
            <article key={point.title} className="flex flex-col gap-4 bg-white p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                  {point.lens}
                </span>
                <Badge tone={point.tone} size="xs">
                  Watch
                </Badge>
              </div>
              <h3 className="text-base font-medium leading-6 tracking-tight text-zinc-900">
                {point.title}
              </h3>
              <p className="text-sm leading-6 text-zinc-600">{point.body}</p>
              <Link
                href={point.href}
                className="mt-auto pt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500 underline decoration-zinc-300 underline-offset-4 hover:text-zinc-900 hover:decoration-zinc-700"
              >
                {point.cta} &rarr;
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
