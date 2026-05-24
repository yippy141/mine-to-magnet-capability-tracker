import Link from "next/link";
import { sources } from "@/data/critical-minerals/sources";
import { claims } from "@/data/critical-minerals/claims";
import { initiatives } from "@/data/critical-minerals/initiatives";

const secondaryLinks = [
  { href: "/chain", label: "Chain" },
  { href: "/workforce", label: "Workforce" },
  { href: "/timeline", label: "Timeline" },
  { href: "/methodology", label: "Methodology" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-paper-deep">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
        <div className="grid gap-6 text-xs leading-6 text-muted-foreground lg:grid-cols-[2fr_1fr] lg:gap-12">
          <p>
            Mine-to-Magnet Capability Tracker is a public beta and static
            editorial snapshot focused on rare earths and NdFeB permanent
            magnets. Public claims are tied to source references with
            confidence and evidence-status labels.
          </p>
          <div className="space-y-3">
            <div className="font-mono uppercase tracking-[0.22em]">
              Public beta &middot; {sources.length} sources &middot;{" "}
              {claims.length} claims &middot; {initiatives.length} initiatives
            </div>
            <nav className="flex flex-wrap gap-x-4 gap-y-2 font-mono uppercase tracking-[0.22em]">
              {secondaryLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
