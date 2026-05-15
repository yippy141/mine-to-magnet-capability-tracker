import type { Metadata } from "next";
import { Badge } from "@/components/Badge";
import { confidenceTone, evidenceTone, humanize } from "@/components/tones";
import { claims } from "@/data/critical-minerals/claims";
import { insights } from "@/data/critical-minerals/insights";
import { sources } from "@/data/critical-minerals/sources";

export const metadata: Metadata = {
  title: "Insights · Mine-to-Magnet Capability Tracker",
  description:
    "Curated editorial reads on rare-earth and permanent-magnet capability conversion, each tied to underlying claims and public sources.",
};

const claimById = (id: string) => claims.find((c) => c.id === id);
const sourceById = (id: string) => sources.find((s) => s.id === id);

export default function InsightsPage() {
  return (
    <main className="text-ink">
      <section className="border-b border-line bg-paper-soft">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="flex items-center gap-3 text-[12px] font-medium tracking-[0.04em] text-muted">
            <span aria-hidden="true" className="h-px w-8 bg-oxide" />
            Insights
          </p>
          <h1 className="mt-7 max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight text-ink sm:text-5xl">
            What is worth reading across this tracker, in six pieces.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-ink/80">
            Each insight is an editorial read &mdash; not a raw data dump &mdash;
            tied back to the claims and public sources that support it.
          </p>
        </div>
      </section>

      {insights.map((insight) => (
        <section
          key={insight.id}
          id={insight.id}
          className="border-b border-line bg-paper-soft odd:bg-paper"
        >
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-20">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <p className="flex items-center gap-3 text-[12px] font-medium tracking-[0.04em] text-muted">
                    <span aria-hidden="true" className="h-px w-6 bg-oxide" />
                    {insight.eyebrow}
                  </p>
                  <span
                    aria-hidden="true"
                    className="font-mono text-3xl font-light leading-none text-oxide/70"
                  >
                    {insight.number}
                  </span>
                </div>
                <h2 className="mt-6 text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl">
                  {insight.title}
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-7 text-ink/85 sm:text-lg">
                  {insight.body}
                </p>
                <div className="mt-8 max-w-2xl border-l-2 border-oxide pl-4">
                  <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-muted">
                    Why it matters
                  </p>
                  <p className="mt-2 text-base leading-7 text-ink/90 italic">
                    {insight.whyItMatters}
                  </p>
                </div>
              </div>

              <aside className="space-y-8">
                <div>
                  <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                    Claims ({insight.claimIds.length})
                  </h3>
                  <ul className="mt-4 space-y-4">
                    {insight.claimIds.map((claimId) => {
                      const claim = claimById(claimId);
                      if (!claim) return null;
                      return (
                        <li
                          key={claimId}
                          className="border-l-2 border-line pl-4"
                        >
                          <div className="flex flex-wrap items-center gap-1.5">
                            <Badge
                              tone={evidenceTone(claim.evidenceStatus)}
                              size="xs"
                            >
                              {humanize(claim.evidenceStatus)}
                            </Badge>
                            <Badge
                              tone={confidenceTone(claim.confidence)}
                              size="xs"
                            >
                              {claim.confidence}
                            </Badge>
                          </div>
                          <p className="mt-2 text-sm leading-6 text-ink/85">
                            {claim.text}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div>
                  <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                    Sources ({insight.sourceIds.length})
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {insight.sourceIds.map((sourceId) => {
                      const source = sourceById(sourceId);
                      if (!source) return null;
                      return (
                        <li key={sourceId} className="text-sm leading-5">
                          <a
                            href={source.url}
                            className="text-ink underline decoration-line decoration-2 underline-offset-[5px] hover:decoration-oxide"
                            target="_blank"
                            rel="noreferrer"
                          >
                            {source.title}
                          </a>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-muted">
                            <span>{source.publisher}</span>
                            <Badge tone="subtle" size="xs">
                              {humanize(source.sourceType)}
                            </Badge>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
