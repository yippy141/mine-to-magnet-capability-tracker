const currentRead = [
  "April 2025 is the live rare-earth licensing constraint; the broader October package is tracked as suspended.",
  "The harder conversion problem sits downstream: separation, metal/alloy, powder, magnets, and qualification.",
  "Allied financing and diplomacy are becoming more visible than the workforce and commissioning systems behind them.",
  "The next useful evidence is operating proof: throughput, customer qualification, staffing, and license-processing visibility.",
];

export function CurrentRead() {
  return (
    <section className="border-b border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[220px_1fr] lg:items-start">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
              Current read
            </div>
            <p className="mt-3 text-sm leading-6 text-zinc-600">
              Snapshot questions for an executive reader.
            </p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-sm border border-zinc-200 bg-zinc-200 md:grid-cols-2">
            {currentRead.map((item, index) => (
              <li key={item} className="bg-white p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-700">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
