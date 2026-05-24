import type { Metadata } from "next";
import { Badge } from "@/components/Badge";
import { SectionHeader } from "@/components/SectionHeader";
import { FieldLabel } from "@/components/FieldLabel";
import { confidenceTone, humanize } from "@/components/tones";
import { sources, type SourceType } from "@/data/critical-minerals/sources";
import { supplyChainStages } from "@/data/critical-minerals/supply-chain-stages";

export const metadata: Metadata = {
  title: "Sources · Mine-to-Magnet Capability Tracker",
  description:
    "The source register that underwrites every public claim in the tracker, grouped by source type.",
};

const stageById = (id: string) => supplyChainStages.find((s) => s.id === id);

const sourceTypeOrder: SourceType[] = [
  "official",
  "institutional-data",
  "think-tank",
  "company",
  "news",
  "academic",
  "professional-association",
  "signal",
];

const sourceTypeLabel: Record<SourceType, string> = {
  official: "Official",
  "institutional-data": "Institutional data",
  "think-tank": "Think tank",
  company: "Company",
  news: "News",
  academic: "Academic",
  "professional-association": "Professional association",
  signal: "Signal",
};

const sourceTypeBlurb: Record<SourceType, string> = {
  official:
    "Government, regulator, and intergovernmental publications. High trust for facts the issuer directly publishes.",
  "institutional-data":
    "Recurring datasets from established institutions. High trust for aggregated data; cite the most recent edition.",
  "think-tank":
    "Policy research with editorial standards. Strong for framing; treat specific quantitative claims as secondary.",
  company:
    "Company filings and statements. High trust for self-disclosed historical facts; forward-looking claims are positions.",
  news:
    "Established outlets reporting facts and statements. Cross-check against primary sources where possible.",
  academic:
    "Peer-reviewed research and university working papers. High trust for methods; expect publication lag.",
  "professional-association":
    "Industry bodies. Useful for industry norms, qualification practices, and labor-market context.",
  signal:
    "OSINT, social, conference chatter, and analyst commentary. Signal-only — never the sole basis for a public claim.",
};

const groupedSources = sourceTypeOrder
  .map((type) => ({
    type,
    items: sources.filter((s) => s.sourceType === type),
  }))
  .filter((g) => g.items.length > 0);

export default function SourcesPage() {
  return (
    <main className="text-foreground">
      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            Source register
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            What every claim in this tracker leans on.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-ink-soft">
            Sources are grouped by type and labeled with confidence. Official
            existence, announced funding, and operating capacity are treated as
            separate evidence states.
          </p>
          <div className="mt-10 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            <span>{sources.length} sources</span>
            <span aria-hidden="true">&middot;</span>
            <span>{groupedSources.length} types</span>
          </div>
        </div>
      </section>

      {groupedSources.map((group, idx) => (
        <section
          key={group.type}
          className={
            "border-b border-hairline " +
            (idx % 2 === 0 ? "bg-paper-deep" : "bg-surface")
          }
        >
          <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-20">
            <SectionHeader
              eyebrow={
                String(idx + 1).padStart(2, "0") +
                " " +
                sourceTypeLabel[group.type]
              }
              title={sourceTypeLabel[group.type]}
              lede={sourceTypeBlurb[group.type]}
            />
            <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              {group.items.length} source
              {group.items.length === 1 ? "" : "s"}
            </div>
            <ul className="mt-8 grid gap-4 lg:grid-cols-2">
              {group.items.map((s) => (
                <li
                  key={s.id}
                  className="flex flex-col gap-4 border border-hairline bg-surface p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <a
                        href={s.url}
                        className="text-base font-medium tracking-tight text-foreground underline decoration-hairline-strong underline-offset-2 hover:decoration-foreground"
                        target="_blank"
                        rel="noreferrer"
                      >
                        {s.title}
                      </a>
                      <div className="mt-1 text-sm text-ink-soft">
                        {s.publisher}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <Badge tone={confidenceTone(s.confidence)} size="xs">
                        {s.confidence}
                      </Badge>
                      <Badge tone="subtle" size="xs">
                        {humanize(s.sourceType)}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    {s.datePublished && (
                      <span>Published {s.datePublished}</span>
                    )}
                    <span>Accessed {s.dateAccessed}</span>
                  </div>

                  {(s.geography?.length ||
                    s.minerals?.length ||
                    s.stages?.length) && (
                    <div className="space-y-3 border-t border-hairline pt-4">
                      {s.geography && s.geography.length > 0 && (
                        <div>
                          <FieldLabel>Geography</FieldLabel>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {s.geography.map((g) => (
                              <Badge key={g} tone="neutral" size="xs">
                                {g}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                      {s.minerals && s.minerals.length > 0 && (
                        <div>
                          <FieldLabel>Minerals</FieldLabel>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {s.minerals.map((m) => (
                              <Badge key={m} tone="neutral" size="xs">
                                {m}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                      {s.stages && s.stages.length > 0 && (
                        <div>
                          <FieldLabel>Stages</FieldLabel>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {s.stages.map((stid) => {
                              const stage = stageById(stid);
                              return (
                                <Badge key={stid} tone="subtle" size="xs">
                                  {stage?.name ?? stid}
                                </Badge>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {s.notes && (
                    <div className="border-t border-hairline pt-4">
                      <FieldLabel>Notes</FieldLabel>
                      <p className="mt-1.5 text-sm leading-6 text-ink-soft">
                        {s.notes}
                      </p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </main>
  );
}
