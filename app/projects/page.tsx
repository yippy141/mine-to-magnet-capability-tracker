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
            Rare-earth project and facility tracker.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-ink-soft">
            A curated set of mine, separation, recycling, and magnet facilities
            tracked against public company and government sources. The focus is
            operating evidence, not only announced capacity.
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
            title="Curated projects against six chain steps."
            lede="Rows are curated projects; columns are six chain steps. Cell status is the project's overall operating evidence; a project with mixed evidence reads as Operating in every present cell, which loses per-stage nuance. The expanded tracker below carries stage-by-stage context."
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
            title="A curated set of facilities tracked against company and government sources."
            lede="Company statements are useful for status and scope, but capacity claims stay cautious unless the selected public source directly backs the number. Market newsletters, local media, and investor commentary do not serve as primary support."
          />
          <div className="mt-12">
            <ProjectTracker projects={projects} />
          </div>
        </div>
      </section>
    </main>
  );
}
