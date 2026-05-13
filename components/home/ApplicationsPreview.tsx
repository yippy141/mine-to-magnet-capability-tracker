import Link from "next/link";
import { Badge } from "@/components/Badge";
import { FieldLabel } from "@/components/FieldLabel";
import { SectionHeader } from "@/components/SectionHeader";

const exposureChannels = [
  {
    title: "Motion and thermal systems",
    materials: "NdFeB magnets, Dy/Tb-containing grades",
    question:
      "Where do motors, fans, pumps, actuators, and precision-motion systems create rare-earth exposure around AI hardware?",
  },
  {
    title: "Compound semiconductor and detector inputs",
    materials: "Gallium, germanium, indium, tellurium",
    question:
      "Which photonics, RF, infrared, and detector architectures depend on controlled or concentrated material families?",
  },
  {
    title: "Optical gain and functional materials",
    materials: "Rare-earth dopants, oxides, ceramics, coatings",
    question:
      "Which specialty optical materials depend on purity, qualification, and supplier depth rather than bulk tonnage?",
  },
];

export function ApplicationsPreview() {
  return (
    <section id="applications-preview" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Applications preview"
            title="AI hardware exposure is wider than chips."
            lede="The applications module is an exposure screen for material families around photonics, motion, sensing, thermal systems, and specialized components. It is not a bill-of-materials audit."
          />
          <Link
            href="/applications"
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500 underline decoration-zinc-300 underline-offset-4 hover:text-zinc-900 hover:decoration-zinc-700"
          >
            View applications
          </Link>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-zinc-200 bg-zinc-200 lg:grid-cols-3">
          {exposureChannels.map((channel) => (
            <article key={channel.title} className="bg-white p-6">
              <FieldLabel>Exposure channel</FieldLabel>
              <h3 className="mt-3 text-lg font-medium tracking-tight text-zinc-900">
                {channel.title}
              </h3>
              <div className="mt-4">
                <Badge tone="subtle">{channel.materials}</Badge>
              </div>
              <p className="mt-6 border-t border-zinc-100 pt-4 text-sm leading-6 text-zinc-700">
                {channel.question}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
