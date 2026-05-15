import type { ReactNode } from "react";
import { Badge } from "@/components/Badge";
import { SectionHeader } from "@/components/SectionHeader";
import {
  confidenceTone,
  evidenceTone,
  humanize,
  operatingEvidenceTone,
  riskTone,
  workforceTone,
} from "@/components/tones";
import {
  capabilityById,
  claimById,
  initiativeById,
  orderedAssessments,
  sourceById,
  stageById,
  transparencyTone,
} from "./helpers";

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

function DrawerSection({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-5">
      <h3 className="border-b border-zinc-200 pb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
        {label}
      </h3>
      {children}
    </section>
  );
}

function DrawerField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">
        {label}
      </p>
      <div className="mt-2 text-sm leading-6 text-zinc-700">{children}</div>
    </div>
  );
}

export function PolicyCapabilityMatrix() {
  return (
    <section id="matrix" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <SectionHeader
          eyebrow="Policy-to-capability matrix"
          title="What each initiative claims, and the capabilities it would need to deliver."
          lede="Each row pairs an announced instrument with the capability diagnosis and the public evidence now available. Tap a row to expand."
        />
        <div className="mt-12 border-t border-zinc-200">
          {orderedAssessments.map((a) => {
            const init = initiativeById(a.initiativeId);
            if (!init) return null;
            return (
              <details key={a.id} className="group border-b border-zinc-200">
                <summary className="cursor-pointer px-1 py-6 hover:bg-zinc-50/60">
                  <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
                    <div className="min-w-0">
                      <h3 className="text-lg font-medium tracking-tight text-zinc-900">
                        {init.name}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-700">
                        {a.diagnosis}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge tone={riskTone(a.riskLevel)}>
                        {humanize(a.riskLevel)} risk
                      </Badge>
                      <Badge tone={workforceTone(a.workforceMechanism)}>
                        {humanize(a.workforceMechanism)} workforce
                      </Badge>
                      <Caret />
                    </div>
                  </div>
                </summary>

                <div className="grid gap-10 px-1 pb-10 pt-2 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-12">
                  <DrawerSection label="Readout">
                    <DrawerField label="Category">
                      <span className="inline-flex">
                        <Badge tone="subtle" size="xs">
                          {humanize(init.category)}
                        </Badge>
                      </span>
                    </DrawerField>
                    <DrawerField label="Summary">{init.summary}</DrawerField>
                    <DrawerField label="Instrument">
                      <Badge tone="neutral" size="xs">
                        {humanize(a.announcedInstrument)}
                      </Badge>
                    </DrawerField>
                    <DrawerField label="Claimed outcome">
                      {a.claimedOutcome}
                    </DrawerField>
                    <DrawerField label="Required capabilities">
                      <div className="flex flex-wrap gap-1.5">
                        {a.requiredCapabilityIds.map((cid) => {
                          const c = capabilityById(cid);
                          return c ? (
                            <Badge key={cid} tone="subtle" size="xs">
                              {c.name}
                            </Badge>
                          ) : null;
                        })}
                      </div>
                    </DrawerField>
                    <DrawerField label="Supply-chain stages">
                      <div className="flex flex-wrap gap-1.5">
                        {a.stageIds.map((sid) => {
                          const s = stageById(sid);
                          return s ? (
                            <Badge key={sid} tone="subtle" size="xs">
                              {s.name}
                            </Badge>
                          ) : null;
                        })}
                      </div>
                    </DrawerField>
                    {a.counterargument && (
                      <DrawerField label="Counterargument">
                        {a.counterargument}
                      </DrawerField>
                    )}
                  </DrawerSection>

                  <DrawerSection label="Evidence">
                    <DrawerField label="Implementation evidence">
                      <Badge tone={operatingEvidenceTone(a.operatingEvidence)} size="xs">
                        {humanize(a.operatingEvidence)}
                      </Badge>
                    </DrawerField>
                    <DrawerField label="Public transparency">
                      <Badge tone={transparencyTone(a.publicTransparency)} size="xs">
                        {humanize(a.publicTransparency)}
                      </Badge>
                    </DrawerField>
                    <DrawerField label="Confidence">
                      <Badge tone={confidenceTone(a.confidence)} size="xs">
                        {a.confidence}
                      </Badge>
                    </DrawerField>
                    <DrawerField label="Risk note">{a.riskNote}</DrawerField>
                    {a.whatRemainsUnclear && a.whatRemainsUnclear.length > 0 && (
                      <DrawerField label="What remains unclear">
                        <TextList items={a.whatRemainsUnclear} />
                      </DrawerField>
                    )}
                  </DrawerSection>

                  <DrawerSection label="Watch next">
                    <DrawerField label="Watch points">
                      <TextList items={a.watchPoints} />
                    </DrawerField>
                    <DrawerField label="What would change this assessment">
                      <TextList items={a.whatWouldChangeAssessment} />
                    </DrawerField>
                  </DrawerSection>

                  <DrawerSection label={`Sources (${a.sourceIds.length})`}>
                    {a.claimIds.length > 0 && (
                      <DrawerField label="Key claims">
                        <ul className="space-y-3">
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
                                  <Badge
                                    tone={confidenceTone(c.confidence)}
                                    size="xs"
                                  >
                                    {c.confidence}
                                  </Badge>
                                </div>
                                <p className="mt-2 leading-6">{c.text}</p>
                              </li>
                            );
                          })}
                        </ul>
                      </DrawerField>
                    )}
                    {a.sourceIds.length > 0 && (
                      <DrawerField label="Source list">
                        <ul className="space-y-3">
                          {a.sourceIds.map((sid) => {
                            const s = sourceById(sid);
                            if (!s) return null;
                            return (
                              <li key={sid} className="leading-5">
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
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      </DrawerField>
                    )}
                  </DrawerSection>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
