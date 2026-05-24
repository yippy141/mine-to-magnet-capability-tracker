import { Badge, type BadgeTone } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { SectionHeader } from "@/components/SectionHeader";
import {
  confidenceTone,
  evidenceTone,
  humanize,
  operatingEvidenceTone,
  riskTone,
  workforceTone,
} from "@/components/tones";
import { assessments } from "@/data/critical-minerals/assessments";
import { capabilities } from "@/data/critical-minerals/capabilities";
import { claims } from "@/data/critical-minerals/claims";
import { initiatives } from "@/data/critical-minerals/initiatives";
import { sources } from "@/data/critical-minerals/sources";
import { supplyChainStages } from "@/data/critical-minerals/supply-chain-stages";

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

const stageById = (id: string) => supplyChainStages.find((s) => s.id === id);
const sourceById = (id: string) => sources.find((s) => s.id === id);
const claimById = (id: string) => claims.find((c) => c.id === id);
const initiativeById = (id: string) => initiatives.find((i) => i.id === id);
const capabilityById = (id: string) => capabilities.find((c) => c.id === id);

function Caret({ className = "" }: { className?: string }) {
  return (
    <svg
      className={
        "h-4 w-4 flex-none text-muted-foreground transition-transform group-open:rotate-90 " +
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
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </span>
      <Badge tone={tone}>{children}</Badge>
    </div>
  );
}

function TextList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-soft">
      {items.map((item) => (
        <li key={item} className="border-l-2 border-hairline pl-3">
          {item}
        </li>
      ))}
    </ul>
  );
}

function transparencyTone(level: "high" | "medium" | "low"): BadgeTone {
  if (level === "high") return "positive";
  if (level === "medium") return "caution";
  return "warning";
}

export function PolicyCapabilityMatrix({
  sectionNumber = "02",
}: {
  sectionNumber?: string;
}) {
  return (
    <section id="matrix" className="border-b border-hairline bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <SectionHeader
          eyebrow={`${sectionNumber} Policy-to-capability matrix`}
          title="What each initiative claims, and the capabilities it would need to deliver."
          lede="Each row pairs an announced instrument with the capability diagnosis, evidence to monitor, workforce mechanism, and public evidence now available. Tap a row to expand."
        />
        <div className="mt-12 border-t border-hairline">
          {orderedAssessments.map((a) => {
            const init = initiativeById(a.initiativeId);
            if (!init) return null;
            const displayedStages = a.stageIds.slice(0, 3);
            return (
              <details key={a.id} className="group border-b border-hairline">
                <summary className="relative cursor-pointer px-1 py-7 hover:bg-paper-deep/60">
                  <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(420px,1fr)] lg:items-start">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 max-w-2xl">
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                          {humanize(init.category)}
                        </div>
                        <div className="mt-1.5 text-lg font-medium tracking-tight text-foreground">
                          {init.name}
                        </div>
                        <p className="mt-3 text-sm leading-6 text-ink-soft">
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
                      <p className="mt-2 text-sm leading-6 text-ink-soft">
                        {init.summary}
                      </p>
                      <p className="mt-3 text-sm leading-6 text-ink-soft">
                        <span className="font-medium text-foreground">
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
                        <Badge tone={operatingEvidenceTone(a.operatingEvidence)}>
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
                      <p className="mt-2 text-sm leading-6 text-ink-soft">
                        {a.riskNote}
                      </p>
                    </div>
                    <div>
                      <FieldLabel>Watch points</FieldLabel>
                      <TextList items={a.watchPoints} />
                    </div>
                    <div>
                      <FieldLabel>What would change this assessment</FieldLabel>
                      <TextList items={a.whatWouldChangeAssessment} />
                    </div>
                  </div>
                  <div className="space-y-6">
                    {a.counterargument && (
                      <div>
                        <FieldLabel>Counterargument</FieldLabel>
                        <p className="mt-2 text-sm leading-6 text-ink-soft">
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
                                className="border-l-2 border-hairline pl-3"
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
                                <p className="mt-2 text-sm leading-6 text-ink-soft">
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
                                  className="text-foreground underline decoration-hairline-strong underline-offset-2 hover:decoration-foreground"
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  {s.title}
                                </a>
                                <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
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
  );
}
