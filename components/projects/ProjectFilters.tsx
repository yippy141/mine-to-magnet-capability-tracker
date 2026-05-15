"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Badge } from "@/components/Badge";

export type ProjectFilterEntry = {
  id: string;
  groupId: "operating" | "commissioning" | "construction" | "announced";
  stageIds: string[];
  countries: string[];
  operatingEvidence: string;
  candidate: boolean;
  node: ReactNode;
};

export type ProjectGroupMeta = {
  id: "operating" | "commissioning" | "construction" | "announced";
  label: string;
  lede: string;
};

export type ProjectStageOption = { id: string; name: string };
export type ProjectEvidenceOption = { id: string; label: string };

type FilterChipsProps<T extends string> = {
  legend: string;
  options: { id: T; label: string; count: number }[];
  selected: Set<T>;
  onToggle: (id: T) => void;
};

function FilterChips<T extends string>({
  legend,
  options,
  selected,
  onToggle,
}: FilterChipsProps<T>) {
  return (
    <fieldset className="min-w-0">
      <legend className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
        {legend}
      </legend>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {options.map((o) => {
          const active = selected.has(o.id);
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={active}
              onClick={() => onToggle(o.id)}
              className={
                "inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors " +
                (active
                  ? "border-zinc-800 bg-zinc-900 text-white"
                  : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-900")
              }
            >
              <span>{o.label}</span>
              <span
                className={
                  "rounded-sm px-1 text-[9px] " +
                  (active
                    ? "bg-white/15 text-white"
                    : "bg-zinc-100 text-zinc-500")
                }
              >
                {o.count}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function ProjectFilters({
  entries,
  groups,
  stageOptions,
  evidenceOptions,
  countryOptions,
}: {
  entries: ProjectFilterEntry[];
  groups: ProjectGroupMeta[];
  stageOptions: ProjectStageOption[];
  evidenceOptions: ProjectEvidenceOption[];
  countryOptions: string[];
}) {
  const [selectedStages, setSelectedStages] = useState<Set<string>>(new Set());
  const [selectedCountries, setSelectedCountries] = useState<Set<string>>(
    new Set(),
  );
  const [selectedEvidence, setSelectedEvidence] = useState<Set<string>>(
    new Set(),
  );
  const [selectedStatus, setSelectedStatus] = useState<Set<"core" | "candidate">>(
    new Set(),
  );

  const anyActive =
    selectedStages.size +
      selectedCountries.size +
      selectedEvidence.size +
      selectedStatus.size >
    0;

  const filtered = useMemo(() => {
    return entries.filter((entry) => {
      if (selectedStatus.size > 0) {
        const key = entry.candidate ? "candidate" : "core";
        if (!selectedStatus.has(key)) return false;
      }
      if (selectedEvidence.size > 0) {
        if (!selectedEvidence.has(entry.operatingEvidence)) return false;
      }
      if (selectedStages.size > 0) {
        const hit = entry.stageIds.some((sid) => selectedStages.has(sid));
        if (!hit) return false;
      }
      if (selectedCountries.size > 0) {
        const hit = entry.countries.some((c) => selectedCountries.has(c));
        if (!hit) return false;
      }
      return true;
    });
  }, [
    entries,
    selectedStages,
    selectedCountries,
    selectedEvidence,
    selectedStatus,
  ]);

  const totalCount = entries.length;
  const filteredCount = filtered.length;

  const stageCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of entries) {
      for (const sid of entry.stageIds) {
        counts.set(sid, (counts.get(sid) ?? 0) + 1);
      }
    }
    return counts;
  }, [entries]);

  const countryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of entries) {
      for (const c of entry.countries) {
        counts.set(c, (counts.get(c) ?? 0) + 1);
      }
    }
    return counts;
  }, [entries]);

  const evidenceCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of entries) {
      counts.set(
        entry.operatingEvidence,
        (counts.get(entry.operatingEvidence) ?? 0) + 1,
      );
    }
    return counts;
  }, [entries]);

  const statusCounts = useMemo(() => {
    const counts = { core: 0, candidate: 0 };
    for (const entry of entries) {
      if (entry.candidate) counts.candidate += 1;
      else counts.core += 1;
    }
    return counts;
  }, [entries]);

  function toggle<T extends string>(
    set: Set<T>,
    setter: (next: Set<T>) => void,
    id: T,
  ) {
    const next = new Set(set);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setter(next);
  }

  function clearAll() {
    setSelectedStages(new Set());
    setSelectedCountries(new Set());
    setSelectedEvidence(new Set());
    setSelectedStatus(new Set());
  }

  const visibleByGroup = new Map<
    "operating" | "commissioning" | "construction" | "announced" | "candidate",
    ProjectFilterEntry[]
  >();
  const candidateMatches: ProjectFilterEntry[] = [];
  for (const e of filtered) {
    if (e.candidate) {
      candidateMatches.push(e);
    } else {
      const list = visibleByGroup.get(e.groupId) ?? [];
      list.push(e);
      visibleByGroup.set(e.groupId, list);
    }
  }

  return (
    <div className="space-y-10">
      <div className="space-y-6 border border-zinc-200 bg-white p-5 lg:p-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <FilterChips
            legend="Stage"
            options={stageOptions.map((o) => ({
              id: o.id,
              label: o.name,
              count: stageCounts.get(o.id) ?? 0,
            }))}
            selected={selectedStages}
            onToggle={(id) => toggle(selectedStages, setSelectedStages, id)}
          />
          <FilterChips
            legend="Geography"
            options={countryOptions.map((c) => ({
              id: c,
              label: c,
              count: countryCounts.get(c) ?? 0,
            }))}
            selected={selectedCountries}
            onToggle={(id) =>
              toggle(selectedCountries, setSelectedCountries, id)
            }
          />
          <FilterChips
            legend="Operating evidence"
            options={evidenceOptions.map((o) => ({
              id: o.id,
              label: o.label,
              count: evidenceCounts.get(o.id) ?? 0,
            }))}
            selected={selectedEvidence}
            onToggle={(id) =>
              toggle(selectedEvidence, setSelectedEvidence, id)
            }
          />
          <FilterChips<"core" | "candidate">
            legend="Status"
            options={[
              { id: "core", label: "Core tracker", count: statusCounts.core },
              {
                id: "candidate",
                label: "Candidate watchlist",
                count: statusCounts.candidate,
              },
            ]}
            selected={selectedStatus}
            onToggle={(id) => toggle(selectedStatus, setSelectedStatus, id)}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
            {anyActive
              ? `${filteredCount} of ${totalCount} entries`
              : `${totalCount} entries`}
          </div>
          {anyActive && (
            <button
              type="button"
              onClick={clearAll}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-600 underline decoration-zinc-300 underline-offset-4 hover:text-zinc-900 hover:decoration-zinc-700"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {filteredCount === 0 ? (
        <div className="border border-dashed border-zinc-300 bg-white p-10 text-center text-sm text-zinc-600">
          No projects match the current filters.{" "}
          <button
            type="button"
            onClick={clearAll}
            className="underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-700"
          >
            Clear filters
          </button>
          .
        </div>
      ) : (
        <>
          {groups.map((group) => {
            const items = visibleByGroup.get(group.id) ?? [];
            if (items.length === 0) return null;
            return (
              <section key={group.id} id={`projects-${group.id}`}>
                <div className="mb-5 flex flex-col gap-2 border-b border-zinc-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="text-lg font-medium tracking-tight text-zinc-900">
                      {group.label}
                    </h3>
                    <p className="mt-1 max-w-3xl text-sm leading-6 text-zinc-600">
                      {group.lede}
                    </p>
                  </div>
                  <Badge tone="subtle">{items.length} entries</Badge>
                </div>
                <div className="border-t border-zinc-200">
                  {items.map((e) => (
                    <div key={e.id}>{e.node}</div>
                  ))}
                </div>
              </section>
            );
          })}

          {candidateMatches.length > 0 && (
            <section id="candidate-watchlist">
              <div className="mb-5 border-b border-zinc-200 pb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-medium tracking-tight text-zinc-900">
                    Candidate watchlist
                  </h3>
                  <Badge tone="subtle">{candidateMatches.length} entries</Badge>
                </div>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-600">
                  These entries have credible public source trails but remain
                  visually separate from the core tracker until the operating
                  evidence, source depth, or strategic fit is cleaner.
                </p>
              </div>
              <div className="border-t border-dashed border-zinc-300">
                {candidateMatches.map((e) => (
                  <div key={e.id}>{e.node}</div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
