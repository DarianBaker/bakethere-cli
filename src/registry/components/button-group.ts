import type { RegistryComponent } from "../../types";

export const buttonGroup: RegistryComponent = {
  name: "button-group",
  category: "primitives",
  description: "Group buttons into a visually connected row",
  infraDeps: ["tokens", "globals", "utils"],
  componentDeps: [],
  npmDeps: [],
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
