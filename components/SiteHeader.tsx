import Link from "next/link";

const navItems = [
  { href: "/", label: "Brief" },
  { href: "/tracker", label: "Tracker" },
  { href: "/projects", label: "Projects" },
  { href: "/applications", label: "Applications" },
  { href: "/sources", label: "Sources" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-hairline bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-4 sm:flex-row sm:items-center lg:px-10">
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-[0.22em] text-foreground hover:text-muted-foreground"
        >
          Mine-to-Magnet Capability Tracker
        </Link>
        <div className="flex flex-wrap items-center gap-5 lg:gap-8">
          <nav className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground lg:gap-x-6">
            {navItems.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-foreground">
                {n.label}
              </Link>
            ))}
          </nav>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground sm:inline">
            Public beta &middot; May 2026
          </span>
        </div>
      </div>
    </header>
  );
}
