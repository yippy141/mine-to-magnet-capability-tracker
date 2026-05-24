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

function Caret() {
  return (
    <svg
      className="h-4 w-4 flex-none text-muted-foreground transition-transform group-open:rotate-90"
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

export function ProjectTracker({ projects }: { projects: RareEarthProject[] }) {
  return (
    <div className="border-t border-hairline">
      {projects.map((project) => (
        <details key={project.id} className="group border-b border-hairline">
          <summary className="cursor-pointer px-1 py-7 hover:bg-paper-deep/70">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(420px,1fr)] lg:items-start">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 max-w-2xl">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    {project.company}
                  </div>
                  <h2 className="mt-1.5 text-lg font-medium tracking-tight text-foreground">
                    {project.name}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-ink-soft">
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
                  <p className="mt-1.5 text-sm leading-5 text-ink-soft">
                    {project.geography}
                  </p>
                </div>
                <div>
                  <FieldLabel>Evidence</FieldLabel>
                  <div className="mt-1.5">
                    <Badge
                      tone={evidenceToneByStatus[project.operatingEvidence]}
                    >
                      {humanize(project.operatingEvidence)}
                    </Badge>
                  </div>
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
                  <FieldLabel>Claims</FieldLabel>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {project.claimIds.length}
                  </p>
                </div>
                <div>
                  <FieldLabel>Sources</FieldLabel>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {project.sourceIds.length}
                  </p>
                </div>
              </div>
            </div>
          </summary>

          <div className="grid gap-10 px-1 pb-10 pt-2 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-6">
              {project.announcedCapacity && (
                <div>
                  <FieldLabel>Announced capacity</FieldLabel>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">
                    {project.announcedCapacity}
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
              {project.workforceSignals && (
                <div>
                  <FieldLabel>Workforce signals</FieldLabel>
                  <TextList items={project.workforceSignals} />
                </div>
              )}
              <div>
                <FieldLabel>Caveat</FieldLabel>
                <p className="mt-2 text-sm leading-6 text-ink-soft">
                  {project.caveat}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <FieldLabel>Key claims</FieldLabel>
                <ul className="mt-3 space-y-3">
                  {project.claimIds.map((claimId) => {
                    const claim = claimById(claimId);
                    if (!claim) return null;
                    return (
                      <li
                        key={claimId}
                        className="border-l-2 border-hairline pl-3"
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
                        <p className="mt-2 text-sm leading-6 text-ink-soft">
                          {claim.text}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <FieldLabel>Sources</FieldLabel>
                <ul className="mt-3 space-y-3">
                  {project.sourceIds.map((sourceId) => {
                    const source = sourceById(sourceId);
                    if (!source) return null;
                    return (
                      <li key={sourceId} className="text-sm leading-5">
                        <a
                          href={source.url}
                          className="text-foreground underline decoration-hairline-strong underline-offset-2 hover:decoration-foreground"
                          target="_blank"
                          rel="noreferrer"
                        >
                          {source.title}
                        </a>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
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
              </div>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
