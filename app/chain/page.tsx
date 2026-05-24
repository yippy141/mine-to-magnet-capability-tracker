import type { Metadata } from "next";
import {
  CapabilityGrid,
  MineToMagnetChain,
} from "@/components/chain/MineToMagnetChain";
import { RoleBottlenecksSection } from "@/components/workforce/WorkforceSections";

export const metadata: Metadata = {
  title: "Chain · Mine-to-Magnet Capability Tracker",
  description:
    "Mine-to-magnet chain stages, required capabilities, and role bottlenecks for rare-earth and NdFeB magnet capacity.",
};

export default function ChainPage() {
  return (
    <main className="text-foreground">
      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            Mine-to-magnet chain
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            The operating chain between ore and a qualified permanent magnet.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-ink-soft">
            This view separates the rare-earth chain into stages, then connects
            those stages to the capabilities and role-level know-how needed to
            commission and run them.
          </p>
        </div>
      </section>

      <MineToMagnetChain sectionNumber="01" />
      <CapabilityGrid sectionNumber="02" />
      <RoleBottlenecksSection sectionNumber="03" />
    </main>
  );
}
