const currentRead = [
  "April 2025 is the live rare-earth licensing constraint. The broader October package remains suspended, not erased.",
  "The hard part of the chain sits downstream of ore: separation, metal and alloy, powder, sintered magnets, qualification.",
  "Allied financing and diplomacy are now more visible than the workforce and commissioning systems behind them.",
  "The next useful evidence is operating proof: throughput, customer qualification, staffing, and license-processing visibility.",
];

export function CurrentRead() {
  return (
    <section className="border-b border-line bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-10 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:items-start">
          <div>
            <p className="flex items-center gap-3 text-[12px] font-medium tracking-[0.04em] text-muted">
              <span aria-hidden="true" className="h-px w-6 bg-oxide" />
              Current read
            </p>
            <p className="mt-4 text-sm leading-6 text-ink/75">
              What an executive reader should hold in mind in 30 seconds.
            </p>
          </div>
          <ol className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
            {currentRead.map((item, index) => (
              <li
                key={item}
                className="flex gap-5 bg-paper-soft p-6"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-2xl font-light leading-none text-oxide/80"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-[15px] leading-[1.55] text-ink/90">{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
