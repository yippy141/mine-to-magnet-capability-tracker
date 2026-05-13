import Link from "next/link";

const navItems = [
  { href: "/projects", label: "Projects" },
  { href: "/methodology", label: "Methodology" },
  { href: "/sources", label: "Sources" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 lg:px-10">
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-900 hover:text-zinc-600"
        >
          Mine-to-Magnet Capability Tracker
        </Link>
        <div className="flex items-center gap-5 lg:gap-8">
          <nav className="flex gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500 lg:gap-6">
            {navItems.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-zinc-900">
                {n.label}
              </Link>
            ))}
          </nav>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500 sm:inline">
            V0 &middot; 2026-05-11
          </span>
        </div>
      </div>
    </header>
  );
}
