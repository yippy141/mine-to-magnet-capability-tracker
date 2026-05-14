import type { Metadata } from "next";
import { Badge } from "@/components/Badge";
import { SectionHeader } from "@/components/SectionHeader";
import { FieldLabel } from "@/components/FieldLabel";
import { release } from "@/data/critical-minerals/release";

export const metadata: Metadata = {
  title: "Methodology · Mine-to-Magnet Capability Tracker",
  description:
    "How the tracker separates sources from claims, what its confidence and evidence-status labels mean, and the limits of the static beta snapshot.",
};

const sourceHierarchy: {
  type: string;
  treatment: string;
}[] = [
  {
    type: "Official",
    treatment:
      "Government, regulator, and intergovernmental publications. High trust for facts the issuer directly publishes; interpretation by the issuer is treated as a source claim.",
  },
  {
    type: "Institutional data",
    treatment:
      "Recurring datasets from established institutions (e.g. USGS, IEA, multilateral banks). High trust for aggregated data; cite the most recent edition.",
  },
  {
    type: "Think tank",
    treatment:
      "Policy research institutions with editorial standards. Strong for framing and synthesis; treat specific quantitative claims as secondary unless cross-checked.",
  },
  {
    type: "Company",
    treatment:
      "Company filings, press releases, investor materials. High trust for self-disclosed historical facts; forward-looking claims are treated as company positions.",
  },
  {
    type: "News",
    treatment:
      "Established outlets reporting facts and statements. Cross-check against primary sources before using as the only support for a public claim.",
  },
  {
    type: "Academic",
    treatment:
      "Peer-reviewed research and university working papers. High trust for methods and historical analysis; expect publication lag relative to live events.",
  },
  {
    type: "Professional association",
    treatment:
      "Industry bodies (e.g. SME, SAE, magnet-industry associations). Useful for industry norms, qualification practices, and labor-market context.",
  },
  {
    type: "Signal",
    treatment:
      "OSINT, social, conference chatter, analyst commentary, and working-name references. Signal-only — never the sole basis for a public claim.",
  },
];

const confidenceLevels: {
  tone: "positive" | "caution" | "neutral";
  label: string;
  body: string;
}[] = [
  {
    tone: "positive",
    label: "high",
    body: "Directly supported by one or more primary or institutional sources with no material contradicting evidence on record.",
  },
  {
    tone: "caution",
    label: "medium",
    body: "Supported by reliable secondary sources, or by primary sources with an interpretation gap that the editorial team has bridged in good faith.",
  },
  {
    tone: "neutral",
    label: "low",
    body: "Working hypothesis, framing concept, or partially cited entry. Held in the tracker to be tested, not to be quoted.",
  },
];

const workforceCategories: {
  tone: "critical" | "caution" | "info" | "positive";
  label: string;
  body: string;
}[] = [
  {
    tone: "critical",
    label: "none-found",
    body: "No workforce instrument identified inside or alongside the initiative.",
  },
  {
    tone: "caution",
    label: "implicit",
    body: "Workforce considerations are referenced but not designed into the instrument; outcomes depend on actors outside the program.",
  },
  {
    tone: "info",
    label: "explicit",
    body: "A workforce mechanism is articulated as part of the initiative, with a stated theory of change but limited or unspecified funding.",
  },
  {
    tone: "positive",
    label: "funded",
    body: "A workforce mechanism with dedicated funding and a delivery vehicle (grants, apprenticeships, training partners).",
  },
  {
    tone: "positive",
    label: "operational",
    body: "A workforce mechanism that is actively training, placing, or retaining workers with measurable throughput.",
  },
];

const operatingEvidenceCategories: {
  tone: "critical" | "caution" | "info" | "positive";
  label: string;
  body: string;
}[] = [
  {
    tone: "critical",
    label: "none",
    body: "Announced or rumored only. No operating activity tied to the initiative.",
  },
  {
    tone: "caution",
    label: "announced",
    body: "Program announced, instrument signed, or counterparty named. Capacity build has not yet begun.",
  },
  {
    tone: "info",
    label: "pilot",
    body: "Pilot- or demonstration-scale activity is underway against the announced outcome.",
  },
  {
    tone: "positive",
    label: "commercial-scale",
    body: "Commercial-scale activity is underway as a direct result of the initiative.",
  },
  {
    tone: "positive",
    label: "independent-confirmation",
    body: "Commercial-scale activity is independently confirmed by parties who are not sponsors of the initiative.",
  },
];

const limitations = [
  `${release.label} scope is deliberately narrow: ${release.scope.toLowerCase()}. Other critical minerals are out of scope until the model proves itself in this column.`,
  "The data is a static editorial beta snapshot. There is no scraping, no live pipeline, and no API. Each pass is hand-curated.",
  "Public-source coverage has expanded, but confidence labels still distinguish official existence from operating-capacity evidence.",
  "Pax Silica, Project Vault, FORGE, and the DOE Career Map now have official public-source anchors. Their capacity-conversion impact remains a separate assessment.",
  "Severity, transferability, risk, and operating evidence are qualitative judgments. Numerical scores would imply precision the underlying evidence does not support.",
  "The tracker covers institution-, role-, company-, and public-official level data only. No private individuals are tracked.",
  "Confidential and private memos are treated as leads, not as quotable sources. Their content is not committed to this repository.",
];

