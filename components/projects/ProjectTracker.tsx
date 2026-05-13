import { Badge, type BadgeTone } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { confidenceTone, evidenceTone, humanize } from "@/components/tones";
import { claims } from "@/data/critical-minerals/claims";
import type {
  ProjectOperatingEvidence,
  RareEarthProject,
} from "@/data/critical-minerals/projects";
import { sources } from "@/data/critical-minerals/sources";
import { supplyChainStages } from "@/data/critical-minerals/supply-chain-stages";

const stageById = (id: string) => supplyChainStages.find((s) => s.id === id);
const claimById = (id: string) => claims.find((c) => c.id === id);
const sourceById = (id: string) => sources.find((s) => s.id === id);

const evidenceToneByStatus: Record<ProjectOperatingEvidence, BadgeTone> = {
  announced: "subtle",
  construction: "caution",
  commissioning: "warning",
  "commercial-production": "positive",
  operating: "positive",
  mixed: "info",
};

const projectGroups: {
  id: string;
  label: string;
  statuses: ProjectOperatingEvidence[];
  lede: string;
}[] = [
  {
    id: "operating",
    label: "Operating or mixed evidence",
    statuses: ["operating", "commercial-production", "mixed"],
    lede: "Facilities with operating assets, commercial production, or mixed operating/development systems.",
  },
  {
    id: "commissioning",
    label: "Commissioning",
    statuses: ["commissioning"],
    lede: "Facilities moving from opening, pilot, or start-up evidence toward routine qualified production.",
  },
  {
    id: "construction",
    label: "Construction",
    statuses: ["construction"],
    lede: "Projects where construction evidence is visible, but output remains prospective.",
  },
  {
    id: "announced",
    label: "Announced",
    statuses: ["announced"],
    lede: "Projects with public scope or site evidence but no operating or construction proof yet.",
  },
];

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

