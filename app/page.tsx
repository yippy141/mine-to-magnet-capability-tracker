import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { claims } from "@/data/critical-minerals/claims";
import { projects } from "@/data/critical-minerals/projects";
import { sources } from "@/data/critical-minerals/sources";

const ieaSource = sources.find((s) => s.id === "src-iea-rare-earth-elements-2026");

const concentration = [
  {
    id: "mined",
    label: "Mined magnet rare earths",
    value: 60,
    claimId: "claim-iea-2024-china-mined-magnet-ree-share",
  },
  {
    id: "refined",
    label: "Refined magnet rare earths",
    value: 91,
    claimId: "claim-iea-2024-china-refined-magnet-ree-share",
  },
  {
    id: "magnets",
    label: "Sintered permanent magnets",
    value: 94,
    claimId: "claim-iea-2024-china-sintered-magnet-share",
  },
];

const currentRead = [
  "China's advantage rises downstream, from ore to refined oxides to magnets.",
  "Non-China capacity is being built, but remains fragmented across projects and jurisdictions.",
  "The hard gaps sit in separation, metals and alloys, magnets, qualification, and workforce.",
  "Active export controls make licensing and qualification timing strategic.",
];

const stageBuckets = [
  {
    id: "operating",
    title: "Operating or mixed evidence",
    description: "At least one stage in routine production, often alongside development assets.",
    matches: ["operating", "commercial-production", "mixed"] as const,
  },
  {
    id: "commissioning",
    title: "Commissioning",
    description: "Start-up milestones reported; routine output and customer qualification not yet visible.",
    matches: ["commissioning"] as const,
  },
  {
    id: "construction",
    title: "Construction",
    description: "Financed and being built, with commissioning expected later.",
    matches: ["construction"] as const,
  },
  {
    id: "announced",
    title: "Announced",
    description: "Planned facility with public scope, but no commissioning evidence yet.",
    matches: ["announced"] as const,
  },
];

const watchPoints = [
  "Iluka Eneabba refinery commissioning, currently expected in 2027.",
  "Stillwater Phase 1a ramp from commissioning to customer deliveries.",
  "Caremag Lacq start-up and first deliveries of recycled and refined oxides.",
  "e-VAC Sumter scaling toward full sintered magnet capacity in early 2026.",
  "Pattern of Chinese rare-earth export-control licensing through 2026.",
];

const evidenceRoom = [
  { href: "/tracker", label: "Tracker", note: "Policy-to-capability matrix" },
  { href: "/projects", label: "Projects", note: "Curated mine-to-magnet facilities" },
  { href: "/applications", label: "Applications", note: "Demand-side dependencies" },
  { href: "/workforce", label: "Workforce", note: "Roles, know-how, bottlenecks" },
  { href: "/timeline", label: "Timeline", note: "Source-backed public events" },
  { href: "/sources", label: "Sources", note: "Primary documents and claims" },
];

export default function Home() {
  const stageCounts = stageBuckets.map((bucket) => ({
    ...bucket,
    count: projects.filter((project) =>
      (bucket.matches as readonly string[]).includes(project.operatingEvidence),
    ).length,
  }));

  const conversionCount = claims.length;
  const sourceCount = sources.length;

  return (
    <main className="text-foreground">
      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            Editorial intelligence &middot; Rare earths and NdFeB magnets
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Rare earths are a processing problem before they are a mining problem.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-ink-soft sm:text-xl">
            China&apos;s position strengthens as the chain moves from ore to
            refined oxides to permanent magnets. This brief tracks where
            non-China capacity is being built, where it remains thin, and why
            process know-how and workforce matter.
          </p>
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            Public beta &middot; {sourceCount} sources &middot; {conversionCount} claims
          </p>
        </div>
      </section>

      <section className="border-b border-hairline bg-paper-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="01 Concentration"
            title="China's share of the magnet chain in 2024."
            lede="The shares rise as the chain moves downstream. Mining is concentrated; refining is more concentrated; finished magnet production is more concentrated still."
          />
          <div className="mt-12 grid gap-6">
            {concentration.map((row) => (
              <div key={row.id} className="grid gap-3 sm:grid-cols-[280px_1fr_auto] sm:items-center sm:gap-6">
                <div className="text-sm font-medium text-foreground">{row.label}</div>
                <div className="h-3 w-full overflow-hidden rounded-sm bg-hairline" aria-hidden="true">
                  <div
                    className="h-full bg-accent"
                    style={{ width: `${row.value}%` }}
                  />
                </div>
                <div className="font-mono text-base tabular-nums text-foreground">
                  {row.value}%
                </div>
              </div>
            ))}
          </div>
          {ieaSource && (
            <p className="mt-10 max-w-2xl font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              Source &middot; {ieaSource.publisher} &middot; Rare Earth Elements, 2026 reading of 2024 shares
            </p>
          )}
        </div>
      </section>

      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader eyebrow="02 Current read" title="Four observations behind this brief." />
          <ul className="mt-10 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-2">
            {currentRead.map((item, i) => (
              <li key={i} className="bg-surface p-6 sm:p-7">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="mt-4 text-sm leading-6 text-ink-soft">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-hairline bg-paper-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="03 Project-stage snapshot"
            title="Where the curated facilities sit today."
            lede={`A count of the ${projects.length} projects in the tracker, grouped by their public operating evidence.`}
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {stageCounts.map((bucket) => (
              <div key={bucket.id} className="bg-surface p-6 sm:p-7">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  {bucket.title}
                </div>
                <div className="mt-4 text-4xl font-medium tabular-nums tracking-tight text-foreground">
                  {bucket.count}
                </div>
                <p className="mt-3 text-sm leading-6 text-ink-soft">
                  {bucket.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/projects"
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-foreground underline-offset-4 hover:underline"
            >
              See the project tracker &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="04 Workforce and process know-how"
            title="Capacity is held by operators, not only by plants."
            lede="Solvent-extraction trains, sintering furnaces, and customer qualification cycles run on tacit judgment held by operators, supervisors, and process engineers. The workforce view tracks the roles and capabilities behind each stage of the chain."
          />
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            <Link
              href="/workforce"
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-foreground underline-offset-4 hover:underline"
            >
              Workforce view &rarr;
            </Link>
            <Link
              href="/chain"
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-foreground underline-offset-4 hover:underline"
            >
              Mine-to-magnet chain &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-paper-deep">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="05 What to watch"
            title="Five forward signals, not recommendations."
          />
          <ol className="mt-10 space-y-4">
            {watchPoints.map((point, i) => (
              <li
                key={i}
                className="grid gap-3 border-t border-hairline pt-4 sm:grid-cols-[60px_1fr] sm:gap-6"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-sm leading-6 text-ink-soft">{point}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
          <SectionHeader
            eyebrow="06 Evidence room"
            title="Where the underlying tracker lives."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
            {evidenceRoom.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group bg-surface p-6 transition-colors hover:bg-paper-deep sm:p-7"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                  {link.label}
                </div>
                <p className="mt-3 text-sm leading-6 text-ink-soft group-hover:text-foreground">
                  {link.note}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
