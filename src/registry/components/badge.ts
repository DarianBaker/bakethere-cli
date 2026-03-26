import type { RegistryComponent } from "../../types";

export const badge: RegistryComponent = {
  name: "badge",
  category: "display",
  description: "Small status indicator with semantic color variants",
  infraDeps: ["tokens", "globals", "utils"],
  componentDeps: [],
  npmDeps: [],
  files: [
    {
      name: "Badge.tsx",
      content: `import { cn } from "@/lib/utils";
import type { BadgeProps } from "./badge.types";

const variantClasses: Record<string, string> = {
  default: "bg-[var(--bt-accent-muted)] text-[var(--bt-accent)] border-transparent",
  secondary: "bg-[var(--bt-bg-muted)] text-[var(--bt-text-secondary)] border-transparent",
  destructive: "bg-[var(--bt-destructive-bg)] text-[var(--bt-destructive)] border-transparent",
  outline: "bg-transparent text-[var(--bt-text-primary)] border-[var(--bt-border)]",
};

const sizeClasses: Record<string, string> = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-0.5 text-sm",
};

export function Badge({
  variant = "default",
  size = "sm",
  theme,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      {...(theme ? { "data-bt-theme": theme } : {})}
      className={cn(
        "inline-flex items-center font-medium border rounded-[var(--bt-radius-full)]",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
`,
    },
    {
      name: "badge.types.ts",
      content: `import type { HTMLAttributes } from "react";
import type { BtTheme } from "../../types";

export type BadgeVariant = "default" | "secondary" | "destructive" | "outline";
export type BadgeSize = "sm" | "md";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  theme?: BtTheme;
}
`,
    },
  ],
  htmlVariants: [
    {
      name: "default",
      html: `<span class="inline-flex items-center font-medium border rounded-[var(--bt-radius-full)] bg-[var(--bt-accent-muted)] text-[var(--bt-accent)] border-transparent px-2 py-0.5 text-xs">Badge</span>`,
    },
    {
      name: "secondary",
      html: `<span class="inline-flex items-center font-medium border rounded-[var(--bt-radius-full)] bg-[var(--bt-bg-muted)] text-[var(--bt-text-secondary)] border-transparent px-2 py-0.5 text-xs">Badge</span>`,
    },
    {
      name: "destructive",
      html: `<span class="inline-flex items-center font-medium border rounded-[var(--bt-radius-full)] bg-[var(--bt-destructive-bg)] text-[var(--bt-destructive)] border-transparent px-2 py-0.5 text-xs">Destructive</span>`,
    },
    {
      name: "outline",
      html: `<span class="inline-flex items-center font-medium border rounded-[var(--bt-radius-full)] bg-transparent text-[var(--bt-text-primary)] border-[var(--bt-border)] px-2 py-0.5 text-xs">Outline</span>`,
    },
    {
      name: "size: md",
      html: `<span class="inline-flex items-center font-medium border rounded-[var(--bt-radius-full)] bg-[var(--bt-accent-muted)] text-[var(--bt-accent)] border-transparent px-2.5 py-0.5 text-sm">Medium</span>`,
    },
  ],
};
