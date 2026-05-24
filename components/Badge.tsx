import type { ReactNode } from "react";

export type BadgeTone =
  | "neutral"
  | "subtle"
  | "positive"
  | "info"
  | "caution"
  | "warning"
  | "critical";

const toneClasses: Record<BadgeTone, string> = {
  neutral: "bg-paper-deep text-ink-soft ring-hairline",
  subtle: "bg-surface text-muted-foreground ring-hairline",
  positive: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  info: "bg-sky-50 text-sky-800 ring-sky-200",
  caution: "bg-amber-50 text-amber-900 ring-amber-200",
  warning: "bg-orange-50 text-orange-900 ring-orange-200",
  critical: "bg-red-50 text-red-800 ring-red-200",
};

export function Badge({
  children,
  tone = "neutral",
  size = "sm",
}: {
  children: ReactNode;
  tone?: BadgeTone;
  size?: "xs" | "sm";
}) {
  const sizeClasses =
    size === "xs"
      ? "px-1.5 py-0.5 text-[10px]"
      : "px-2 py-0.5 text-[11px]";
  return (
    <span
      className={
        "inline-flex items-center gap-1 rounded-sm font-mono uppercase tracking-wider whitespace-nowrap ring-1 ring-inset " +
        sizeClasses +
        " " +
        toneClasses[tone]
      }
    >
      {children}
    </span>
  );
}
