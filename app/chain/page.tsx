import type { Metadata } from "next";
import { MineToMagnetChain } from "@/components/home/MineToMagnetChain";
import { TalentLayer } from "@/components/home/TalentLayer";
import { stagesOrdered } from "@/components/home/helpers";
import { capabilities } from "@/data/critical-minerals/capabilities";
import { roles } from "@/data/critical-minerals/roles";

export const metadata: Metadata = {
  title: "Chain · Mine-to-Magnet Capability Tracker",
  description:
    "The nine stages between ore and a finished magnet, the capabilities each stage depends on, and the role-level bottlenecks behind them.",
};

export default function ChainPage() {
  return (
    <main className="text-zinc-900">
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            Mine-to-magnet chain
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight text-zinc-900 sm:text-5xl">
            The nine stages between ore and a finished magnet.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600">
            Capability sits behind each stage: separation chemistry, metal and
            alloy production, powder handling, sintering, magnet finishing, and
            customer qualification. Below the chain, the people layer &mdash;
            tacit process know-how, commissioning judgment, and the roles where
            the talent constraint actually binds.
          </p>
          <div className="mt-10 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            <span>{stagesOrdered.length} stages</span>
            <span aria-hidden="true">&middot;</span>
            <span>{capabilities.length} capabilities</span>
            <span aria-hidden="true">&middot;</span>
            <span>{roles.length} roles</span>
          </div>
        </div>
      </section>

      <MineToMagnetChain />
      <TalentLayer />
    </main>
  );
}
