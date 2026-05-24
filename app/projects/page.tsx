import type { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectStageGrid } from "@/components/projects/ProjectStageGrid";
import { ProjectTracker } from "@/components/projects/ProjectTracker";
import { projects } from "@/data/critical-minerals/projects";

export const metadata: Metadata = {
  title: "Projects · Mine-to-Magnet Capability Tracker",
  description:
    "Curated rare-earth project and facility tracker focused on public evidence of mine-to-magnet capability conversion.",
};

const operatingCount = projects.filter((project) =>
  ["commercial-production", "operating", "mixed"].includes(
    project.operatingEvidence,
  ),
).length;

export default function ProjectsPage() {
  return (
    <main className="text-foreground">
      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            Project and facility tracker
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            Where rare-earth capacity is supposed to become physical.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-ink-soft">
            This tracker follows a small set of mine, processing, separation,
            recycling, and magnet facilities with primary company or government
            sources. It separates operating evidence from announced capacity,
            because a project can be strategically important before it is
            producing at scale.
          </p>
          <div className="mt-10 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            <span>{projects.length} entries</span>
            <span aria-hidden="true">&middot;</span>
            <span>{operatingCount} with operating or mixed evidence</span>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-paper-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="01 Project-stage grid"
            title="Where the curated projects touch the chain."
            lede="Rows are curated projects; columns are six chain steps. Cell status is the project's overall operating evidence — a project with mixed evidence is shown as Operating in every present cell, which loses per-stage nuance. Use the expanded tracker below for stage-by-stage context."
          />
          <div className="mt-12">
            <ProjectStageGrid projects={projects} />
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="02 Curated facilities"
            title="No more than ten entries, biased toward primary sources."
            lede="Company statements are useful for status and scope, but capacity claims stay cautious unless the selected public source directly backs the number. Market newsletters, local media, and investor commentary are not used as primary support in this first cut."
          />
          <div className="mt-12">
            <ProjectTracker projects={projects} />
          </div>
        </div>
      </section>
    </main>
  );
}
