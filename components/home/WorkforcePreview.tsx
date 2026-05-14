import Link from "next/link";
import { Badge } from "@/components/Badge";
import { SectionHeader } from "@/components/SectionHeader";
import { roles } from "@/data/critical-minerals/roles";

const veryHighRoles = roles.filter((role) => role.severity === "very-high").length;
const highRoles = roles.filter((role) => role.severity === "high").length;

export function WorkforcePreview() {
  return (
    <section id="workforce-preview" className="border-b border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-start">
          <SectionHeader
            eyebrow="Workforce preview"
            title="The talent layer is the conversion layer."
            lede="The dedicated workforce page expands this into a public-evidence atlas: role layers, quantified workforce indicators, country signals, training ladders, transfer paths, and evidence gaps."
          />
          <div className="border border-zinc-200 bg-white p-6">
            <div className="flex flex-wrap gap-2">
              <Badge tone="critical">{veryHighRoles} very-high roles</Badge>
              <Badge tone="warning">{highRoles} high roles</Badge>
            </div>
            <p className="mt-5 text-sm leading-6 text-zinc-700">
              Watch question: which public programs train, place, and retain the
              operators, process engineers, QA leads, and commissioning teams
              needed to turn financing into output?
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-mono text-[11px] uppercase tracking-[0.22em]">
              <Link
                href="/workforce"
                className="text-zinc-500 underline decoration-zinc-300 underline-offset-4 hover:text-zinc-900 hover:decoration-zinc-700"
              >
                Workforce atlas
              </Link>
              <Link
                href="/#roles"
                className="text-zinc-500 underline decoration-zinc-300 underline-offset-4 hover:text-zinc-900 hover:decoration-zinc-700"
              >
                Role bottlenecks
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
