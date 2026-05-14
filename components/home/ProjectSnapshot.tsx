import Link from "next/link";
import { Badge, type BadgeTone } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { SectionHeader } from "@/components/SectionHeader";
import { humanize } from "@/components/tones";
import {
  projects,
  type ProjectOperatingEvidence,
} from "@/data/critical-minerals/projects";

const groups: {
  label: string;
  statuses: ProjectOperatingEvidence[];
  tone: BadgeTone;
  question: string;
}[] = [
  {
    label: "Operating",
    statuses: ["operating", "commercial-production", "mixed"],
    tone: "positive",
    question: "Which assets show sustained output rather than only facility existence?",
  },
  {
    label: "Commissioning",
    statuses: ["commissioning"],
    tone: "warning",
    question: "Which lines move from start-up evidence to routine customer-qualified production?",
  },
  {
    label: "Construction",
    statuses: ["construction"],
    tone: "caution",
    question: "Which projects hold schedule, cost, permitting, and staffing discipline through start-up?",
  },
  {
    label: "Announced",
    statuses: ["announced"],
    tone: "subtle",
    question: "Which announcements become funded, staffed, permitted, and commissioned facilities?",
  },
];

export function ProjectSnapshot() {
  const coreProjects = projects.filter((project) => !project.candidateOnly);
  const candidateProjects = projects.filter((project) => project.candidateOnly);

  return (
    <section id="project-snapshot" className="border-b border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Project snapshot"
            title="Facility status is uneven by design."
            lede="The project tracker separates core entries from candidate watchlist records, then groups core facilities by operating evidence rather than headline count."
          />
          <Link
            href="/projects"
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500 underline decoration-zinc-300 underline-offset-4 hover:text-zinc-900 hover:decoration-zinc-700"
          >
            View projects
          </Link>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-zinc-200 bg-zinc-200 lg:grid-cols-4">
          {groups.map((group) => {
            const items = coreProjects.filter((project) =>
              group.statuses.includes(project.operatingEvidence),
            );

            return (
              <article key={group.label} className="bg-white p-6">
                <div className="flex items-center justify-between gap-3">
                  <FieldLabel>{group.label}</FieldLabel>
                  <Badge tone={group.tone}>{items.length}</Badge>
                </div>
                <ul className="mt-5 space-y-3">
                  {items.slice(0, 3).map((project) => (
                    <li key={project.id}>
                      <div className="text-sm font-medium tracking-tight text-zinc-900">
                        {project.name}
                      </div>
                      <div className="mt-1 text-xs leading-5 text-zinc-500">
                        {project.company} &middot;{" "}
                        {humanize(project.operatingEvidence)}
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-zinc-100 pt-4 text-sm leading-6 text-zinc-700">
                  {group.question}
                </p>
              </article>
            );
          })}
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-6 text-zinc-600">
          {candidateProjects.length} candidate watchlist entries remain outside
          these counts until their operating evidence, source depth, or strategic
          fit is cleaner.
        </p>
      </div>
    </section>
  );
}