function Caret() {
  return (
    <svg
      className="h-4 w-4 flex-none text-zinc-400 transition-transform group-open:rotate-90"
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

function SourceList({ sourceIds }: { sourceIds: string[] }) {
  return (
    <ul className="mt-3 space-y-3">
      {sourceIds.map((sourceId) => {
        const source = sourceById(sourceId);
        if (!source) return null;
        return (
          <li key={sourceId} className="text-sm leading-5">
            <a
              href={source.url}
              className="text-zinc-800 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-700"
              target="_blank"
              rel="noreferrer"
            >
              {source.title}
            </a>
            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-zinc-500">
              <span>{source.publisher}</span>
              <Badge tone="subtle" size="xs">
                {humanize(source.sourceType)}
              </Badge>
              <Badge tone={confidenceTone(source.confidence)} size="xs">
                {source.confidence}
              </Badge>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function ProjectEntry({
  project,
  candidate = false,
}: {
  project: RareEarthProject;
  candidate?: boolean;
}) {
  return (
    <details
      className={
        "group border-b border-zinc-200 " +
        (candidate ? "bg-zinc-50/70" : "bg-white")
      }
    >
      <summary className="cursor-pointer px-1 py-7 hover:bg-zinc-50/70">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(420px,1fr)] lg:items-start">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  {project.company}
                </span>
                {candidate && (
                  <Badge tone="subtle" size="xs">
                    candidate watchlist
                  </Badge>
                )}
              </div>
              <h2 className="mt-1.5 text-lg font-medium tracking-tight text-zinc-900">
                {project.name}
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-700">
                {project.currentStatus}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stageIds.slice(0, 4).map((stageId) => {
                  const stage = stageById(stageId);
                  return stage ? (
                    <Badge key={stageId} tone="neutral" size="xs">
                      {stage.name}
                    </Badge>
                  ) : null;
                })}
              </div>
            </div>
            <Caret />
          </div>
          <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 lg:pr-8">
            <div>
              <FieldLabel>Geography</FieldLabel>
              <p className="mt-1.5 text-sm leading-5 text-zinc-700">
                {project.geography}
              </p>
            </div>
            <div>
              <FieldLabel>Evidence</FieldLabel>
              <div className="mt-1.5">
                <Badge tone={evidenceToneByStatus[project.operatingEvidence]}>
                  {humanize(project.operatingEvidence)}
                </Badge>
              </div>
            </div>
            <div>
              <FieldLabel>Platform</FieldLabel>
              <p className="mt-1.5 text-sm leading-5 text-zinc-700">
                {project.platformType
                  ? humanize(project.platformType)
                  : "not classified"}
              </p>
            </div>
            <div>
              <FieldLabel>Confidence</FieldLabel>
              <div className="mt-1.5">
                <Badge tone={confidenceTone(project.confidence)}>
                  {project.confidence}
                </Badge>
              </div>
            </div>
            <div>
              <FieldLabel>Sources</FieldLabel>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                {project.sourceIds.length}
              </p>
            </div>
            {project.lastChecked && (
              <div>
                <FieldLabel>Checked</FieldLabel>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                  {project.lastChecked}
                </p>
              </div>
            )}
          </div>
        </div>
      </summary>

      <div className="grid gap-10 px-1 pb-10 pt-2 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-6">
          {project.announcedCapacity && (
            <div>
              <FieldLabel>Announced capacity</FieldLabel>
              <p className="mt-2 text-sm leading-6 text-zinc-700">
                {project.announcedCapacity}
              </p>
              <p className="mt-2 text-xs leading-5 text-zinc-500">
                Announced capacity is not operating output.
              </p>
            </div>
          )}
          {project.nextMilestone && (
            <div>
              <FieldLabel>Next milestone</FieldLabel>
              <p className="mt-2 text-sm leading-6 text-zinc-700">
                {project.nextMilestone}
              </p>
            </div>
          )}
          <div>
            <FieldLabel>Stage coverage</FieldLabel>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.stageIds.map((stageId) => {
                const stage = stageById(stageId);
                return stage ? (
                  <Badge key={stageId} tone="neutral" size="xs">
                    {stage.name}
                  </Badge>
                ) : null;
              })}
            </div>
          </div>
          <div>
            <FieldLabel>Key risks</FieldLabel>
            <TextList items={project.keyRisks} />
          </div>
          {project.dependencies && (
            <div>
              <FieldLabel>Dependencies</FieldLabel>
              <TextList items={project.dependencies} />
            </div>
          )}
          {project.workforceSignals && (
            <div>
              <FieldLabel>Workforce signals</FieldLabel>
              <TextList items={project.workforceSignals} />
            </div>
          )}
          <div>
            <FieldLabel>Caveat</FieldLabel>
            <p className="mt-2 text-sm leading-6 text-zinc-700">
              {project.caveat}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {project.evidencePoints && (
            <div>
              <FieldLabel>Evidence points</FieldLabel>
              <ul className="mt-3 space-y-3">
                {project.evidencePoints.map((point) => (
                  <li key={point.label} className="border-l-2 border-zinc-200 pl-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge tone="subtle" size="xs">
                        {humanize(point.evidenceType)}
                      </Badge>
                      <span className="text-sm leading-6 text-zinc-700">
                        {point.label}
                      </span>
                    </div>
                    <div className="mt-2">
                      <SourceList sourceIds={point.sourceIds} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.claimIds.length > 0 && (
            <div>
              <FieldLabel>Key claims</FieldLabel>
              <ul className="mt-3 space-y-3">
                {project.claimIds.map((claimId) => {
                  const claim = claimById(claimId);
                  if (!claim) return null;
                  return (
                    <li
                      key={claimId}
                      className="border-l-2 border-zinc-200 pl-3"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge
                          tone={evidenceTone(claim.evidenceStatus)}
                          size="xs"
                        >
                          {humanize(claim.evidenceStatus)}
                        </Badge>
                        <Badge tone={confidenceTone(claim.confidence)} size="xs">
                          {claim.confidence}
                        </Badge>
                        <Badge tone="subtle" size="xs">
                          {claim.claimType}
                        </Badge>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-zinc-700">
                        {claim.text}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div>
            <FieldLabel>Sources</FieldLabel>
            <SourceList sourceIds={project.sourceIds} />
            <p className="mt-4 text-xs leading-5 text-zinc-500">
              Company claims are useful for scope and status, but not independent
              confirmation.
            </p>
          </div>
        </div>
      </div>
    </details>
  );
}

export function ProjectTracker({ projects }: { projects: RareEarthProject[] }) {
  const coreProjects = projects.filter((project) => !project.candidateOnly);
  const candidateProjects = projects.filter((project) => project.candidateOnly);

  return (
    <div className="space-y-14">
      <div className="flex flex-wrap gap-2">
        {projectGroups.map((group) => {
          const count = coreProjects.filter((project) =>
            group.statuses.includes(project.operatingEvidence),
          ).length;

          return (
            <a
              key={group.id}
              href={`#projects-${group.id}`}
              className="inline-flex items-center gap-2 rounded-sm border border-zinc-200 bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 hover:border-zinc-400 hover:text-zinc-900"
            >
              <span>{group.label}</span>
              <span>{count}</span>
            </a>
          );
        })}
        <a
          href="#candidate-watchlist"
          className="inline-flex items-center gap-2 rounded-sm border border-dashed border-zinc-300 bg-zinc-50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 hover:border-zinc-500 hover:text-zinc-900"
        >
          <span>Candidate watchlist</span>
          <span>{candidateProjects.length}</span>
        </a>
      </div>

      {projectGroups.map((group) => {
        const items = coreProjects.filter((project) =>
          group.statuses.includes(project.operatingEvidence),
        );
        if (items.length === 0) return null;

        return (
          <section key={group.id} id={`projects-${group.id}`}>
            <div className="mb-5 flex flex-col gap-2 border-b border-zinc-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="text-lg font-medium tracking-tight text-zinc-900">
                  {group.label}
                </h3>
                <p className="mt-1 max-w-3xl text-sm leading-6 text-zinc-600">
                  {group.lede}
                </p>
              </div>
              <Badge tone="subtle">{items.length} entries</Badge>
            </div>
            <div className="border-t border-zinc-200">
              {items.map((project) => (
                <ProjectEntry key={project.id} project={project} />
              ))}
            </div>
          </section>
        );
      })}

      {candidateProjects.length > 0 && (
        <section id="candidate-watchlist">
          <div className="mb-5 border-b border-zinc-200 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-medium tracking-tight text-zinc-900">
                Candidate watchlist
              </h3>
              <Badge tone="subtle">{candidateProjects.length} entries</Badge>
            </div>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-600">
              These entries have credible public source trails but remain
              visually separate from the core tracker until the operating
              evidence, source depth, or strategic fit is cleaner.
            </p>
          </div>
          <div className="border-t border-dashed border-zinc-300">
            {candidateProjects.map((project) => (
              <ProjectEntry
                key={project.id}
                project={project}
                candidate
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
