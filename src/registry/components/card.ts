import type { RegistryComponent } from "../../types";

export const card: RegistryComponent = {
  name: "card",
  category: "display",
  description: "Content container with header, content, and footer sections",
  infraDeps: ["tokens", "globals", "utils"],
  componentDeps: [],
  npmDeps: [],
  files: [
    {
      name: "Card.tsx",
      content: `import { cn } from "@/lib/utils";
import type { CardProps, CardHeaderProps, CardContentProps, CardFooterProps } from "./card.types";

export function Card({ theme, className, children, ...props }: CardProps) {
  return (
    <div
      {...(theme ? { "data-bt-theme": theme } : {})}
      className={cn(
        "rounded-[var(--bt-radius-lg)] border border-[var(--bt-border)]",
        "bg-[var(--bt-bg-surface)] shadow-[var(--bt-shadow-sm)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className, children, ...props }: CardHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-1.5 p-6", className)} {...props}>
      {children}
    </div>
  );
}

export function CardContent({ className, children, ...props }: CardContentProps) {
  return (
    <div className={cn("p-6 pt-0", className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className, children, ...props }: CardFooterProps) {
  return (
    <div className={cn("flex items-center p-6 pt-0", className)} {...props}>
      {children}
    </div>
  );
}
`,
    },
    {
      name: "card.types.ts",
      content: `import type { HTMLAttributes } from "react";
import type { BtTheme } from "../../types";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  theme?: BtTheme;
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}
export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}
export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}
`,
    },
  ],
  htmlVariants: [
    {
      name: "default",
      html: `<div class="rounded-[var(--bt-radius-lg)] border border-[var(--bt-border)] bg-[var(--bt-bg-surface)] shadow-[var(--bt-shadow-sm)]">
  <div class="flex flex-col gap-1.5 p-6">
    <p class="font-semibold text-[var(--bt-text-primary)]">Card Title</p>
    <p class="text-sm text-[var(--bt-text-secondary)]">Card description goes here</p>
  </div>
  <div class="p-6 pt-0">
    <p class="text-sm text-[var(--bt-text-secondary)]">This is the card content area.</p>
  </div>
  <div class="flex items-center p-6 pt-0">
    <span class="text-xs text-[var(--bt-text-muted)]">Footer</span>
  </div>
</div>`,
    },
  ],
};
