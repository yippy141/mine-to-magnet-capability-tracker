import { SectionHeader } from "@/components/SectionHeader";
import { updateLog } from "@/data/critical-minerals/update-log";

export function UpdateLog() {
  return (
    <section id="update-log" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <SectionHeader eyebrow="Latest updates" title="What changed and when." />
        <div className="mt-10 space-y-8">
          {updateLog.map((entry) => (
            <article
              key={entry.date + entry.title}
              className="grid gap-4 border-t border-zinc-200 pt-6 lg:grid-cols-[160px_1fr] lg:gap-10"
            >
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
                {entry.date}
              </div>
              <div>
                <h3 className="text-base font-medium tracking-tight text-zinc-900">
                  {entry.title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-700">
                  {entry.notes.map((n, i) => (
                    <li key={i} className="flex gap-3">
                      <span
                        className="mt-2 h-1 w-1 flex-none rounded-full bg-zinc-400"
                        aria-hidden="true"
                      />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
