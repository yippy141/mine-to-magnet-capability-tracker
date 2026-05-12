import { sources } from "@/data/critical-minerals/sources";
import { claims } from "@/data/critical-minerals/claims";
import { initiatives } from "@/data/critical-minerals/initiatives";

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-100">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
        <div className="grid gap-6 text-xs leading-6 text-zinc-500 lg:grid-cols-[2fr_1fr] lg:gap-12">
          <p>
            Mine-to-Magnet Capability Tracker, V0. Editorial scope is limited
            to rare earths and NdFeB permanent magnets. Public claims are tied
            to source references with confidence and evidence-status labels.
            Working-name initiatives are flagged with low confidence pending
            primary citation. No confidential or private content is published.
          </p>
          <div className="font-mono uppercase tracking-[0.22em]">
            Static V0 &middot; {sources.length} sources &middot;{" "}
            {claims.length} claims &middot; {initiatives.length} initiatives
          </div>
        </div>
      </div>
    </footer>
  );
}
