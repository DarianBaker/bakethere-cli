import type { RegistryComponent } from "../../types";

export const tooltip: RegistryComponent = {
  name: "tooltip",
  category: "overlay",
  description: "CSS-only tooltip with directional placement",
  infraDeps: ["tokens", "globals", "utils"],
  componentDeps: [],
  npmDeps: [],
  htmlVariants: [
    {
      name: "top (default)",
      html: `<div class="bt-tooltip-wrapper relative inline-block">
  <button type="button" class="inline-flex items-center px-3 py-1.5 text-sm border border-[var(--bt-border)] rounded-[var(--bt-radius-md)] bg-[var(--bt-bg-base)] text-[var(--bt-text-primary)]">
    Hover me
  </button>
  <div data-bt-tooltip="" data-side="top" role="tooltip">
    Tooltip content
  </div>
</div>`,
    },
    {
      name: "bottom",
      html: `<div class="bt-tooltip-wrapper relative inline-block">
  <button type="button" class="inline-flex items-center px-3 py-1.5 text-sm border border-[var(--bt-border)] rounded-[var(--bt-radius-md)] bg-[var(--bt-bg-base)] text-[var(--bt-text-primary)]">
    Hover me
  </button>
  <div data-bt-tooltip="" data-side="bottom" role="tooltip">
    Tooltip below
  </div>
</div>`,
    },
  ],
  files: [
    {
      name: "Tooltip.tsx",
      content: `import { cn } from "@/lib/utils";
import type { TooltipProps } from "./tooltip.types";

export function Tooltip({
  content,
  side = "top",
  delay = 0,
  theme,
  className,
  children,
}: TooltipProps) {
  return (
    <div
      className={cn("bt-tooltip-wrapper relative inline-block", className)}
      {...(theme ? { "data-bt-theme": theme } : {})}
    >
      {children}
      <div
        data-bt-tooltip=""
        data-side={side}
        role="tooltip"
        style={delay ? { transitionDelay: \`\${delay}ms\` } : undefined}
      >
        {content}
      </div>
    </div>
  );
}
`,
    },
    {
      name: "tooltip.types.ts",
      content: `import type { HTMLAttributes, ReactNode } from "react";
import type { BtTheme } from "../../types";

export type TooltipSide = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  content: ReactNode;
  side?: TooltipSide;
  delay?: number;
  theme?: BtTheme;
  className?: string;
  children: ReactNode;
}
`,
    },
  ],
};
