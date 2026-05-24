"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { capabilities } from "@/data/critical-minerals/capabilities";
import { roles } from "@/data/critical-minerals/roles";
import { supplyChainStages } from "@/data/critical-minerals/supply-chain-stages";

type Position = { top: number; left: number; width: number };

type StageDetail = {
  id: string;
  name: string;
  order: number;
  description: string;
  capabilities: { id: string; name: string; transferability: string }[];
  roles: { id: string; title: string; severity: string }[];
};

export function SupplyChainPopover() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [position, setPosition] = useState<Position | null>(null);

  const stageDetails = useMemo<Record<string, StageDetail>>(() => {
    const map: Record<string, StageDetail> = {};
    for (const stage of supplyChainStages) {
      map[stage.id] = {
        id: stage.id,
        name: stage.name,
        order: stage.order,
        description: stage.description,
        capabilities: capabilities
          .filter((c) => c.stageIds.includes(stage.id))
          .map((c) => ({
            id: c.id,
            name: c.name,
            transferability: c.transferability,
          })),
        roles: roles
          .filter((r) => r.stageIds.includes(stage.id))
          .map((r) => ({ id: r.id, title: r.title, severity: r.severity })),
      };
    }
    return map;
  }, []);

  useEffect(() => {
    const container = containerRef.current?.parentElement;
    if (!container) return;
    const nodes = Array.from(
      container.querySelectorAll<HTMLElement | SVGElement>("[data-stage-id]"),
    );

    const open = (el: HTMLElement | SVGElement) => {
      const id = el.getAttribute("data-stage-id");
      if (!id) return;
      const rect = el.getBoundingClientRect();
      const parentRect = container.getBoundingClientRect();
      setActiveId(id);
      setPosition({
        top: rect.bottom - parentRect.top + 12,
        left: rect.left - parentRect.left + rect.width / 2,
        width: Math.max(280, Math.min(360, rect.width * 2)),
      });
    };

    const close = () => {
      setActiveId(null);
      setPosition(null);
    };

    const onEnter = (e: Event) =>
      open(e.currentTarget as HTMLElement | SVGElement);
    const onFocus = (e: Event) =>
      open(e.currentTarget as HTMLElement | SVGElement);
    const onLeave = () => close();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    nodes.forEach((node) => {
      node.addEventListener("mouseenter", onEnter);
      node.addEventListener("focusin", onFocus);
      node.addEventListener("mouseleave", onLeave);
      node.addEventListener("focusout", onLeave);
    });
    document.addEventListener("keydown", onKey);

    return () => {
      nodes.forEach((node) => {
        node.removeEventListener("mouseenter", onEnter);
        node.removeEventListener("focusin", onFocus);
        node.removeEventListener("mouseleave", onLeave);
        node.removeEventListener("focusout", onLeave);
      });
      document.removeEventListener("keydown", onKey);
    };
  }, [stageDetails]);

  const active = activeId ? stageDetails[activeId] : null;

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0">
      {active && position && (
        <div
          role="dialog"
          aria-label={`${active.name} detail`}
          className="pointer-events-auto absolute z-10 -translate-x-1/2 border border-hairline-strong bg-surface p-5 shadow-sm"
          style={{
            top: position.top,
            left: position.left,
            width: position.width,
          }}
        >
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            Stage {String(active.order).padStart(2, "0")}
          </div>
          <h3 className="mt-2 text-base font-medium tracking-tight text-foreground">
            {active.name}
          </h3>
          <p className="mt-2 text-xs leading-5 text-ink-soft">
            {active.description}
          </p>
          {active.capabilities.length > 0 && (
            <div className="mt-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                Capabilities
              </div>
              <ul className="mt-2 space-y-1 text-xs leading-5 text-ink-soft">
                {active.capabilities.map((c) => (
                  <li key={c.id} className="flex items-baseline gap-2">
                    <span>{c.name}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      {c.transferability} transfer
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {active.roles.length > 0 && (
            <div className="mt-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                Role bottlenecks
              </div>
              <ul className="mt-2 space-y-1 text-xs leading-5 text-ink-soft">
                {active.roles.map((r) => (
                  <li key={r.id} className="flex items-baseline gap-2">
                    <span>{r.title}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      {r.severity}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
