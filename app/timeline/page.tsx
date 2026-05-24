import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Timeline · Mine-to-Magnet Capability Tracker",
  description:
    "Timeline scaffold for source-backed public events affecting rare-earth mine-to-magnet capacity.",
};

export default function TimelinePage() {
  return (
    <main className="text-foreground">
      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            Timeline
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            Source-backed public events timeline.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-ink-soft">
            The timeline is being assembled from source-backed public events
            affecting rare-earth mine-to-magnet capacity, including export
            controls, financing announcements, project milestones, and workforce
            programs.
          </p>
        </div>
      </section>
    </main>
  );
}
