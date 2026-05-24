import type {
  ProjectOperatingEvidence,
  RareEarthProject,
} from "@/data/critical-minerals/projects";

type CellState = "operating" | "commissioning" | "announced" | "absent";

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

// Cell state is derived from two project-level fields:
// 1. stageIds — whether the column's stages appear at all in the project's scope.
// 2. operatingEvidence — the project-level status applied uniformly to every present column.
//
// "mixed" is treated as Operating because projects with that label (MP, Lynas)
// have at least one operating stage today. This loses per-stage nuance — flagged in the
// homepage and /projects copy so the derivation is not silent.
function evidenceToCellState(evidence: ProjectOperatingEvidence): CellState {
  switch (evidence) {
    case "operating":
    case "commercial-production":
    case "mixed":
      return "operating";
    case "commissioning":
    case "construction":
      return "commissioning";
    case "announced":
      return "announced";
  }
}

function cellState(
  project: RareEarthProject,
  column: GridColumn,
): CellState {
  const present = column.stageIds.some((stageId) =>
    project.stageIds.includes(stageId),
  );
  if (!present) return "absent";
  return evidenceToCellState(project.operatingEvidence);
}

const cellStateLabel: Record<CellState, string> = {
  operating: "Operating",
  commissioning: "Commissioning/construction",
  announced: "Announced/planned",
  absent: "Not present",
};

const cellStateShort: Record<CellState, string> = {
  operating: "Op",
  commissioning: "Com",
  announced: "Ann",
  absent: "—",
};

const cellStyle: Record<
  CellState,
  { background: string; border: string; text: string }
> = {
  operating: {
    background: "var(--color-accent)",
    border: "var(--color-accent)",
    text: "var(--color-surface)",
  },
  commissioning: {
    background: "var(--color-intensity-major)",
    border: "var(--color-intensity-major)",
    text: "var(--color-surface)",
  },
  announced: {
    background: "transparent",
    border: "var(--color-intensity-specific)",
    text: "var(--color-intensity-specific)",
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
            {projects.map((project) => (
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
                </th>
                {projectStageColumns.map((column) => {
                  const state = cellState(project, column);
                  const style = cellStyle[state];
                  return (
                    <td key={column.id} className="px-3 py-3 text-center">
                      <span
                        className="inline-flex h-6 min-w-[40px] items-center justify-center rounded-sm font-mono text-[10px] uppercase tracking-[0.18em]"
                        style={{
                          backgroundColor: style.background,
                          border: `1px solid ${style.border}`,
                          color: style.text,
                        }}
                        aria-label={`${project.name} ${column.label}: ${cellStateLabel[state]}`}
                      >
                        {cellStateShort[state]}
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Legend />
    </div>
  );
}

function Legend() {
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {(
        ["operating", "commissioning", "announced", "absent"] as CellState[]
      ).map((state) => {
        const style = cellStyle[state];
        return (
          <div key={state} className="flex items-center gap-3">
            <span
              className="inline-flex h-5 min-w-[36px] items-center justify-center rounded-sm font-mono text-[10px] uppercase tracking-[0.18em]"
              style={{
                backgroundColor: style.background,
                border: `1px solid ${style.border}`,
                color: style.text,
              }}
              aria-hidden="true"
            >
              {cellStateShort[state]}
            </span>
            <span className="text-xs text-ink-soft">
              {cellStateLabel[state]}
            </span>
          </div>
        );
      })}
    </div>
  );
}
