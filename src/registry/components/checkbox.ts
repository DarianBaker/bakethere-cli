import type { RegistryComponent } from "../../types";

export const checkbox: RegistryComponent = {
  name: "checkbox",
  category: "primitives",
  description: "Accessible checkbox with indeterminate state",
  infraDeps: ["tokens", "globals", "provider", "utils"],
  componentDeps: [],
  npmDeps: [],
  htmlVariants: [
    {
      name: "unchecked",
      html: `<div role="checkbox" aria-checked="false" tabindex="0" class="inline-flex items-center justify-center rounded-[var(--bt-radius-sm)] border cursor-pointer transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] h-5 w-5 bg-[var(--bt-bg-surface)] border-[var(--bt-border)]"></div>`,
    },
    {
      name: "checked",
      html: `<div role="checkbox" aria-checked="true" tabindex="0" class="inline-flex items-center justify-center rounded-[var(--bt-radius-sm)] border cursor-pointer transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] h-5 w-5 bg-[var(--bt-accent)] border-[var(--bt-accent)]"><svg class="text-[var(--bt-text-inverse)] h-3 w-3" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M2 6L5 9L10 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`,
    },
    {
      name: "disabled",
      html: `<div role="checkbox" aria-checked="false" aria-disabled="true" tabindex="-1" class="inline-flex items-center justify-center rounded-[var(--bt-radius-sm)] border cursor-pointer transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)] h-5 w-5 bg-[var(--bt-bg-surface)] border-[var(--bt-border)] opacity-[var(--bt-disabled-opacity)] pointer-events-none"></div>`,
    },
  ],
  files: [
    {
      name: "Checkbox.tsx",
      content: `"use client";

import { useState, useCallback, useId } from "react";
import { cn } from "@/lib/utils";
import { useBakeThereTheme } from "../../provider";
import type { CheckboxProps } from "./checkbox.types";

const sizeClasses = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

const checkSizeClasses = {
  sm: "h-2.5 w-2.5",
  md: "h-3 w-3",
  lg: "h-4 w-4",
};

export function Checkbox({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  size = "md",
  theme,
  className,
  id: externalId,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
}: CheckboxProps) {
  const { theme: contextTheme } = useBakeThereTheme();
  const activeTheme = theme ?? contextTheme;
  const generatedId = useId();
  const id = externalId ?? generatedId;

  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isChecked = controlledChecked !== undefined ? controlledChecked : internalChecked;

  const toggle = useCallback(() => {
    if (disabled) return;
    const next = !isChecked;
    if (controlledChecked === undefined) setInternalChecked(next);
    onCheckedChange?.(next);
  }, [disabled, isChecked, controlledChecked, onCheckedChange]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === " ") {
        e.preventDefault();
        toggle();
      }
    },
    [toggle]
  );

  return (
    <div
      id={id}
      data-bt-theme={activeTheme}
      role="checkbox"
      aria-checked={isChecked}
      aria-disabled={disabled || undefined}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      tabIndex={disabled ? -1 : 0}
      onClick={toggle}
      onKeyDown={handleKeyDown}
      className={cn(
        "inline-flex items-center justify-center rounded-[var(--bt-radius-sm)] border",
        "cursor-pointer transition-colors select-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bt-ring)]",
        sizeClasses[size],
        isChecked
          ? "bg-[var(--bt-accent)] border-[var(--bt-accent)]"
          : "bg-[var(--bt-bg-surface)] border-[var(--bt-border)]",
        disabled && "opacity-[var(--bt-disabled-opacity)] pointer-events-none",
        className
      )}
    >
      {isChecked && (
        <svg
          className={cn("text-[var(--bt-text-inverse)]", checkSizeClasses[size])}
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M2 6L5 9L10 3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}
`,
    },
    {
      name: "checkbox.types.ts",
      content: `import type { BtTheme } from "../../types";

export type CheckboxSize = "sm" | "md" | "lg";

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  size?: CheckboxSize;
  theme?: BtTheme;
  className?: string;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}
`,
    },
  ],
};
