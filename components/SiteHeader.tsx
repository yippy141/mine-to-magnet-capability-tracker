import Link from "next/link";
import { release } from "@/data/critical-minerals/release";

const navItems = [
  { href: "/projects", label: "Projects" },
  { href: "/timeline", label: "Timeline" },
  { href: "/applications", label: "Applications" },
  { href: "/workforce", label: "Workforce" },
  { href: "/briefing", label: "Briefing" },
  { href: "/methodology", label: "Methodology" },
  { href: "/sources", label: "Sources" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-4 sm:flex-row sm:items-center lg:px-10">
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-900 hover:text-zinc-600"
        >
          Mine-to-Magnet Capability Tracker
        </Link>
        <div className="flex flex-wrap items-center gap-5 lg:gap-8">
          <nav className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500 lg:gap-x-6">
            {navItems.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-zinc-900">
                {n.label}
              </Link>
            ))}
          </nav>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500 sm:inline">
            {release.label} &middot; {release.date}
          </span>
        </div>
      </div>
    </header>
  );
}
