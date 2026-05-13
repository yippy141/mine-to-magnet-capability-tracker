import { Badge } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { SectionHeader } from "@/components/SectionHeader";
import {
  humanize,
  type EvidenceStrength,
} from "@/components/tones";
import { roles } from "@/data/critical-minerals/roles";
import {
  roleById,
  severityGroups,
  stageById,
  talentDimensions,
} from "./helpers";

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

export function TalentLayer() {
  return (
    <>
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
                (r) => r.severity === group.severity,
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
    </>
  );
}
