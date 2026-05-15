"use client";

import { useMemo, useState, type ReactNode } from "react";
import { SectionHeader } from "@/components/SectionHeader";

export type SourceExplorerGroup = {
  type: string;
  label: string;
  blurb: string;
  items: {
    id: string;
    searchText: string;
    node: ReactNode;
  }[];
};

export function SourcesExplorer({ groups }: { groups: SourceExplorerGroup[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    if (!normalizedQuery) {
      return groups.map((g) => ({ ...g, matches: g.items }));
    }
    return groups.map((g) => ({
      ...g,
      matches: g.items.filter((item) =>
        item.searchText.includes(normalizedQuery),
      ),
    }));
  }, [groups, normalizedQuery]);

  const totalMatches = filteredGroups.reduce(
    (n, g) => n + g.matches.length,
    0,
  );
  const totalSources = groups.reduce((n, g) => n + g.items.length, 0);
  const nonEmptyGroups = filteredGroups.filter((g) => g.matches.length > 0);

  return (
    <>
      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-8 lg:px-10">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <label className="block">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                Search sources
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="title, publisher, notes, type, geography, mineral"
                className="mt-3 w-full rounded-sm border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-700 focus:outline-none focus:ring-0"
              />
            </label>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
              {normalizedQuery
                ? `${totalMatches} of ${totalSources} sources`
                : `${totalSources} sources`}
            </div>
          </div>
        </div>
      </section>

      {nonEmptyGroups.length === 0 ? (
        <section className="border-b border-zinc-200 bg-white">
          <div className="mx-auto max-w-6xl px-6 py-20 text-sm leading-6 text-zinc-600 lg:px-10">
            No sources match &ldquo;{query}&rdquo;. Try a different keyword or
            clear the search.
          </div>
        </section>
      ) : (
        nonEmptyGroups.map((group, idx) => (
          <section
            key={group.type}
            className={
              "border-b border-zinc-200 " +
              (idx % 2 === 0 ? "bg-zinc-50" : "bg-white")
            }
          >
            <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-20">
              <SectionHeader
                eyebrow={String(idx + 1).padStart(2, "0") + " " + group.label}
                title={group.label}
                lede={group.blurb}
              />
              <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                {group.matches.length} of {group.items.length} source
                {group.items.length === 1 ? "" : "s"}
              </div>
              <ul className="mt-8 grid gap-4 lg:grid-cols-2">
                {group.matches.map((item) => (
                  <li key={item.id}>{item.node}</li>
                ))}
              </ul>
            </div>
          </section>
        ))
      )}
    </>
  );
}
