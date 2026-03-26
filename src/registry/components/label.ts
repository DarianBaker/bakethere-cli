import type { RegistryComponent } from "../../types";

export const label: RegistryComponent = {
  name: "label",
  category: "primitives",
  description: "Styled form label with required indicator",
  infraDeps: ["tokens", "globals", "utils"],
  componentDeps: [],
  npmDeps: [],
  htmlVariants: [
    {
      name: "default",
      html: `<label class="text-sm font-medium text-[var(--bt-text-primary)] leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Form label</label>`,
    },
  ],
  files: [
    {
      name: "Label.tsx",
      content: `import { cn } from "@/lib/utils";
import type { LabelProps } from "./label.types";

export function Label({
  theme,
  required,
  className,
  children,
  ...props
}: LabelProps) {
  return (
    <label
      data-bt-theme={theme}
      className={cn(
        "text-sm font-medium text-[var(--bt-text-primary)] leading-none",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className
      )}
      {...props}
    >
      {children}
      {required && (
        <span className="ml-1 text-[var(--bt-destructive)]" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}
`,
    },
    {
      name: "label.types.ts",
      content: `import type { LabelHTMLAttributes } from "react";
import type { BtTheme } from "../../types";

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  theme?: BtTheme;
  required?: boolean;
}
`,
    },
  ],
};
