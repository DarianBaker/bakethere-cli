import type { RegistryComponent } from "../../types";

export const tooltip: RegistryComponent = {
  name: "tooltip",
  category: "overlay",
  description: "CSS-only tooltip with directional placement",
  infraDeps: ["tokens", "globals", "utils"],
  componentDeps: [],
  npmDeps: [],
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
