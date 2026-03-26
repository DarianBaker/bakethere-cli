import type { RegistryComponent } from "../../types";

export const header: RegistryComponent = {
  name: "header",
  category: "layout",
  description: "Page header with navigation and action slots",
  infraDeps: ["tokens", "globals", "provider", "utils"],
  componentDeps: [],
  npmDeps: [],
  htmlVariants: [
    {
      name: "bordered with brand, nav, and actions",
      html: `<header class="w-full z-30 relative bg-[var(--bt-bg-base)] border-b border-[var(--bt-border)]">
  <div class="flex items-center h-14 px-4 gap-4">
    <div class="flex items-center gap-2 shrink-0">
      <span class="text-sm font-semibold text-[var(--bt-text-primary)]">BakeThere</span>
    </div>
    <nav class="flex-1 flex items-center gap-1">
      <a href="#" class="inline-flex items-center px-3 py-1.5 text-sm text-[var(--bt-text-muted)] hover:text-[var(--bt-text-primary)] transition-colors rounded-[var(--bt-radius-sm)] hover:bg-[var(--bt-hover-bg)]">Docs</a>
      <a href="#" class="inline-flex items-center px-3 py-1.5 text-sm text-[var(--bt-text-muted)] hover:text-[var(--bt-text-primary)] transition-colors rounded-[var(--bt-radius-sm)] hover:bg-[var(--bt-hover-bg)]">Components</a>
      <a href="#" class="inline-flex items-center px-3 py-1.5 text-sm text-[var(--bt-text-muted)] hover:text-[var(--bt-text-primary)] transition-colors rounded-[var(--bt-radius-sm)] hover:bg-[var(--bt-hover-bg)]">Blog</a>
    </nav>
    <div class="flex items-center gap-2 ml-auto shrink-0">
      <button type="button" class="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-[var(--bt-radius-md)] border border-[var(--bt-border)] text-[var(--bt-text-primary)] bg-transparent hover:bg-[var(--bt-hover-bg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)]">
        Get Started
      </button>
    </div>
  </div>
</header>`,
    },
  ],
  files: [
    {
      name: "Header.tsx",
      content: `"use client";

import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { useBakeThereTheme } from "../../provider";
import type { HeaderProps, HeaderBrandProps, HeaderNavProps, HeaderActionsProps } from "./header.types";

export function Header({
  sticky = false,
  variant = "bordered",
  scrollFade = false,
  theme,
  className,
  children,
  ...props
}: HeaderProps) {
  const { theme: contextTheme } = useBakeThereTheme();
  const activeTheme = theme ?? contextTheme;
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!scrollFade || !el) return;

    // Walk up the DOM to find the nearest scrollable ancestor.
    // Terminates when el becomes null (reached top of the tree without finding one).
    let scrollEl: Element | null = el.parentElement;
    while (scrollEl) {
      const { overflowY } = window.getComputedStyle(scrollEl);
      // "overlay" is a legacy WebKit alias for "scroll"; harmless to include.
      if (overflowY === "auto" || overflowY === "scroll" || overflowY === "overlay") break;
      scrollEl = scrollEl.parentElement;
    }

    // Use found container, or fall back to window (e.g. full-page layouts).
    const target: Element | Window = scrollEl ?? window;

    const getScrollTop = () =>
      target instanceof Window ? target.scrollY : (target as Element).scrollTop;

    const handle = () => setScrolled(getScrollTop() > 20);

    // Initialize immediately — container may already be scrolled on mount.
    handle();

    target.addEventListener("scroll", handle, { passive: true });
    return () => target.removeEventListener("scroll", handle);
  }, [scrollFade]);

  const visible = !scrollFade || scrolled;

  return (
    <header
      ref={headerRef}
      data-bt-theme={activeTheme}
      style={scrollFade ? { transition: "background 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease" } : undefined}
      className={cn(
        "w-full z-30",
        sticky ? "sticky top-0" : "relative",
        visible ? "bg-[var(--bt-bg-base)]" : "bg-transparent",
        variant === "bordered" && visible && "border-b border-[var(--bt-border)]",
        variant === "elevated" && visible && "shadow-[var(--bt-shadow-sm)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center h-14 px-4 gap-4">
        {children}
      </div>
    </header>
  );
}

export function HeaderBrand({ className, children, ...props }: HeaderBrandProps) {
  return (
    <div className={cn("flex items-center gap-2 shrink-0", className)} {...props}>
      {children}
    </div>
  );
}

export function HeaderNav({ className, children, ...props }: HeaderNavProps) {
  return (
    <nav className={cn("flex-1 flex items-center gap-1", className)} {...props}>
      {children}
    </nav>
  );
}

export function HeaderActions({ className, children, ...props }: HeaderActionsProps) {
  return (
    <div className={cn("flex items-center gap-2 ml-auto shrink-0", className)} {...props}>
      {children}
    </div>
  );
}
`,
    },
    {
      name: "header.types.ts",
      content: `import type { HTMLAttributes } from "react";
import type { BtTheme } from "../../types";

export interface HeaderProps extends HTMLAttributes<HTMLElement> {
  sticky?: boolean;
  variant?: "flat" | "bordered" | "elevated";
  scrollFade?: boolean;
  theme?: BtTheme;
}

export interface HeaderBrandProps extends HTMLAttributes<HTMLDivElement> {}
export interface HeaderNavProps extends HTMLAttributes<HTMLElement> {}
export interface HeaderActionsProps extends HTMLAttributes<HTMLDivElement> {}
`,
    },
  ],
};