export default function MethodologyPage() {
  return (
    <main className="text-zinc-900">
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            Methodology
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-medium leading-[1.1] tracking-tight text-zinc-900 sm:text-5xl">
            How this tracker decides what it knows.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600">
            The product separates sources from claims, labels every public
            claim with confidence and evidence status, and treats workforce
            and operating evidence as first-class fields rather than
            footnotes. This page explains those choices and their limits.
          </p>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="01 Thesis"
            title="Capacity is the right question."
            lede="Financing, diplomacy, stockpiles, demand guarantees, and other source-backed market-support instruments are necessary inputs. They are not the same thing as operating mines, separation trains, alloy lines, powder plants, and sintered-magnet furnaces. This tracker asks, for each instrument, whether the capabilities it would need to deliver are present and how the workforce behind those capabilities is being built."
          />
          <div className="mt-10 grid gap-4 text-sm leading-7 text-zinc-700 lg:grid-cols-3">
            <p>
              The product&rsquo;s analytical lens is capability conversion:
              the gap between announcing an instrument and producing the
              physical output it is supposed to enable.
            </p>
            <p>
              Talent is treated as embedded in capability, not a parallel
              column. Solvent-extraction trains and sintering furnaces are
              run by people whose judgment is the operating asset.
            </p>
            <p>
              Tacit process know-how, plant commissioning, customer
              qualification, and environmental and permitting capacity are
              given equal weight with capital and policy.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="02 Source hierarchy"
            title="Where each kind of source sits."
            lede="Sources are classified by type and assigned a confidence label. The classification governs how a source can be used: signal sources, for example, can mark leads but cannot stand alone as the basis for a public claim."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-3">
            {sourceHierarchy.map((s) => (
              <div key={s.type} className="flex flex-col gap-2 bg-white p-6">
                <h3 className="text-base font-medium tracking-tight text-zinc-900">
                  {s.type}
                </h3>
                <p className="text-sm leading-6 text-zinc-600">{s.treatment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="03 Claim and evidence model"
            title="Sources are separated from claims, and claims carry evidence labels."
            lede="A source is a document, dataset, or signal. A claim is a specific fact, estimate, interpretation, forecast, risk, or lead supported by one or more sources. Every public claim carries a confidence label and an evidence status. The two are not the same: a claim can be high-confidence but only partially supported, and vice versa."
          />
          <div className="mt-12 grid gap-12 lg:grid-cols-[3fr_2fr]">
            <div className="space-y-4 text-sm leading-7 text-zinc-700">
              <p>
                Confidence answers: how much should a reader weight this
                claim when forming a view? Evidence status answers: what
                kind of support stands behind it?
              </p>
              <p>
                A primary-confirmed fact in an authoritative dataset is
                typically high confidence. A widely cited industry estimate
                that is consistent across analysts is typically medium
                confidence and secondary-supported. An unverified-lead
                claim is low confidence and is held to be tested, not
                quoted.
              </p>
              <p>
                Claims may be tagged as facts, estimates, interpretations,
                forecasts, risks, or leads. The type signals how the claim
                should be read &mdash; an interpretation is editorial, a
                lead is provisional.
              </p>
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
      </section>

      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="04 Confidence labels"
            title="What high, medium, and low mean."
          />
          <dl className="mt-10 grid gap-6 lg:grid-cols-3">
            {confidenceLevels.map((c) => (
              <div
                key={c.label}
                className="flex flex-col gap-3 border border-zinc-200 bg-white p-6"
              >
                <Badge tone={c.tone}>{c.label}</Badge>
                <dd className="text-sm leading-6 text-zinc-700">{c.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="05 Workforce mechanism"
            title="What it means to say a policy has a workforce mechanism."
            lede="Most public commentary on rare-earth policy treats workforce as a footnote. The tracker treats it as a first-class field. For each assessment, the workforce mechanism is rated by how concretely it is tied to the announced instrument."
          />
          <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {workforceCategories.map((w) => (
              <div
                key={w.label}
                className="flex flex-col gap-3 border border-zinc-200 bg-white p-6"
              >
                <Badge tone={w.tone}>{w.label}</Badge>
                <dd className="text-sm leading-6 text-zinc-700">{w.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="06 Operating evidence"
            title="From announcement to independent confirmation."
            lede="An initiative can be announced, financed, signed, piloted, scaled, and externally confirmed. Each step is a different epistemic state. The tracker labels each assessment with the highest step for which evidence exists."
          />
          <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {operatingEvidenceCategories.map((o) => (
              <div
                key={o.label}
                className="flex flex-col gap-3 border border-zinc-200 bg-white p-6"
              >
                <Badge tone={o.tone}>{o.label}</Badge>
                <dd className="text-sm leading-6 text-zinc-700">{o.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="07 Limitations"
            title="What this tracker is not."
            lede="The tracker is deliberately narrow and deliberately editorial. Reading it well means reading these limits."
          />
          <ul className="mt-10 max-w-4xl space-y-4">
            {limitations.map((l, i) => (
              <li
                key={i}
                className="flex gap-4 border-t border-zinc-200 pt-4 text-sm leading-6 text-zinc-700"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
