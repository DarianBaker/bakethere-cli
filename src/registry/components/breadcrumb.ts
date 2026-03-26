import type { RegistryComponent } from "../../types";

export const breadcrumb: RegistryComponent = {
  name: "breadcrumb",
  category: "navigation",
  description: "Navigation breadcrumb with separator and current page",
  infraDeps: ["tokens", "globals", "utils"],
  componentDeps: [],
  npmDeps: [],
  htmlVariants: [
    {
      name: "3 items with separators",
      html: `<nav aria-label="Breadcrumb">
  <ol class="flex flex-wrap items-center gap-1.5 text-sm text-[var(--bt-text-muted)]">
    <li>
      <a href="#" class="transition-colors hover:text-[var(--bt-text-primary)]">Home</a>
    </li>
    <li aria-hidden="true" class="text-[var(--bt-text-muted)]">/</li>
    <li>
      <a href="#" class="transition-colors hover:text-[var(--bt-text-primary)]">Components</a>
    </li>
    <li aria-hidden="true" class="text-[var(--bt-text-muted)]">/</li>
    <li aria-current="page" class="font-medium text-[var(--bt-text-primary)]">Breadcrumb</li>
  </ol>
</nav>`,
    },
  ],
  files: [
    {
      name: "Breadcrumb.tsx",
      content: `import { cn } from "@/lib/utils";
import type {
  BreadcrumbProps,
  BreadcrumbItemProps,
  BreadcrumbSeparatorProps,
} from "./breadcrumb.types";

export function Breadcrumb({ className, children, ...props }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("", className)} {...props}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[var(--bt-text-muted)]">
        {children}
      </ol>
    </nav>
  );
}

export function BreadcrumbItem({
  href,
  isCurrentPage = false,
  className,
  children,
  ...props
}: BreadcrumbItemProps) {
  if (isCurrentPage) {
    return (
      <li aria-current="page" className={cn("font-medium text-[var(--bt-text-primary)]", className)}>
        {children}
      </li>
    );
  }
  return (
    <li className={cn("", className)}>
      <a
        href={href}
        className="transition-colors hover:text-[var(--bt-text-primary)]"
        {...props}
      >
        {children}
      </a>
    </li>
  );
}

export function BreadcrumbSeparator({
  separator = "/",
  className,
  ...props
}: BreadcrumbSeparatorProps) {
  return (
    <li aria-hidden="true" className={cn("text-[var(--bt-text-muted)]", className)} {...props}>
      {separator}
    </li>
  );
}
`,
    },
    {
      name: "breadcrumb.types.ts",
      content: `import type { HTMLAttributes, AnchorHTMLAttributes } from "react";

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {}

export interface BreadcrumbItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href?: string;
  isCurrentPage?: boolean;
}

export interface BreadcrumbSeparatorProps extends HTMLAttributes<HTMLLIElement> {
  separator?: string;
}
`,
    },
  ],
};
