import type { Metadata } from "next";
import { WorkforceAtlas } from "@/components/workforce/WorkforceAtlas";
import {
  internationalWorkforceEvidence,
  workforceMetrics,
} from "@/data/critical-minerals/workforce-metrics";

export const metadata: Metadata = {
  title: "Workforce · Mine-to-Magnet Capability Tracker",
  description:
    "Workforce evidence atlas for rare-earth mine-to-magnet capability conversion.",
};

export default function WorkforcePage() {
  return (
    <main className="text-zinc-900">
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            Workforce evidence atlas
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.1] tracking-tight text-zinc-900 sm:text-5xl">
            The talent layer is where policy meets operating capacity.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600">
            This page tracks public evidence on the roles, training pathways,
            country-level labor signals, and transfer constraints behind
            rare-earth mine-to-magnet capacity. It is a constraint screen, not a
            prescription engine.
          </p>
          <div className="mt-10 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            <span>{workforceMetrics.length} quantified indicators</span>
            <span aria-hidden="true">&middot;</span>
            <span>
              {internationalWorkforceEvidence.length} country / region signals
            </span>
            <span aria-hidden="true">&middot;</span>
            <span>Watch constraints, not recommendations</span>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
          <p className="max-w-3xl text-sm leading-6 text-zinc-700">
            <span className="font-medium text-zinc-900">Caveat:</span> Public
            sources are much better at measuring mining engineers,
            metallurgists, and broad mining labor markets than rare-earth
            solvent-extraction operators, magnet-process supervisors, or
            commissioning leads. The evidence labels below separate direct labor
            data from programmatic evidence and proxies.
          </p>
        </div>
      </section>

      <WorkforceAtlas />
    </main>
  );
}
