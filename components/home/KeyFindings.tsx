import { SectionHeader } from "@/components/SectionHeader";
import { keyFindings } from "./helpers";

export function KeyFindings() {
  return (
    <section id="key-findings" className="border-b border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <SectionHeader
          eyebrow="01 Key findings"
          title="Three things this tracker is built to test."
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-zinc-200 bg-zinc-200 lg:grid-cols-3">
          {keyFindings.map((k) => (
            <article key={k.n} className="bg-white p-7 lg:p-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                {k.n}
              </div>
              <h3 className="mt-4 text-xl font-medium tracking-tight text-zinc-900">
                {k.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600">{k.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
