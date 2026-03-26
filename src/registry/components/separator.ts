import type { RegistryComponent } from "../../types";

export const separator: RegistryComponent = {
  name: "separator",
  category: "display",
  description: "Horizontal or vertical visual divider",
  infraDeps: ["tokens", "globals", "utils"],
  componentDeps: [],
  npmDeps: [],
  files: [
    {
      name: "Separator.tsx",
      content: `import { cn } from "@/lib/utils";
import type { SeparatorProps } from "./separator.types";

export function Separator({
  orientation = "horizontal",
  theme,
  className,
  ...props
}: SeparatorProps) {
  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        {...(theme ? { "data-bt-theme": theme } : {})}
        className={cn("inline-block w-px self-stretch bg-[var(--bt-border)]", className)}
        {...props}
      />
    );
  }

  return (
    <hr
      role="separator"
      {...(theme ? { "data-bt-theme": theme } : {})}
      className={cn("border-0 border-t border-[var(--bt-border)] w-full", className)}
      {...props}
    />
  );
}
`,
    },
    {
      name: "separator.types.ts",
      content: `import type { HTMLAttributes } from "react";
import type { BtTheme } from "../../types";

export type SeparatorOrientation = "horizontal" | "vertical";

export interface SeparatorProps extends HTMLAttributes<HTMLElement> {
  orientation?: SeparatorOrientation;
  theme?: BtTheme;
}
`,
    },
  ],
  htmlVariants: [
    {
      name: "horizontal",
      html: `<hr role="separator" class="border-0 border-t border-[var(--bt-border)] w-full" />`,
    },
    {
      name: "vertical",
      html: `<div style="display: inline-flex; height: 2rem; align-items: stretch;"><div role="separator" aria-orientation="vertical" class="inline-block w-px self-stretch bg-[var(--bt-border)]"></div></div>`,
    },
  ],
};
