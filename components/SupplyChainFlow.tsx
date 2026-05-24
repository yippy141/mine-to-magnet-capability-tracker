import { SupplyChainPopover } from "@/components/SupplyChainPopover";
import { capabilities } from "@/data/critical-minerals/capabilities";
import { roles } from "@/data/critical-minerals/roles";
import { supplyChainStages } from "@/data/critical-minerals/supply-chain-stages";

type Risk = "low" | "medium" | "high";
type Severity = "low" | "medium" | "high" | "very-high";

const stagesOrdered = [...supplyChainStages].sort((a, b) => a.order - b.order);

function stageRisk(stageId: string): Risk {
  const linked = capabilities.filter((c) => c.stageIds.includes(stageId));
  if (linked.some((c) => c.transferability === "low")) return "high";
  if (linked.some((c) => c.transferability === "medium")) return "medium";
  return "low";
}

const SEVERITY_ORDER: Record<Severity, number> = {
  low: 1,
  medium: 2,
  high: 3,
  "very-high": 4,
};

function stageMaxRoleSeverity(stageId: string): Severity | null {
  const linked = roles.filter((r) => r.stageIds.includes(stageId));
  if (linked.length === 0) return null;
  return linked.reduce<Severity>(
    (max, r) =>
      SEVERITY_ORDER[r.severity] > SEVERITY_ORDER[max] ? r.severity : max,
    "low",
  );
}

const severityBarHeight: Record<Severity, number> = {
  low: 6,
  medium: 10,
  high: 14,
  "very-high": 20,
};

const severityLabel: Record<Severity, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  "very-high": "Very high",
};

const riskColor: Record<Risk, string> = {
  high: "var(--color-accent)",
  medium: "#b08322",
  low: "var(--color-muted-foreground)",
};

const riskLabel: Record<Risk, string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

type StageView = {
  id: string;
  order: number;
  name: string;
  description: string;
  capabilityCount: number;
  risk: Risk;
  severity: Severity | null;
  roleCount: number;
};

const stageViews: StageView[] = stagesOrdered.map((stage) => {
  const stageCapabilities = capabilities.filter((c) =>
    c.stageIds.includes(stage.id),
  );
  const stageRoles = roles.filter((r) => r.stageIds.includes(stage.id));
  return {
    id: stage.id,
    order: stage.order,
    name: stage.name,
    description: stage.description,
    capabilityCount: stageCapabilities.length,
    risk: stageRisk(stage.id),
    severity: stageMaxRoleSeverity(stage.id),
    roleCount: stageRoles.length,
  };
});

const VIEW_W = 1200;
const VIEW_H = 230;
const MARGIN_X = 60;
const SPINE_Y = 115;
const STAGE_COUNT = stageViews.length;
const STAGE_STEP =
  STAGE_COUNT > 1 ? (VIEW_W - MARGIN_X * 2) / (STAGE_COUNT - 1) : 0;

function stageX(i: number) {
  return MARGIN_X + i * STAGE_STEP;
}

