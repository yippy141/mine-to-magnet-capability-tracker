import Link from "next/link";
import { homepageInsights } from "@/data/critical-minerals/insights";

export function Insights() {
  return (
    <section id="insights" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-[12px] font-medium tracking-[0.04em] text-muted">
              <span aria-hidden="true" className="h-px w-6 bg-oxide" />
              Insights
            </p>
            <h2 className="mt-5 text-3xl font-medium tracking-tight text-ink sm:text-4xl">
              The three reads that anchor the rest of this tracker.
            </h2>
            <p className="mt-5 text-base leading-7 text-ink/75 sm:text-lg">
              Editorial picks distilled from the underlying claims and sources.
              Each one cites the records behind it.
            </p>
          </div>
          <Link
            href="/insights"
            className="text-[13px] font-medium text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-oxide"
          >
            View all insights <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden border border-line bg-line lg:grid-cols-3">
          {homepageInsights.map((insight) => (
            <article
              key={insight.id}
              className="flex flex-col gap-4 bg-paper-soft p-6"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[12px] font-medium tracking-[0.04em] text-muted">
                  {insight.eyebrow}
                </span>
                <span
                  aria-hidden="true"
                  className="font-mono text-2xl font-light leading-none text-oxide/70"
                >
                  {insight.number}
                </span>
              </div>
              <h3 className="text-lg font-medium leading-snug tracking-tight text-ink">
                {insight.title}
              </h3>
              <p className="text-sm leading-6 text-ink/80">{insight.body}</p>
              <p className="border-l-2 border-oxide/60 pl-3 text-sm italic leading-6 text-ink/85">
                {insight.whyItMatters}
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-[11px] uppercase tracking-[0.14em] text-muted">
                <span>{insight.claimIds.length} claims</span>
                <span aria-hidden="true">&middot;</span>
                <span>{insight.sourceIds.length} sources</span>
                <Link
                  href={`/insights#${insight.id}`}
                  className="ml-auto underline decoration-line decoration-2 underline-offset-[6px] hover:text-ink hover:decoration-oxide"
                >
                  Sources
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
