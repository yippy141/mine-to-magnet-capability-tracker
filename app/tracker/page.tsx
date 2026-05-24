import type { Metadata } from "next";
import { PolicyCapabilityMatrix } from "@/components/tracker/PolicyCapabilityMatrix";

export const metadata: Metadata = {
  title: "Tracker · Mine-to-Magnet Capability Tracker",
  description:
    "Policy-to-capability matrix for rare-earth and NdFeB magnet initiatives, operating evidence, workforce mechanisms, and source-backed claims.",
};

export default function TrackerPage() {
  return (
    <main className="text-foreground">
      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            Policy-to-capability tracker
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            Which initiatives are moving from announcement toward operating capacity.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-ink-soft">
            A matrix of major U.S. and allied initiatives, the stages they
            touch, the capabilities they require, and the public evidence that
            they are moving from announcement to operating capacity.
          </p>
        </div>
      </section>

      <PolicyCapabilityMatrix sectionNumber="01" />
    </main>
  );
}
