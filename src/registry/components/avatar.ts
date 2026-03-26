import type { RegistryComponent } from "../../types";

export const avatar: RegistryComponent = {
  name: "avatar",
  category: "display",
  description: "User avatar with image, initials, and fallback support",
  infraDeps: ["tokens", "globals", "utils"],
  componentDeps: [],
  npmDeps: [],
  files: [
    {
      name: "Avatar.tsx",
      content: `"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { AvatarProps, AvatarImageProps, AvatarFallbackProps } from "./avatar.types";

const sizeClasses: Record<string, string> = {
  sm: "h-6 w-6 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-base",
  xl: "h-[72px] w-[72px] text-lg",
};

export function Avatar({ size = "md", theme, className, children, ...props }: AvatarProps) {
  return (
    <div
      {...(theme ? { "data-bt-theme": theme } : {})}
      className={cn(
        "relative inline-flex items-center justify-center",
        "rounded-full overflow-hidden",
        "bg-[var(--bt-bg-muted)] text-[var(--bt-text-secondary)]",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function AvatarImage({ src, alt = "", className, onError, ...props }: AvatarImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored) return null;

  return (
    <img
      src={src}
      alt={alt}
      className={cn("h-full w-full object-cover", className)}
      onError={(e) => {
        setErrored(true);
        onError?.(e);
      }}
      {...props}
    />
  );
}

export function AvatarFallback({ className, children, ...props }: AvatarFallbackProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 flex items-center justify-center",
        "font-medium text-[var(--bt-text-secondary)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
`,
    },
    {
      name: "avatar.types.ts",
      content: `import type { HTMLAttributes, ImgHTMLAttributes } from "react";
import type { BtTheme } from "../../types";

export type AvatarSize = "sm" | "md" | "lg" | "xl";

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  size?: AvatarSize;
  theme?: BtTheme;
}

export interface AvatarImageProps extends ImgHTMLAttributes<HTMLImageElement> {}

export interface AvatarFallbackProps extends HTMLAttributes<HTMLDivElement> {}
`,
    },
  ],
  htmlVariants: [
    {
      name: "size: sm",
      html: `<div class="relative inline-flex items-center justify-center rounded-full overflow-hidden bg-[var(--bt-bg-muted)] text-[var(--bt-text-secondary)] h-6 w-6 text-xs">
  <div aria-hidden="true" class="absolute inset-0 flex items-center justify-center font-medium text-[var(--bt-text-secondary)]">AB</div>
</div>`,
    },
    {
      name: "size: md",
      html: `<div class="relative inline-flex items-center justify-center rounded-full overflow-hidden bg-[var(--bt-bg-muted)] text-[var(--bt-text-secondary)] h-10 w-10 text-sm">
  <div aria-hidden="true" class="absolute inset-0 flex items-center justify-center font-medium text-[var(--bt-text-secondary)]">AB</div>
</div>`,
    },
    {
      name: "size: lg",
      html: `<div class="relative inline-flex items-center justify-center rounded-full overflow-hidden bg-[var(--bt-bg-muted)] text-[var(--bt-text-secondary)] h-14 w-14 text-base">
  <div aria-hidden="true" class="absolute inset-0 flex items-center justify-center font-medium text-[var(--bt-text-secondary)]">AB</div>
</div>`,
    },
    {
      name: "image",
      html: `<div class="relative inline-flex items-center justify-center rounded-full overflow-hidden bg-[var(--bt-bg-muted)] text-[var(--bt-text-secondary)] h-10 w-10 text-sm">
  <img src="https://i.pravatar.cc/40" alt="User avatar" class="h-full w-full object-cover" />
</div>`,
    },
  ],
};
