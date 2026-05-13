import { Badge, type BadgeTone } from "@/components/Badge";
import { SectionHeader } from "@/components/SectionHeader";
import { FieldLabel } from "@/components/FieldLabel";
import {
  confidenceTone,
  riskTone,
  workforceTone,
  evidenceTone,
  operatingEvidenceTone,
  transferabilityTone,
  humanize,
  type RiskLevel,
  type EvidenceStrength,
} from "@/components/tones";
import { sources } from "@/data/critical-minerals/sources";
import { claims } from "@/data/critical-minerals/claims";
import { initiatives } from "@/data/critical-minerals/initiatives";
import { supplyChainStages } from "@/data/critical-minerals/supply-chain-stages";
import { capabilities } from "@/data/critical-minerals/capabilities";
import { roles } from "@/data/critical-minerals/roles";
import { assessments } from "@/data/critical-minerals/assessments";
import { updateLog } from "@/data/critical-minerals/update-log";
import { heroMetrics } from "@/data/critical-minerals/hero-metrics";

const stageById = (id: string) => supplyChainStages.find((s) => s.id === id);
const sourceById = (id: string) => sources.find((s) => s.id === id);
const claimById = (id: string) => claims.find((c) => c.id === id);
const initiativeById = (id: string) => initiatives.find((i) => i.id === id);
const capabilityById = (id: string) => capabilities.find((c) => c.id === id);
const roleById = (id: string) => roles.find((r) => r.id === id);

const stagesOrdered = [...supplyChainStages].sort((a, b) => a.order - b.order);

const matrixOrder = [
  "asmt-china-ree-export-controls-2025",
  "asmt-critical-minerals-ministerial",
  "asmt-project-vault",
  "asmt-pax-silica-fund",
  "asmt-doe-critical-materials-career-map",
  "asmt-netl-cmm-workforce-development",
  "asmt-forge",
  "asmt-pax-silica",
];
const orderedAssessments = matrixOrder
  .map((id) => assessments.find((a) => a.id === id))
  .filter((a): a is (typeof assessments)[number] => Boolean(a));

const severityGroups: { label: string; severity: RiskLevel; tone: BadgeTone }[] =
  [
    { label: "Very high severity", severity: "very-high", tone: "critical" },
    { label: "High severity", severity: "high", tone: "warning" },
    { label: "Medium severity", severity: "medium", tone: "caution" },
    { label: "Lower severity", severity: "low", tone: "positive" },
  ];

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

const talentDimensions: {
  title: string;
  body: string;
  roleIds: string[];
}[] = [
    {
      title: "Formal education pipeline",
      body: "Universities and community colleges feeding mining, metallurgy, materials, and chemical engineering programs.",
      roleIds: ["role-mining-engineer-ree", "role-metallurgist-magnet"],
    },
    {
      title: "Experienced plant operators",
      body: "Operators who have run separation, sintering, and hydromet circuits at commercial scale and through ramp-up.",
      roleIds: ["role-sintering-operator", "role-skilled-trades-instrumentation"],
    },
    {
      title: "Process scale-up know-how",
      body: "Judgment to move a process from pilot to commercial production without losing yield, recovery, or product quality.",
      roleIds: ["role-separations-engineer", "role-plant-commissioning-lead"],
    },
    {
      title: "Quality and customer qualification",
      body: "Discipline to shepherd magnets through long automotive, defense, and industrial sampling and audit cycles.",
      roleIds: ["role-magnet-qa-engineer"],
    },
    {
      title: "EHS and permitting",
      body: "Capacity to handle NORM, tailings, water, air, and waste permitting at U.S. and allied jurisdictions.",
      roleIds: ["role-ehs-permitting-lead"],
    },
    {
      title: "Maintenance and commissioning",
      body: "Skilled trades and commissioning leads who keep plants on spec through ramp-up and steady state.",
      roleIds: [
        "role-plant-commissioning-lead",
        "role-skilled-trades-instrumentation",
      ],
    },
    {
      title: "Interdisciplinary engineering",
      body: "Chemical, materials, electrical, and process engineering capacity that can move across stages of a single plant.",
      roleIds: ["role-hydromet-process-engineer", "role-metallurgist-magnet"],
    },
  ];

