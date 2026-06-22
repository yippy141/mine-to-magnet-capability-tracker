import type { RareEarthProject } from "@/data/critical-minerals/projects";

type CoverageState = "covered" | "absent";

export type GridColumn = {
  id: string;
  label: string;
  stageIds: string[];
};

export const projectStageColumns: GridColumn[] = [
  { id: "mining", label: "Mining", stageIds: ["stage-mining"] },
  {
    id: "concentrate",
    label: "Concentrate",
    stageIds: ["stage-beneficiation", "stage-cracking-leaching"],
  },
  {
    id: "separation",
    label: "Separation",
    stageIds: ["stage-separation-oxides"],
  },
  {
    id: "metals-alloys",
    label: "Metals/Alloys",
    stageIds: ["stage-metals-alloys", "stage-powder-production"],
  },
  {
    id: "magnets",
    label: "Magnets",
    stageIds: ["stage-sintered-magnets", "stage-component-integration"],
  },
  {
    id: "recycling",
    label: "Recycling",
    stageIds: ["stage-recycling"],
  },
];

function humanizeEvidence(evidence: RareEarthProject["operatingEvidence"]) {
  return evidence.replace(/-/g, " ");
}

function coverageState(
  project: RareEarthProject,
  column: GridColumn,
): CoverageState {
  const present = column.stageIds.some((stageId) =>
    project.stageIds.includes(stageId),
  );
  return present ? "covered" : "absent";
}

const coverageStateLabel: Record<CoverageState, string> = {
  covered: "Included in project scope",
  absent: "Not included in project scope",
};

const coverageStateShort: Record<CoverageState, string> = {
  covered: "Yes",
  absent: "—",
};

const coverageStyle: Record<
  CoverageState,
  { background: string; border: string; text: string }
> = {
  covered: {
    background: "var(--color-paper-deep)",
    border: "var(--color-hairline-strong)",
    text: "var(--color-foreground)",
  },
  absent: {
    background: "transparent",
    border: "var(--color-hairline)",
    text: "var(--color-muted-foreground)",
  },
};

type Props = {
  projects: RareEarthProject[];
};

export function ProjectStageGrid({ projects }: Props) {
  return (
    <div>
      <div className="overflow-x-auto rounded-sm border border-hairline bg-surface">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-hairline text-left">
              <th
                scope="col"
                className="sticky left-0 z-10 bg-surface px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
              >
                Project
              </th>
              {projectStageColumns.map((column) => (
                <th
                  key={column.id}
                  scope="col"
                  className="px-3 py-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-foreground"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => {
              const projectEvidence = humanizeEvidence(project.operatingEvidence);
              return (
                <tr
                  key={project.id}
                  className="border-b border-hairline last:border-b-0"
                >
                  <th
                    scope="row"
                    className="sticky left-0 z-10 bg-surface px-4 py-3 text-left align-middle"
                  >
                    <span className="block text-sm font-medium text-foreground">
                      {project.name}
                    </span>
                    <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      {project.company}
                    </span>
                    <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                      Project-wide evidence: {projectEvidence}
                    </span>
                  </th>
                  {projectStageColumns.map((column) => {
                    const state = coverageState(project, column);
                    const style = coverageStyle[state];
                    return (
                      <td key={column.id} className="px-3 py-3 text-center">
                        <span
                          className="inline-flex h-6 min-w-[40px] items-center justify-center rounded-sm font-mono text-[10px] uppercase tracking-[0.18em]"
                          style={{
                            backgroundColor: style.background,
                            border: `1px solid ${style.border}`,
                            color: style.text,
                          }}
                          aria-label={coverageStateLabel[state]}
                        >
                          {coverageStateShort[state]}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Legend />
    </div>
  );
}

function Legend() {
  const legendItems: {
    key: string;
    marker: string;
    label: string;
    state?: CoverageState;
  }[] = [
    {
      key: "covered",
      marker: "Yes",
      label: "Included in project scope. This is not stage-level operating evidence.",
      state: "covered",
    },
    {
      key: "absent",
      marker: "—",
      label: "Not included in project scope.",
      state: "absent",
    },
    {
      key: "project-wide-evidence",
      marker: "Evidence",
      label: "Project-wide evidence is labeled in the project row.",
    },
  ];

  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-3">
      {legendItems.map((item) => {
        const style = item.state ? coverageStyle[item.state] : null;
        return (
          <div key={item.key} className="flex items-center gap-3">
            <span
              className="inline-flex h-5 min-w-[36px] items-center justify-center rounded-sm font-mono text-[10px] uppercase tracking-[0.18em]"
              style={{
                backgroundColor: style?.background ?? "transparent",
                border: `1px solid ${style?.border ?? "var(--color-hairline)"}`,
                color: style?.text ?? "var(--color-ink-soft)",
              }}
              aria-hidden="true"
            >
              {item.marker}
            </span>
            <span className="text-xs text-ink-soft">{item.label}</span>
          </div>
        );
      })}
    </div>
  );
}
