import Link from "next/link";

const lenses = [
  {
    label: "Buyer",
    accent: "bg-magnet",
    title: "Where am I exposed?",
    body: "Trace input families, supply concentration, and qualification depth across photonics, motion, sensing, thermal, and RF systems.",
    href: "/applications",
    cta: "Applications screen",
  },
  {
    label: "Policy",
    accent: "bg-rare",
    title: "What is the state actually doing?",
    body: "Read each initiative against the capabilities it would need to deliver, the workforce mechanism, and the public evidence of implementation.",
    href: "/tracker",
    cta: "Policy-to-capability tracker",
  },
  {
    label: "Project",
    accent: "bg-oxide",
    title: "What is becoming real?",
    body: "Separate facilities with operating evidence from commissioning, construction, and announcement-stage assets.",
    href: "/projects",
    cta: "Project tracker",
  },
  {
    label: "Workforce",
    accent: "bg-signal",
    title: "Who runs the plant?",
    body: "Inspect the tacit know-how, role-level bottlenecks, and commissioning capacity behind every announced megawatt of magnet capacity.",
    href: "/workforce",
    cta: "Workforce module",
  },
];

export function LensCards() {
  return (
    <section id="lens-cards" className="border-b border-line bg-paper-soft">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 text-[12px] font-medium tracking-[0.04em] text-muted">
            <span aria-hidden="true" className="h-px w-6 bg-oxide" />
            Select your lens
          </p>
          <h2 className="mt-5 text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            What you read here depends on why you came.
          </h2>
          <p className="mt-5 text-base leading-7 text-ink/75 sm:text-lg">
            Four entry points into the same evidence base. Pick the one that
            matches the decision in front of you.
          </p>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {lenses.map((lens) => (
            <Link
              key={lens.label}
              href={lens.href}
              className="group flex flex-col gap-4 bg-paper p-6 transition-colors hover:bg-paper-soft"
            >
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${lens.accent}`}
                />
                <span className="text-[12px] font-medium tracking-[0.04em] text-ink">
                  {lens.label}
                </span>
              </div>
              <h3 className="text-xl font-medium leading-snug tracking-tight text-ink">
                {lens.title}
              </h3>
              <p className="text-sm leading-6 text-ink/75">{lens.body}</p>
              <div className="mt-auto pt-4 text-[13px] font-medium text-ink underline decoration-line decoration-2 underline-offset-[6px] group-hover:decoration-oxide">
                {lens.cta} <span aria-hidden="true">&rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
