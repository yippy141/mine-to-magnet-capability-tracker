import type { Metadata } from "next";
import {
  CapabilityGrid,
  MineToMagnetChain,
} from "@/components/chain/MineToMagnetChain";
import { SectionHeader } from "@/components/SectionHeader";
import { SupplyChainFlow } from "@/components/SupplyChainFlow";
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

      <SupplyChainFlow />
      <MineToMagnetChain sectionNumber="02" />
      <CapabilityGrid sectionNumber="03" />
      <RoleBottlenecksSection sectionNumber="04" />

      <section className="border-b border-hairline bg-paper-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="05 Methodology note"
            title="How stage risk is derived."
            lede="Stage risk reflects the transferability of the capabilities each stage depends on, not output or revenue at risk. The intent is to flag where know-how is hard to reconstruct outside the plants and teams that already run it."
          />
          <dl className="mt-10 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-3">
            <div className="bg-surface p-6 sm:p-7">
              <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                High risk
              </dt>
              <dd className="mt-4 text-sm leading-6 text-ink-soft">
                Stage depends on at least one low-transferability capability.
              </dd>
            </div>
            <div className="bg-surface p-6 sm:p-7">
              <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Medium risk
              </dt>
              <dd className="mt-4 text-sm leading-6 text-ink-soft">
                Stage depends on medium-transferability capabilities, with no
                low-transferability capability present.
              </dd>
            </div>
            <div className="bg-surface p-6 sm:p-7">
              <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Low risk
              </dt>
              <dd className="mt-4 text-sm leading-6 text-ink-soft">
                Stage depends only on high-transferability capabilities, or has
                no linked capability in the current dataset.
              </dd>
            </div>
          </dl>
          <p className="mt-10 max-w-2xl text-sm leading-6 text-ink-soft">
            Transferability is a qualitative judgment recorded on each
            capability. It is deliberately not a numerical score: the
            underlying evidence is plant-level and tacit, and a precision the
            data does not support would be misleading.
          </p>
        </div>
      </section>
    </main>
  );
}
