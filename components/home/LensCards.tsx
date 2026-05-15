import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";

const lenses = [
  {
    label: "Buyer",
    title: "Where am I exposed?",
    body: "Trace input families, supply concentration, and qualification depth across photonics, motion, sensing, thermal, and RF systems.",
    href: "/applications",
    cta: "Applications screen",
  },
  {
    label: "Policy",
    title: "What is the state actually doing?",
    body: "Read each initiative against the capabilities it would need to deliver, the workforce mechanism, and the public evidence of implementation.",
    href: "/tracker",
    cta: "Policy-to-capability tracker",
  },
  {
    label: "Project",
    title: "What is becoming real?",
    body: "Separate facilities with operating evidence from commissioning, construction, and announcement-stage assets.",
    href: "/projects",
    cta: "Project tracker",
  },
  {
    label: "Workforce",
    title: "Who runs the plant?",
    body: "Inspect the tacit know-how, role-level bottlenecks, and commissioning capacity behind every announced megawatt of magnet capacity.",
    href: "/workforce",
    cta: "Workforce module",
  },
];

export function LensCards() {
  return (
    <section id="lens-cards" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <SectionHeader
          eyebrow="Select your lens"
          title="What you read here depends on why you came."
          lede="Four entry points into the same evidence base. Pick the one that matches the decision in front of you."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-4">
          {lenses.map((lens) => (
            <Link
              key={lens.label}
              href={lens.href}
              className="group flex flex-col gap-4 bg-white p-6 transition-colors hover:bg-zinc-50"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                {lens.label}
              </div>
              <h3 className="text-lg font-medium tracking-tight text-zinc-900">
                {lens.title}
              </h3>
              <p className="text-sm leading-6 text-zinc-600">{lens.body}</p>
              <div className="mt-auto pt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500 underline decoration-zinc-300 underline-offset-4 group-hover:text-zinc-900 group-hover:decoration-zinc-700">
                {lens.cta} &rarr;
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
