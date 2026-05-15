import type { Metadata } from "next";
import { PolicyCapabilityMatrix } from "@/components/home/PolicyCapabilityMatrix";
import { orderedAssessments } from "@/components/home/helpers";

export const metadata: Metadata = {
  title: "Tracker · Mine-to-Magnet Capability Tracker",
  description:
    "Policy-to-capability matrix: each non-China rare-earth initiative paired with the capabilities it would need to deliver and the public evidence now available.",
};

export default function TrackerPage() {
  return (
    <main className="text-zinc-900">
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            Policy-to-capability tracker
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight text-zinc-900 sm:text-5xl">
            What each initiative claims, and the capabilities it would need to deliver.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600">
            Each row pairs an announced instrument with the capability diagnosis,
            evidence to monitor, workforce mechanism, and public evidence now
            available. Tap a row to expand.
          </p>
          <div className="mt-10 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            <span>{orderedAssessments.length} initiatives assessed</span>
          </div>
        </div>
      </section>

      <PolicyCapabilityMatrix />
    </main>
  );
}