function stageRiskFromCapabilities(stageId: string): "low" | "medium" | "high" {
  const linked = capabilities.filter((c) => c.stageIds.includes(stageId));
  if (linked.length === 0) return "low";
  if (linked.some((c) => c.transferability === "low")) return "high";
  if (linked.every((c) => c.transferability === "high")) return "low";
  return "medium";
}

function Caret({ className = "" }: { className?: string }) {
  return (
    <svg
      className={
        "h-4 w-4 flex-none text-zinc-400 transition-transform group-open:rotate-90 " +
        className
      }
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M7 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LabeledBadge({
  label,
  tone,
  children,
}: {
  label: string;
  tone: BadgeTone;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
        {label}
      </span>
      <Badge tone={tone}>{children}</Badge>
    </div>
  );
}

function transparencyTone(level: "high" | "medium" | "low"): BadgeTone {
  if (level === "high") return "positive";
  if (level === "medium") return "caution";
  return "warning";
}

function TextList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-700">
      {items.map((item) => (
        <li key={item} className="border-l-2 border-zinc-200 pl-3">
          {item}
        </li>
      ))}
    </ul>
  );
}

function StrengthDots({ s }: { s: EvidenceStrength }) {
  const filled = s === "strong" ? 3 : s === "partial" ? 2 : 1;
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={s}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={
            "h-1.5 w-1.5 rounded-full " +
            (i < filled ? "bg-zinc-700" : "bg-zinc-200")
          }
        />
      ))}
    </span>
  );
}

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
            This tracker assesses whether financing, diplomacy, stockpiles, price
            floors, and demand guarantees are converting into operating
            mine-to-magnet capacity &mdash; with a particular eye on skilled
            labor, tacit process know-how, plant commissioning, and
            environmental and permitting capacity.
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
                        <Badge
                          tone={confidenceTone(c.confidence)}
                          size="xs"
                        >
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

      <section id="matrix" className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="02 Policy-to-capability matrix"
            title="What each initiative claims, and the capabilities it would need to deliver."
            lede="Each row pairs an announced instrument with the capability diagnosis, evidence to monitor, workforce mechanism, and public evidence now available. Tap a row to expand."
          />
          <div className="mt-12 border-t border-zinc-200">
            {orderedAssessments.map((a) => {
              const init = initiativeById(a.initiativeId);
              if (!init) return null;
              const displayedStages = a.stageIds.slice(0, 3);
              return (
                <details
                  key={a.id}
                  className="group border-b border-zinc-200"
                >
                  <summary className="relative cursor-pointer px-1 py-7 hover:bg-zinc-50/60">
                    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(420px,1fr)] lg:items-start">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 max-w-2xl">
                          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                            {humanize(init.category)}
                          </div>
                          <div className="mt-1.5 text-lg font-medium tracking-tight text-zinc-900">
                            {init.name}
                          </div>
                          <p className="mt-3 text-sm leading-6 text-zinc-700">
                            {a.diagnosis}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {displayedStages.map((sid) => {
                              const s = stageById(sid);
                              return s ? (
                                <Badge key={sid} tone="neutral" size="xs">
                                  {s.name}
                                </Badge>
                              ) : null;
                            })}
                          </div>
                        </div>
                        <Caret className="lg:hidden" />
                      </div>
                      <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 lg:justify-items-start">
                        <LabeledBadge label="Instrument" tone="neutral">
                          {humanize(a.announcedInstrument)}
                        </LabeledBadge>
                        <LabeledBadge label="Risk" tone={riskTone(a.riskLevel)}>
                          {humanize(a.riskLevel)}
                        </LabeledBadge>
                        <LabeledBadge
                          label="Workforce"
                          tone={workforceTone(a.workforceMechanism)}
                        >
                          {humanize(a.workforceMechanism)}
                        </LabeledBadge>
                        <LabeledBadge
                          label="Implementation"
                          tone={operatingEvidenceTone(a.operatingEvidence)}
                        >
                          {humanize(a.operatingEvidence)}
                        </LabeledBadge>
                        <LabeledBadge
                          label="Confidence"
                          tone={confidenceTone(a.confidence)}
                        >
                          {a.confidence}
                        </LabeledBadge>
                        <LabeledBadge label="Sources" tone="subtle">
                          {a.sourceIds.length}
                        </LabeledBadge>
                      </div>
                      <Caret className="hidden lg:absolute lg:right-1 lg:top-9 lg:block" />
                    </div>
                  </summary>
                  <div className="grid gap-10 px-1 pb-10 pt-2 lg:grid-cols-2 lg:gap-12">
                    <div className="space-y-6">
                      <div>
                        <FieldLabel>Summary</FieldLabel>
                        <p className="mt-2 text-sm leading-6 text-zinc-700">
                          {init.summary}
                        </p>
                        <p className="mt-3 text-sm leading-6 text-zinc-700">
                          <span className="font-medium text-zinc-900">
                            Claimed outcome:
                          </span>{" "}
                          {a.claimedOutcome}
                        </p>
                      </div>
                      <div>
                        <FieldLabel>Required capabilities</FieldLabel>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {a.requiredCapabilityIds.map((cid) => {
                            const c = capabilityById(cid);
                            return c ? (
                              <Badge key={cid} tone="subtle" size="xs">
                                {c.name}
                              </Badge>
                            ) : null;
                          })}
                        </div>
                      </div>
                      <div>
                        <FieldLabel>Operating evidence</FieldLabel>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <Badge
                            tone={operatingEvidenceTone(a.operatingEvidence)}
                          >
                            {humanize(a.operatingEvidence)}
                          </Badge>
                          <Badge tone={transparencyTone(a.publicTransparency)}>
                            {humanize(a.publicTransparency)} transparency
                          </Badge>
                          <Badge tone={workforceTone(a.workforceMechanism)}>
                            {humanize(a.workforceMechanism)} workforce
                          </Badge>
                        </div>
                      </div>
                      <div>
                        <FieldLabel>Risk note</FieldLabel>
                        <p className="mt-2 text-sm leading-6 text-zinc-700">
                          {a.riskNote}
                        </p>
                      </div>
                      <div>
                        <FieldLabel>Watch points</FieldLabel>
                        <TextList items={a.watchPoints} />
                      </div>
                      <div>
                        <FieldLabel>
                          What would change this assessment
                        </FieldLabel>
                        <TextList items={a.whatWouldChangeAssessment} />
                      </div>
                    </div>
                    <div className="space-y-6">
                      {a.counterargument && (
                        <div>
                          <FieldLabel>Counterargument</FieldLabel>
                          <p className="mt-2 text-sm leading-6 text-zinc-700">
                            {a.counterargument}
                          </p>
                        </div>
                      )}
                      {a.whatRemainsUnclear && (
                        <div>
                          <FieldLabel>What remains unclear</FieldLabel>
                          <TextList items={a.whatRemainsUnclear} />
                        </div>
                      )}
                      {a.claimIds.length > 0 && (
                        <div>
                          <FieldLabel>Key claims</FieldLabel>
                          <ul className="mt-3 space-y-3">
                            {a.claimIds.map((cid) => {
                              const c = claimById(cid);
                              if (!c) return null;
                              return (
                                <li
                                  key={cid}
                                  className="border-l-2 border-zinc-200 pl-3"
                                >
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <Badge
                                      tone={evidenceTone(c.evidenceStatus)}
                                      size="xs"
                                    >
                                      {humanize(c.evidenceStatus)}
                                    </Badge>
                                    <Badge tone="subtle" size="xs">
                                      {c.claimType}
                                    </Badge>
                                    <Badge
                                      tone={confidenceTone(c.confidence)}
                                      size="xs"
                                    >
                                      {c.confidence}
                                    </Badge>
                                  </div>
                                  <p className="mt-2 text-sm leading-6 text-zinc-700">
                                    {c.text}
                                  </p>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}
                      {a.sourceIds.length > 0 && (
                        <div>
                          <FieldLabel>Sources ({a.sourceIds.length})</FieldLabel>
                          <ul className="mt-3 space-y-3">
                            {a.sourceIds.map((sid) => {
                              const s = sourceById(sid);
                              if (!s) return null;
                              return (
                                <li key={sid} className="text-sm leading-5">
                                  <a
                                    href={s.url}
                                    className="text-zinc-800 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-700"
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    {s.title}
                                  </a>
                                  <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-500">
                                    <span>{s.publisher}</span>
                                    <Badge tone="subtle" size="xs">
                                      {humanize(s.sourceType)}
                                    </Badge>
                                    <Badge
                                      tone={confidenceTone(s.confidence)}
                                      size="xs"
                                    >
                                      {s.confidence}
                                    </Badge>
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      <section id="chain" className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="03 Mine-to-magnet chain"
            title="The nine stages between ore and a finished magnet."
            lede="Risk badges are derived from the transferability of the capabilities each stage depends on. Low-transferability capabilities raise stage risk because they are hard to reconstruct outside the plants that already run them."
          />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stagesOrdered.map((stage) => {
              const stageRisk = stageRiskFromCapabilities(stage.id);
              const linkedCaps = capabilities
                .filter((c) => c.stageIds.includes(stage.id))
                .slice(0, 2);
              return (
                <li
                  key={stage.id}
                  className="flex flex-col gap-4 border border-zinc-200 bg-white p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                      Stage {String(stage.order).padStart(2, "0")}
                    </div>
                    <Badge tone={riskTone(stageRisk as RiskLevel)} size="xs">
                      {stageRisk} risk
                    </Badge>
                  </div>
                  <h3 className="text-lg font-medium tracking-tight text-zinc-900">
                    {stage.name}
                  </h3>
                  <p className="text-sm leading-6 text-zinc-600">
                    {stage.description}
                  </p>
                  <div className="border-t border-zinc-100 pt-4">
                    <FieldLabel>Key output</FieldLabel>
                    <p className="mt-1.5 text-sm text-zinc-700">
                      {stage.keyOutputs[0]}
                    </p>
                  </div>
                  {linkedCaps.length > 0 && (
                    <div>
                      <FieldLabel>Capabilities</FieldLabel>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {linkedCaps.map((c) => (
                          <Badge key={c.id} tone="subtle" size="xs">
                            {c.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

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
                  <Badge
                    tone={transferabilityTone(c.transferability)}
                    size="xs"
                  >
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

      <section id="talent" className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="05 Talent and tacit know-how"
            title="Headcount is not the right unit."
            lede="A working plant runs on layered capability: an education pipeline at the bottom, experienced operators and process engineers in the middle, and commissioning and qualification judgment at the top. Each layer fails differently."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {talentDimensions.map((t) => (
              <div key={t.title} className="flex flex-col gap-3 bg-white p-6">
                <h3 className="text-base font-medium tracking-tight text-zinc-900">
                  {t.title}
                </h3>
                <p className="text-sm leading-6 text-zinc-600">{t.body}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
                  {t.roleIds.map((rid) => {
                    const r = roleById(rid);
                    return r ? (
                      <Badge key={rid} tone="subtle" size="xs">
                        {r.title}
                      </Badge>
                    ) : null;
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="roles" className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="06 Role bottlenecks"
            title="Where the talent constraint actually binds."
            lede="Severity is a qualitative judgment, not a score. The evidence basis grid shows which kinds of evidence support each judgment: labor-market data, project case studies, expert consensus, and the concentration of capability inside China."
          />
          <div className="mt-12 space-y-12">
            {severityGroups.map((group) => {
              const rolesInGroup = roles.filter(
                (r) => r.severity === group.severity
              );
              if (rolesInGroup.length === 0) return null;
              return (
                <div key={group.severity}>
                  <div className="flex items-baseline gap-3 border-b border-zinc-200 pb-3">
                    <h3 className="text-lg font-medium tracking-tight text-zinc-900">
                      {group.label}
                    </h3>
                    <Badge tone={group.tone} size="xs">
                      {humanize(group.severity)}
                    </Badge>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                      {rolesInGroup.length} role
                      {rolesInGroup.length === 1 ? "" : "s"}
                    </span>
                  </div>
                  <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {rolesInGroup.map((r) => (
                      <article
                        key={r.id}
                        className="flex flex-col gap-4 border border-zinc-200 bg-white p-6"
                      >
                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                            {humanize(r.roleFamily)}
                          </div>
                          <h4 className="mt-1.5 text-base font-medium tracking-tight text-zinc-900">
                            {r.title}
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {r.stageIds.map((sid) => {
                            const s = stageById(sid);
                            return s ? (
                              <Badge key={sid} tone="neutral" size="xs">
                                {s.name}
                              </Badge>
                            ) : null;
                          })}
                        </div>
                        <div>
                          <FieldLabel>Rationale</FieldLabel>
                          <p className="mt-1.5 text-sm leading-6 text-zinc-700">
                            {r.rationale}
                          </p>
                        </div>
                        <div>
                          <FieldLabel>Uncertainty</FieldLabel>
                          <p className="mt-1.5 text-sm leading-6 text-zinc-600">
                            {r.uncertainty}
                          </p>
                        </div>
                        <div className="mt-auto border-t border-zinc-100 pt-4">
                          <FieldLabel>Evidence basis</FieldLabel>
                          <dl className="mt-3 grid grid-cols-1 gap-y-2 text-xs sm:grid-cols-2 sm:gap-x-4">
                            <div className="flex items-center justify-between gap-3">
                              <dt className="text-zinc-500">Labor data</dt>
                              <dd className="flex items-center gap-1.5 text-zinc-700">
                                <StrengthDots
                                  s={r.evidenceBasis.laborMarketData}
                                />
                                <span className="font-mono text-[10px] uppercase tracking-wider">
                                  {r.evidenceBasis.laborMarketData}
                                </span>
                              </dd>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                              <dt className="text-zinc-500">Project</dt>
                              <dd className="flex items-center gap-1.5 text-zinc-700">
                                <StrengthDots
                                  s={r.evidenceBasis.projectEvidence}
                                />
                                <span className="font-mono text-[10px] uppercase tracking-wider">
                                  {r.evidenceBasis.projectEvidence}
                                </span>
                              </dd>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                              <dt className="text-zinc-500">Expert</dt>
                              <dd className="flex items-center gap-1.5 text-zinc-700">
                                <StrengthDots
                                  s={r.evidenceBasis.expertConsensus}
                                />
                                <span className="font-mono text-[10px] uppercase tracking-wider">
                                  {r.evidenceBasis.expertConsensus}
                                </span>
                              </dd>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                              <dt className="text-zinc-500">China conc.</dt>
                              <dd className="flex items-center gap-1.5 text-zinc-700">
                                <StrengthDots
                                  s={r.evidenceBasis.chinaConcentrationEvidence}
                                />
                                <span className="font-mono text-[10px] uppercase tracking-wider">
                                  {r.evidenceBasis.chinaConcentrationEvidence}
                                </span>
                              </dd>
                            </div>
                          </dl>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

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
          <SectionHeader
            eyebrow="08 Update log"
            title="What changed and when."
          />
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
