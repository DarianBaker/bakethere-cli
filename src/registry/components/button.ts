import type { RegistryComponent } from "../../types";

export const button: RegistryComponent = {
  name: "button",
  category: "primitives",
  description: "Accessible button with variants, sizes, and loading state",
  infraDeps: ["tokens", "globals", "provider", "utils"],
  componentDeps: [],
  npmDeps: [],
  htmlVariants: [
    {
      name: "solid (default)",
      html: `<button class="inline-flex items-center justify-center font-medium rounded-[var(--bt-radius-md)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] disabled:opacity-[var(--bt-disabled-opacity)] disabled:pointer-events-none bg-[var(--bt-accent)] text-[var(--bt-text-inverse)] hover:bg-[var(--bt-accent-hover)] border border-transparent h-10 px-4 text-sm gap-2">Button</button>`,
    },
    {
      name: "outline",
      html: `<button class="inline-flex items-center justify-center font-medium rounded-[var(--bt-radius-md)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] disabled:opacity-[var(--bt-disabled-opacity)] disabled:pointer-events-none bg-transparent text-[var(--bt-accent)] border border-[var(--bt-accent)] hover:bg-[var(--bt-accent-muted)] h-10 px-4 text-sm gap-2">Button</button>`,
    },
    {
      name: "ghost",
      html: `<button class="inline-flex items-center justify-center font-medium rounded-[var(--bt-radius-md)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] disabled:opacity-[var(--bt-disabled-opacity)] disabled:pointer-events-none bg-transparent text-[var(--bt-text-primary)] border border-transparent hover:bg-[var(--bt-hover-bg)] h-10 px-4 text-sm gap-2">Button</button>`,
    },
    {
      name: "link",
      html: `<button class="inline-flex items-center justify-center font-medium rounded-[var(--bt-radius-md)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] disabled:opacity-[var(--bt-disabled-opacity)] disabled:pointer-events-none bg-transparent text-[var(--bt-accent)] border border-transparent underline-offset-4 hover:underline h-10 px-4 text-sm gap-2">Button</button>`,
    },
    {
      name: "destructive",
      html: `<button class="inline-flex items-center justify-center font-medium rounded-[var(--bt-radius-md)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] disabled:opacity-[var(--bt-disabled-opacity)] disabled:pointer-events-none bg-[var(--bt-destructive-bg)] text-[var(--bt-destructive)] border border-[var(--bt-destructive)] hover:opacity-80 h-10 px-4 text-sm gap-2">Delete</button>`,
    },
    {
      name: "size: sm",
      html: `<button class="inline-flex items-center justify-center font-medium rounded-[var(--bt-radius-md)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] disabled:opacity-[var(--bt-disabled-opacity)] disabled:pointer-events-none bg-[var(--bt-accent)] text-[var(--bt-text-inverse)] hover:bg-[var(--bt-accent-hover)] border border-transparent h-8 px-3 text-sm gap-1.5">Button</button>`,
    },
    {
      name: "size: lg",
      html: `<button class="inline-flex items-center justify-center font-medium rounded-[var(--bt-radius-md)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] disabled:opacity-[var(--bt-disabled-opacity)] disabled:pointer-events-none bg-[var(--bt-accent)] text-[var(--bt-text-inverse)] hover:bg-[var(--bt-accent-hover)] border border-transparent h-12 px-6 text-base gap-2">Button</button>`,
    },
    {
      name: "disabled",
      html: `<button disabled class="inline-flex items-center justify-center font-medium rounded-[var(--bt-radius-md)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] disabled:opacity-[var(--bt-disabled-opacity)] disabled:pointer-events-none bg-[var(--bt-accent)] text-[var(--bt-text-inverse)] hover:bg-[var(--bt-accent-hover)] border border-transparent h-10 px-4 text-sm gap-2">Button</button>`,
    },
    {
      name: "loading",
      html: `<button disabled class="inline-flex items-center justify-center font-medium rounded-[var(--bt-radius-md)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] disabled:opacity-[var(--bt-disabled-opacity)] disabled:pointer-events-none bg-[var(--bt-accent)] text-[var(--bt-text-inverse)] hover:bg-[var(--bt-accent-hover)] border border-transparent h-10 px-4 text-sm gap-2"><svg class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg></button>`,
    },
  ],
  files: [
    {
      name: "Button.tsx",
      content: `"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { useBakeThereTheme } from "../../provider";
import type { ButtonProps } from "./button.types";

const variantClasses: Record<string, string> = {
  solid:
    "bg-[var(--bt-accent)] text-[var(--bt-text-inverse)] hover:bg-[var(--bt-accent-hover)] border border-transparent",
  outline:
    "bg-transparent text-[var(--bt-accent)] border border-[var(--bt-accent)] hover:bg-[var(--bt-accent-muted)]",
  ghost:
    "bg-transparent text-[var(--bt-text-primary)] border border-transparent hover:bg-[var(--bt-hover-bg)]",
  destructive:
    "bg-[var(--bt-destructive-bg)] text-[var(--bt-destructive)] border border-[var(--bt-destructive)] hover:opacity-80",
};

const sizeClasses: Record<string, string> = {
  sm: "h-8 px-3 text-sm gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2",
  icon: "h-10 w-10 p-0",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "solid",
      size = "md",
      theme,
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const { theme: contextTheme } = useBakeThereTheme();
    const activeTheme = theme ?? contextTheme;

    return (
      <button
        ref={ref}
        data-bt-theme={activeTheme}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center font-medium rounded-[var(--bt-radius-md)] transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)]",
          "disabled:opacity-[var(--bt-disabled-opacity)] disabled:pointer-events-none",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        ) : (
          <>
            {leftIcon && <span aria-hidden="true">{leftIcon}</span>}
            {children}
            {rightIcon && <span aria-hidden="true">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
`,
    },
    {
      name: "button.types.ts",
      content: `import type { ButtonHTMLAttributes } from "react";
import type { BtTheme } from "../../types";

export type ButtonVariant = "solid" | "outline" | "ghost" | "destructive";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  theme?: BtTheme;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}
`,
    },
  ],
};
