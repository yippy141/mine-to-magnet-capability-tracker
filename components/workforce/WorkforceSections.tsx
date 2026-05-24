import { Badge, type BadgeTone } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { SectionHeader } from "@/components/SectionHeader";
import {
  humanize,
  type EvidenceStrength,
  type RiskLevel,
} from "@/components/tones";
import { roles } from "@/data/critical-minerals/roles";
import { supplyChainStages } from "@/data/critical-minerals/supply-chain-stages";

const roleById = (id: string) => roles.find((r) => r.id === id);
const stageById = (id: string) => supplyChainStages.find((s) => s.id === id);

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

const severityGroups: { label: string; severity: RiskLevel; tone: BadgeTone }[] =
  [
    { label: "Very high severity", severity: "very-high", tone: "critical" },
    { label: "High severity", severity: "high", tone: "warning" },
    { label: "Medium severity", severity: "medium", tone: "caution" },
    { label: "Lower severity", severity: "low", tone: "positive" },
  ];

function StrengthDots({ s }: { s: EvidenceStrength }) {
  const filled = s === "strong" ? 3 : s === "partial" ? 2 : 1;
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={s}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={
            "h-1.5 w-1.5 rounded-full " +
            (i < filled ? "bg-foreground" : "bg-hairline")
          }
        />
      ))}
    </span>
  );
}

export function TalentKnowHowSection({
  sectionNumber = "05",
}: {
  sectionNumber?: string;
}) {
  return (
    <section id="talent" className="border-b border-hairline bg-paper-deep">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <SectionHeader
          eyebrow={`${sectionNumber} Talent and tacit know-how`}
          title="Headcount is not the right unit."
          lede="A working plant runs on layered capability: an education pipeline at the bottom, experienced operators and process engineers in the middle, and commissioning and qualification judgment at the top. Each layer fails differently."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {talentDimensions.map((t) => (
            <div key={t.title} className="flex flex-col gap-3 bg-surface p-6">
              <h3 className="text-base font-medium tracking-tight text-foreground">
                {t.title}
              </h3>
              <p className="text-sm leading-6 text-ink-soft">{t.body}</p>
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
  );
}

export function RoleBottlenecksSection({
  sectionNumber = "06",
}: {
  sectionNumber?: string;
}) {
  return (
    <section id="roles" className="border-b border-hairline bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <SectionHeader
          eyebrow={`${sectionNumber} Role bottlenecks`}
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
                <div className="flex items-baseline gap-3 border-b border-hairline pb-3">
                  <h3 className="text-lg font-medium tracking-tight text-foreground">
                    {group.label}
                  </h3>
                  <Badge tone={group.tone} size="xs">
                    {humanize(group.severity)}
                  </Badge>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {rolesInGroup.length} role
                    {rolesInGroup.length === 1 ? "" : "s"}
                  </span>
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {rolesInGroup.map((r) => (
                    <article
                      key={r.id}
                      className="flex flex-col gap-4 border border-hairline bg-surface p-6"
                    >
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                          {humanize(r.roleFamily)}
                        </div>
                        <h4 className="mt-1.5 text-base font-medium tracking-tight text-foreground">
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
                        <p className="mt-1.5 text-sm leading-6 text-ink-soft">
                          {r.rationale}
                        </p>
                      </div>
                      <div>
                        <FieldLabel>Uncertainty</FieldLabel>
                        <p className="mt-1.5 text-sm leading-6 text-ink-soft">
                          {r.uncertainty}
                        </p>
                      </div>
                      <div className="mt-auto border-t border-hairline pt-4">
                        <FieldLabel>Evidence basis</FieldLabel>
                        <dl className="mt-3 grid grid-cols-1 gap-y-2 text-xs sm:grid-cols-2 sm:gap-x-4">
                          <div className="flex items-center justify-between gap-3">
                            <dt className="text-muted-foreground">Labor data</dt>
                            <dd className="flex items-center gap-1.5 text-ink-soft">
                              <StrengthDots s={r.evidenceBasis.laborMarketData} />
                              <span className="font-mono text-[10px] uppercase tracking-wider">
                                {r.evidenceBasis.laborMarketData}
                              </span>
                            </dd>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <dt className="text-muted-foreground">Project</dt>
                            <dd className="flex items-center gap-1.5 text-ink-soft">
                              <StrengthDots s={r.evidenceBasis.projectEvidence} />
                              <span className="font-mono text-[10px] uppercase tracking-wider">
                                {r.evidenceBasis.projectEvidence}
                              </span>
                            </dd>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <dt className="text-muted-foreground">Expert</dt>
                            <dd className="flex items-center gap-1.5 text-ink-soft">
                              <StrengthDots s={r.evidenceBasis.expertConsensus} />
                              <span className="font-mono text-[10px] uppercase tracking-wider">
                                {r.evidenceBasis.expertConsensus}
                              </span>
                            </dd>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <dt className="text-muted-foreground">China conc.</dt>
                            <dd className="flex items-center gap-1.5 text-ink-soft">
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
  );
}
