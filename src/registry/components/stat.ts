import type { RegistryComponent } from "../../types";

export const stat: RegistryComponent = {
  name: "stat",
  category: "display",
  description: "Metric display with label, value, and optional delta",
  infraDeps: ["tokens", "globals", "utils"],
  componentDeps: [],
  npmDeps: [],
  files: [
    {
      name: "Stat.tsx",
      content: `import { cn } from "@/lib/utils";
import type { StatProps } from "./stat.types";

const trendColorMap: Record<string, string> = {
  up:      "var(--bt-success)",
  down:    "var(--bt-destructive)",
  neutral: "var(--bt-text-muted)",
};

export function Stat({
  value,
  label,
  delta,
  trend = "neutral",
  description,
  theme,
  className,
}: StatProps) {
  return (
    <div
      {...(theme ? { "data-bt-theme": theme } : {})}
      className={cn("flex flex-col gap-1", className)}
    >
      <p className="text-sm font-medium text-[var(--bt-text-muted)]">{label}</p>
      <p className="text-3xl font-bold text-[var(--bt-text-primary)]">{value}</p>
      {delta && (
        <p className="text-sm font-medium" style={{ color: trendColorMap[trend] }}>
          {delta}
        </p>
      )}
      {description && (
        <p className="text-xs text-[var(--bt-text-muted)]">{description}</p>
      )}
    </div>
  );
}
`,
    },
    {
      name: "stat.types.ts",
      content: `import type { BtTheme } from "../../types";

export type StatTrend = "up" | "down" | "neutral";

export interface StatProps {
  value: string | number;
  label: string;
  delta?: string;
  trend?: StatTrend;
  description?: string;
  theme?: BtTheme;
  className?: string;
}
`,
    },
  ],
  htmlVariants: [
    {
      name: "default",
      html: `<div class="flex flex-col gap-1">
  <p class="text-sm font-medium text-[var(--bt-text-muted)]">Total Revenue</p>
  <p class="text-3xl font-bold text-[var(--bt-text-primary)]">$12,480</p>
</div>`,
    },
    {
      name: "trend: up",
      html: `<div class="flex flex-col gap-1">
  <p class="text-sm font-medium text-[var(--bt-text-muted)]">Total Revenue</p>
  <p class="text-3xl font-bold text-[var(--bt-text-primary)]">$12,480</p>
  <p class="text-sm font-medium" style="color: var(--bt-success)">+12.5% from last month</p>
</div>`,
    },
    {
      name: "trend: down",
      html: `<div class="flex flex-col gap-1">
  <p class="text-sm font-medium text-[var(--bt-text-muted)]">Churn Rate</p>
  <p class="text-3xl font-bold text-[var(--bt-text-primary)]">3.2%</p>
  <p class="text-sm font-medium" style="color: var(--bt-destructive)">-0.4% from last month</p>
</div>`,
    },
  ],
};
