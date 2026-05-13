import type { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectTracker } from "@/components/projects/ProjectTracker";
import { projects } from "@/data/critical-minerals/projects";

export const metadata: Metadata = {
  title: "Projects · Mine-to-Magnet Capability Tracker",
  description:
    "Curated rare-earth project and facility tracker focused on public evidence of mine-to-magnet capability conversion.",
};

const coreProjects = projects.filter((project) => !project.candidateOnly);
const candidateProjects = projects.filter((project) => project.candidateOnly);

const operatingCount = coreProjects.filter((project) =>
  ["commercial-production", "operating", "mixed"].includes(
    project.operatingEvidence,
  ),
).length;

export default function ProjectsPage() {
  return (
    <main className="text-zinc-900">
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            Project and facility tracker
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight text-zinc-900 sm:text-5xl">
            Where rare-earth capacity is supposed to become physical.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600">
            This tracker follows a small set of mine, processing, separation,
            recycling, and magnet facilities with primary company or government
            sources. It separates operating evidence from announced capacity,
            because a project can be strategically important before it is
            producing at scale.
          </p>
          <div className="mt-10 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            <span>{coreProjects.length} core entries</span>
            <span aria-hidden="true">&middot;</span>
            <span>{operatingCount} with operating or mixed evidence</span>
            <span aria-hidden="true">&middot;</span>
            <span>{candidateProjects.length} watchlist candidates</span>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="Curated facilities"
            title="Grouped by operating evidence, not announcement value."
            lede="Company statements are useful for status and scope, but capacity claims stay cautious unless the selected public source directly backs the number. Announced capacity is not treated as operating output, and candidate entries stay separate from the core tracker."
          />
          <div className="mt-12">
            <ProjectTracker projects={projects} />
          </div>
        </div>
      </section>
    </main>
  );
}
