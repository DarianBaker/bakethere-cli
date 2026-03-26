import type { RegistryComponent } from "../../types";

export const input: RegistryComponent = {
  name: "input",
  category: "primitives",
  description: "Text input with label, error state, and prefix/suffix support",
  infraDeps: ["tokens", "globals", "provider", "utils"],
  componentDeps: [],
  npmDeps: [],
  htmlVariants: [
    {
      name: "default",
      html: `<div class="flex flex-col gap-1.5 w-full">\n  <label for="input-default" class="text-sm font-medium text-[var(--bt-text-primary)]">Label</label>\n  <div class="relative flex items-center">\n    <input id="input-default" type="text" class="w-full rounded-[var(--bt-radius-md)] border bg-[var(--bt-bg-surface)] text-[var(--bt-text-primary)] placeholder:text-[var(--bt-text-muted)] px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] disabled:bg-[var(--bt-bg-muted)] disabled:text-[var(--bt-text-muted)] disabled:border-[var(--bt-border-muted)] disabled:pointer-events-none disabled:cursor-not-allowed border-[var(--bt-border)] focus-visible:border-[var(--bt-border-focus)]" />\n  </div>\n</div>`,
    },
    {
      name: "with placeholder",
      html: `<div class="flex flex-col gap-1.5 w-full">\n  <label for="input-placeholder" class="text-sm font-medium text-[var(--bt-text-primary)]">Email</label>\n  <div class="relative flex items-center">\n    <input id="input-placeholder" type="email" placeholder="you@example.com" class="w-full rounded-[var(--bt-radius-md)] border bg-[var(--bt-bg-surface)] text-[var(--bt-text-primary)] placeholder:text-[var(--bt-text-muted)] px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] disabled:bg-[var(--bt-bg-muted)] disabled:text-[var(--bt-text-muted)] disabled:border-[var(--bt-border-muted)] disabled:pointer-events-none disabled:cursor-not-allowed border-[var(--bt-border)] focus-visible:border-[var(--bt-border-focus)]" />\n  </div>\n</div>`,
    },
    {
      name: "disabled",
      html: `<div class="flex flex-col gap-1.5 w-full">\n  <label for="input-disabled" class="text-sm font-medium text-[var(--bt-text-primary)]">Label</label>\n  <div class="relative flex items-center">\n    <input id="input-disabled" type="text" disabled value="Disabled value" class="w-full rounded-[var(--bt-radius-md)] border bg-[var(--bt-bg-surface)] text-[var(--bt-text-primary)] placeholder:text-[var(--bt-text-muted)] px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] disabled:bg-[var(--bt-bg-muted)] disabled:text-[var(--bt-text-muted)] disabled:border-[var(--bt-border-muted)] disabled:pointer-events-none disabled:cursor-not-allowed border-[var(--bt-border)] focus-visible:border-[var(--bt-border-focus)]" />\n  </div>\n</div>`,
    },
  ],
  files: [
    {
      name: "Input.tsx",
      content: `"use client";

import { forwardRef, useId } from "react";
import { cn } from "@/lib/utils";
import { useBakeThereTheme } from "../../provider";
import type { InputProps } from "./input.types";

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      theme,
      label,
      helperText,
      errorText,
      leftAddon,
      rightAddon,
      state = "default",
      disabled,
      className,
      id: externalId,
      ...props
    },
    ref
  ) => {
    const { theme: contextTheme } = useBakeThereTheme();
    const activeTheme = theme ?? contextTheme;
    const generatedId = useId();
    const id = externalId ?? generatedId;

    const isError = state === "error" || !!errorText;
    const isDisabled = state === "disabled" || disabled;

    return (
      <div data-bt-theme={activeTheme} className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={id}
            className="text-sm font-medium text-[var(--bt-text-primary)]"
          >
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftAddon && (
            <div className="absolute left-3 text-[var(--bt-text-muted)]">
              {leftAddon}
            </div>
          )}
          <input
            ref={ref}
            id={id}
            disabled={isDisabled}
            aria-invalid={isError || undefined}
            aria-describedby={
              errorText ? \`\${id}-error\` : helperText ? \`\${id}-helper\` : undefined
            }
            className={cn(
              "w-full rounded-[var(--bt-radius-md)] border bg-[var(--bt-bg-surface)]",
              "text-[var(--bt-text-primary)] placeholder:text-[var(--bt-text-muted)]",
              "px-3 py-2 text-sm transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)]",
              "disabled:bg-[var(--bt-bg-muted)] disabled:text-[var(--bt-text-muted)] disabled:border-[var(--bt-border-muted)] disabled:pointer-events-none disabled:cursor-not-allowed",
              isError
                ? "border-[var(--bt-destructive)] focus-visible:ring-[var(--bt-destructive)]"
                : "border-[var(--bt-border)] focus-visible:border-[var(--bt-border-focus)]",
              leftAddon ? "pl-9" : "",
              rightAddon ? "pr-9" : "",
              className
            )}
            {...props}
          />
          {rightAddon && (
            <div className="absolute right-3 text-[var(--bt-text-muted)]">
              {rightAddon}
            </div>
          )}
        </div>
        {errorText && (
          <p id={\`\${id}-error\`} className="text-xs text-[var(--bt-destructive)]" role="alert">
            {errorText}
          </p>
        )}
        {!errorText && helperText && (
          <p id={\`\${id}-helper\`} className="text-xs text-[var(--bt-text-muted)]">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
`,
    },
    {
      name: "input.types.ts",
      content: `import type { InputHTMLAttributes, ReactNode } from "react";
import type { BtTheme } from "../../types";

export type InputState = "default" | "error" | "disabled";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  theme?: BtTheme;
  label?: string;
  helperText?: string;
  errorText?: string;
  leftAddon?: ReactNode;
  rightAddon?: ReactNode;
  state?: InputState;
}
`,
    },
  ],
};
