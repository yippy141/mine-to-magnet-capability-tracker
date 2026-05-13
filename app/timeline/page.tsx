import type { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { EventTimeline } from "@/components/timeline/EventTimeline";
import { events } from "@/data/critical-minerals/events";

export const metadata: Metadata = {
  title: "Timeline · Mine-to-Magnet Capability Tracker",
  description:
    "Editorial timeline of China export controls and allied policy responses relevant to rare-earth and NdFeB magnet capability conversion.",
};

const activeCount = events.filter((event) => event.currentStatus === "active").length;
const suspendedCount = events.filter(
  (event) => event.currentStatus === "suspended",
).length;

export default function TimelinePage() {
  return (
    <main className="text-zinc-900">
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            Editorial timeline
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight text-zinc-900 sm:text-5xl">
            China export controls and allied policy responses, without flattening the status.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600">
            This layer separates active controls from suspended legal templates
            and distinguishes allied announcements from operating capacity. It
            is a source-backed chronology, not a live sanctions or compliance
            tool.
          </p>
          <div className="mt-10 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            <span>{events.length} events</span>
            <span aria-hidden="true">&middot;</span>
            <span>{activeCount} active</span>
            <span aria-hidden="true">&middot;</span>
            <span>{suspendedCount} suspended</span>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="Timeline"
            title="April 2025 is active; October 2025 is suspended."
            lede="The most important distinction is current status. The April medium/heavy rare-earth controls remain the live rare-earth constraint in this snapshot. The broader October rare-earth goods, extraterritorial, and technology package is shown as suspended where the official suspension notice supports that reading."
          />
          <div className="mt-12">
            <EventTimeline events={events} />
          </div>
        </div>
      </section>
    </main>
  );
}