export function SupplyChainFlow() {
  return (
    <section
      id="chain-flow"
      className="relative border-b border-hairline bg-surface"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            01 Mine-to-magnet flow
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Nine stages, with risk and workforce severity inline.
          </h2>
          <p className="mt-5 text-base leading-7 text-ink-soft sm:text-lg">
            Each node is colored by stage risk derived from the transferability
            of linked capabilities. The vertical bar below each node encodes
            the maximum severity of role bottlenecks at that stage.
          </p>
        </div>

        <div className="relative mt-12">
          <svg
            role="img"
            aria-label="Mine-to-magnet supply chain flow, nine stages on a horizontal spine."
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="hidden h-auto w-full md:block"
          >
            <title>Mine-to-magnet supply chain flow</title>
            <line
              x1={MARGIN_X}
              y1={SPINE_Y}
              x2={VIEW_W - MARGIN_X}
              y2={SPINE_Y}
              stroke="var(--color-hairline-strong)"
              strokeWidth={1}
            />
            {stageViews.map((stage, i) => {
              const cx = stageX(i);
              const bar = stage.severity
                ? severityBarHeight[stage.severity]
                : 0;
              return (
                <g
                  key={stage.id}
                  data-stage-id={stage.id}
                  tabIndex={0}
                  focusable="true"
                  className="outline-none focus-visible:[&_circle]:stroke-[var(--color-accent)] focus-visible:[&_circle]:stroke-[2.5]"
                >
                  <text
                    x={cx}
                    y={70}
                    textAnchor="middle"
                    className="fill-[var(--color-muted-foreground)] font-mono"
                    fontSize="10"
                    letterSpacing="2"
                  >
                    {stage.capabilityCount} CAP
                  </text>
                  <circle
                    cx={cx}
                    cy={SPINE_Y}
                    r={9}
                    fill={riskColor[stage.risk]}
                  />
                  {bar > 0 && (
                    <rect
                      x={cx - 2}
                      y={SPINE_Y + 14}
                      width={4}
                      height={bar}
                      fill="var(--color-accent)"
                    />
                  )}
                  <text
                    x={cx}
                    y={SPINE_Y + 50}
                    textAnchor="middle"
                    className="fill-[var(--color-muted-foreground)] font-mono"
                    fontSize="10"
                    letterSpacing="2"
                  >
                    {String(stage.order).padStart(2, "0")}
                  </text>
                  <text
                    x={cx}
                    y={SPINE_Y + 70}
                    textAnchor="middle"
                    className="fill-[var(--color-foreground)]"
                    fontSize="12"
                    fontWeight={500}
                  >
                    {wrapShort(stage.name)[0]}
                  </text>
                  <text
                    x={cx}
                    y={SPINE_Y + 86}
                    textAnchor="middle"
                    className="fill-[var(--color-foreground)]"
                    fontSize="12"
                    fontWeight={500}
                  >
                    {wrapShort(stage.name)[1] ?? ""}
                  </text>
                  <rect
                    x={cx - STAGE_STEP / 2 + 6}
                    y={45}
                    width={STAGE_STEP - 12}
                    height={170}
                    fill="transparent"
                    pointerEvents="all"
                  />
                </g>
              );
            })}
          </svg>

          <ol className="grid gap-3 md:hidden">
            {stageViews.map((stage) => {
              const bar = stage.severity
                ? severityBarHeight[stage.severity]
                : 0;
              return (
                <li
                  key={stage.id}
                  data-stage-id={stage.id}
                  tabIndex={0}
                  className="flex items-start gap-4 border border-hairline bg-surface p-4 outline-none focus-visible:border-hairline-strong"
                >
                  <div className="flex w-12 flex-none flex-col items-center pt-1">
                    <span
                      className="block h-3 w-3 rounded-full"
                      style={{ backgroundColor: riskColor[stage.risk] }}
                      aria-hidden="true"
                    />
                    {bar > 0 && (
                      <span
                        className="mt-1 block w-1 bg-accent"
                        style={{ height: `${bar}px` }}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                      Stage {String(stage.order).padStart(2, "0")} &middot;{" "}
                      {riskLabel[stage.risk]} risk
                    </div>
                    <h3 className="mt-1 text-base font-medium tracking-tight text-foreground">
                      {stage.name}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {stage.capabilityCount} capabilities &middot;{" "}
                      {stage.severity
                        ? `${severityLabel[stage.severity]} role severity`
                        : "No mapped roles"}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          <SupplyChainPopover />
        </div>

        <Legend />

        <details className="mt-10 border-t border-hairline pt-6">
          <summary className="cursor-pointer font-mono text-[11px] uppercase tracking-[0.22em] text-foreground">
            Read as a table
          </summary>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-hairline text-left">
                  <th className="py-3 pr-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Stage
                  </th>
                  <th className="py-3 pr-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Name
                  </th>
                  <th className="py-3 pr-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Stage risk
                  </th>
                  <th className="py-3 pr-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Max role severity
                  </th>
                  <th className="py-3 pr-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Capabilities
                  </th>
                  <th className="py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Roles
                  </th>
                </tr>
              </thead>
              <tbody>
                {stageViews.map((stage) => (
                  <tr
                    key={stage.id}
                    className="border-b border-hairline align-top"
                  >
                    <td className="py-3 pr-4 font-mono text-xs text-muted-foreground">
                      {String(stage.order).padStart(2, "0")}
                    </td>
                    <td className="py-3 pr-4 text-foreground">{stage.name}</td>
                    <td className="py-3 pr-4 text-ink-soft">
                      {riskLabel[stage.risk]}
                    </td>
                    <td className="py-3 pr-4 text-ink-soft">
                      {stage.severity ? severityLabel[stage.severity] : "—"}
                    </td>
                    <td className="py-3 pr-4 text-ink-soft tabular-nums">
                      {stage.capabilityCount}
                    </td>
                    <td className="py-3 text-ink-soft tabular-nums">
                      {stage.roleCount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}

function Legend() {
  return (
    <div className="mt-10 grid gap-6 border-t border-hairline pt-6 sm:grid-cols-2">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          Stage risk
        </div>
        <ul className="mt-3 space-y-2 text-sm leading-5 text-ink-soft">
          {(["high", "medium", "low"] as Risk[]).map((r) => (
            <li key={r} className="flex items-center gap-2">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: riskColor[r] }}
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {riskLabel[r]}
              </span>
              <span>
                {r === "high" &&
                  "At least one low-transferability capability."}
                {r === "medium" &&
                  "Medium-transferability capabilities, no low-transferability capability."}
                {r === "low" &&
                  "Only high-transferability capabilities, or no linked capability."}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          Role-bottleneck severity (bar height)
        </div>
        <ul className="mt-3 space-y-2 text-sm leading-5 text-ink-soft">
          {(["very-high", "high", "medium", "low"] as Severity[]).map((s) => (
            <li key={s} className="flex items-center gap-3">
              <span
                className="inline-block w-1 bg-accent"
                style={{ height: `${severityBarHeight[s]}px` }}
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {severityLabel[s]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function wrapShort(name: string): [string, string?] {
  if (name.length <= 14) return [name];
  const words = name.split(/\s+/);
  if (words.length === 1) return [name];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}
