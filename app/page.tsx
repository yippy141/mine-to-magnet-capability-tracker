import { Badge } from "@/components/Badge";
import {
  CapabilityGrid,
  MineToMagnetChain,
} from "@/components/chain/MineToMagnetChain";
import { FieldLabel } from "@/components/FieldLabel";
import { SectionHeader } from "@/components/SectionHeader";
import { PolicyCapabilityMatrix } from "@/components/tracker/PolicyCapabilityMatrix";
import { confidenceTone, evidenceTone, humanize } from "@/components/tones";
import {
  RoleBottlenecksSection,
  TalentKnowHowSection,
} from "@/components/workforce/WorkforceSections";
import { claims } from "@/data/critical-minerals/claims";
import { heroMetrics } from "@/data/critical-minerals/hero-metrics";
import { sources } from "@/data/critical-minerals/sources";
import { updateLog } from "@/data/critical-minerals/update-log";

const sourceById = (id: string) => sources.find((s) => s.id === id);
const claimById = (id: string) => claims.find((c) => c.id === id);

const keyFindings = [
  {
    n: "01",
    title: "The bottleneck is downstream.",
    body: "Ore is not the binding constraint. Separations, metal and alloy conversion, powder, sintered magnets, and customer qualification are where non-Chinese capacity stalls.",
  },
  {
    n: "02",
    title: "Talent is embedded in capability, not separate from it.",
    body: "Solvent-extraction trains, sintering furnaces, and customer qualification cycles run on tacit judgment held by operators, supervisors, and process engineers, not on documents.",
  },
  {
    n: "03",
    title: "Policy moves faster than workforce.",
    body: "Loans, stockpiles, ministerials, and demand guarantees are accumulating. Programs that train and retain the operators and commissioning leads behind them are not keeping pace.",
  },
];

export default function Home() {
  return (
    <main className="text-zinc-900">
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            Editorial intelligence &middot; Rare earths and NdFeB magnets
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
            Can U.S. and allied rare-earth initiatives become operating capacity?
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600 sm:text-xl">
            This tracker assesses whether financing, diplomacy, stockpiles,
            price floors, and demand guarantees are converting into operating
            mine-to-magnet capacity &mdash; with a particular eye on skilled
            labor, tacit process know-how, plant commissioning, and
            environmental and permitting capacity.
          </p>

          <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-4">
            {heroMetrics.map((m) => {
              const c = m.claimIds[0] ? claimById(m.claimIds[0]) : undefined;
              const src = m.sourceIds[0]
                ? sourceById(m.sourceIds[0])
                : undefined;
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

      <section id="key-findings" className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="01 Key findings"
            title="Three things this tracker is built to test."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-zinc-200 bg-zinc-200 lg:grid-cols-3">
            {keyFindings.map((k) => (
              <article key={k.n} className="bg-white p-7 lg:p-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                  {k.n}
                </div>
                <h3 className="mt-4 text-xl font-medium tracking-tight text-zinc-900">
                  {k.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">{k.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PolicyCapabilityMatrix sectionNumber="02" />
      <MineToMagnetChain sectionNumber="03" />
      <CapabilityGrid sectionNumber="04" />
      <TalentKnowHowSection sectionNumber="05" />
      <RoleBottlenecksSection sectionNumber="06" />

      <section id="methodology" className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="07 Methodology"
            title="How to read this tracker."
          />
          <div className="mt-12 grid gap-12 lg:grid-cols-[2fr_3fr]">
            <div className="space-y-4 text-sm leading-7 text-zinc-700">
              <p>
                Sources and claims are kept separate. A source is a document,
                filing, dataset, or signal. A claim is a specific fact,
                estimate, interpretation, forecast, risk, or lead supported by
                one or more sources.
              </p>
              <p>
                Every public claim carries a confidence label and an evidence
                status. OSINT, social, and analyst commentary are treated as
                signal-only unless they can be verified against an official or
                institutional source.
              </p>
              <p>
                Confidential and private memos are not quoted and are not
                committed to the repository. They can suggest leads to be
                pursued, never quotations to be published.
              </p>
              <p>
                Severity, transferability, and risk are deliberately qualitative.
                Numerical scores would imply precision the underlying evidence
                does not support.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <FieldLabel>Confidence</FieldLabel>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge tone="positive">high</Badge>
                  <Badge tone="caution">medium</Badge>
                  <Badge tone="neutral">low</Badge>
                </div>
              </div>
              <div>
                <FieldLabel>Risk</FieldLabel>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge tone="positive">low</Badge>
                  <Badge tone="caution">medium</Badge>
                  <Badge tone="warning">high</Badge>
                  <Badge tone="critical">very-high</Badge>
                </div>
              </div>
              <div>
                <FieldLabel>Workforce mechanism</FieldLabel>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge tone="critical">none-found</Badge>
                  <Badge tone="caution">implicit</Badge>
                  <Badge tone="info">explicit</Badge>
                  <Badge tone="positive">funded</Badge>
                  <Badge tone="positive">operational</Badge>
                </div>
              </div>
              <div>
                <FieldLabel>Evidence status</FieldLabel>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge tone="positive">primary-confirmed</Badge>
                  <Badge tone="info">secondary-supported</Badge>
                  <Badge tone="caution">partially-supported</Badge>
                  <Badge tone="neutral">unverified-lead</Badge>
                  <Badge tone="critical">contested</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="update-log" className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader eyebrow="08 Update log" title="What changed and when." />
          <div className="mt-10 space-y-8">
            {updateLog.map((entry) => (
              <article
                key={entry.date + entry.title}
                className="grid gap-4 border-t border-zinc-200 pt-6 lg:grid-cols-[160px_1fr] lg:gap-10"
              >
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
                  {entry.date}
                </div>
                <div>
                  <h3 className="text-base font-medium tracking-tight text-zinc-900">
                    {entry.title}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-700">
                    {entry.notes.map((n, i) => (
                      <li key={i} className="flex gap-3">
                        <span
                          className="mt-2 h-1 w-1 flex-none rounded-full bg-zinc-400"
                          aria-hidden="true"
                        />
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
