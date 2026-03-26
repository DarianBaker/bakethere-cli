import type { RegistryComponent } from "../../types";

export const buttonGroup: RegistryComponent = {
  name: "button-group",
  category: "primitives",
  description: "Group buttons into a visually connected row",
  infraDeps: ["tokens", "globals", "utils"],
  componentDeps: [],
  npmDeps: [],
  htmlVariants: [
    {
      name: "default",
      html: `<div class="bt-button-group inline-flex">\n  <button class="inline-flex items-center justify-center font-medium rounded-[var(--bt-radius-md)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] disabled:opacity-[var(--bt-disabled-opacity)] disabled:pointer-events-none bg-transparent text-[var(--bt-accent)] border border-[var(--bt-accent)] hover:bg-[var(--bt-accent-muted)] h-10 px-4 text-sm gap-2">Left</button>\n  <button class="inline-flex items-center justify-center font-medium rounded-[var(--bt-radius-md)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] disabled:opacity-[var(--bt-disabled-opacity)] disabled:pointer-events-none bg-transparent text-[var(--bt-accent)] border border-[var(--bt-accent)] hover:bg-[var(--bt-accent-muted)] h-10 px-4 text-sm gap-2">Middle</button>\n  <button class="inline-flex items-center justify-center font-medium rounded-[var(--bt-radius-md)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] disabled:opacity-[var(--bt-disabled-opacity)] disabled:pointer-events-none bg-transparent text-[var(--bt-accent)] border border-[var(--bt-accent)] hover:bg-[var(--bt-accent-muted)] h-10 px-4 text-sm gap-2">Right</button>\n</div>`,
    },
  ],
  files: [
    {
      name: "ButtonGroup.tsx",
      content: `import { cn } from "@/lib/utils";
import type { ButtonGroupProps } from "./button-group.types";

export function ButtonGroup({ className, children, ...props }: ButtonGroupProps) {
  return (
    <div className={cn("bt-button-group", className)} {...props}>
      {children}
    </div>
  );
}
`,
    },
    {
      name: "button-group.types.ts",
      content: `import type { HTMLAttributes } from "react";

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {}
`,
    },
  ],
};
