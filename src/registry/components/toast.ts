import type { RegistryComponent } from "../../types";

export const toast: RegistryComponent = {
  name: "toast",
  category: "overlay",
  description: "Non-blocking notification with toast queue and provider",
  infraDeps: ["tokens", "globals", "provider", "utils"],
  componentDeps: [],
  npmDeps: [],
  htmlVariants: [
    {
      name: "default",
      html: `<div
  role="alert"
  aria-live="assertive"
  aria-atomic="true"
  class="relative flex flex-col gap-1 rounded-[var(--bt-radius-md)] border p-4 text-[var(--bt-text-primary)] shadow-[var(--bt-shadow-lg)] cursor-pointer select-none border-[var(--bt-border)] bg-[var(--bt-bg-elevated)]"
>
  <p class="text-sm font-semibold">Heads up!</p>
  <p class="text-sm opacity-90">This is a default notification.</p>
</div>`,
    },
    {
      name: "success",
      html: `<div
  role="alert"
  aria-live="assertive"
  aria-atomic="true"
  class="relative flex flex-col gap-1 rounded-[var(--bt-radius-md)] border p-4 text-[var(--bt-text-primary)] shadow-[var(--bt-shadow-lg)] cursor-pointer select-none border-[var(--bt-success)] bg-[var(--bt-bg-elevated)] text-[var(--bt-success)]"
>
  <p class="text-sm font-semibold">Success!</p>
  <p class="text-sm opacity-90">Your changes have been saved.</p>
</div>`,
    },
    {
      name: "destructive",
      html: `<div
  role="alert"
  aria-live="assertive"
  aria-atomic="true"
  class="relative flex flex-col gap-1 rounded-[var(--bt-radius-md)] border p-4 text-[var(--bt-text-primary)] shadow-[var(--bt-shadow-lg)] cursor-pointer select-none border-[var(--bt-destructive)] bg-[var(--bt-destructive-bg)] text-[var(--bt-destructive)]"
>
  <p class="text-sm font-semibold">Error</p>
  <p class="text-sm opacity-90">Something went wrong. Please try again.</p>
</div>`,
    },
    {
      name: "warning",
      html: `<div
  role="alert"
  aria-live="assertive"
  aria-atomic="true"
  class="relative flex flex-col gap-1 rounded-[var(--bt-radius-md)] border p-4 text-[var(--bt-text-primary)] shadow-[var(--bt-shadow-lg)] cursor-pointer select-none border-[var(--bt-warning)] bg-[var(--bt-bg-elevated)] text-[var(--bt-warning)]"
>
  <p class="text-sm font-semibold">Warning</p>
  <p class="text-sm opacity-90">Please review your input before continuing.</p>
</div>`,
    },
  ],
  files: [
    {
      name: "Toast.tsx",
      content: `"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";
import type { ToastProps } from "./toast.types";

const variantClasses: Record<string, string> = {
  default: "border-[var(--bt-border)] bg-[var(--bt-bg-elevated)]",
  success:
    "border-[var(--bt-success)] bg-[var(--bt-bg-elevated)] text-[var(--bt-success)]",
  destructive:
    "border-[var(--bt-destructive)] bg-[var(--bt-destructive-bg)] text-[var(--bt-destructive)]",
  warning:
    "border-[var(--bt-warning)] bg-[var(--bt-bg-elevated)] text-[var(--bt-warning)]",
};

export function Toast({
  id,
  title,
  description,
  variant = "default",
  duration = 4000,
  onDismiss,
  theme,
}: ToastProps) {
  useEffect(() => {
    if (duration <= 0) return;
    const timer = setTimeout(() => onDismiss(id), duration);
    return () => clearTimeout(timer);
  }, [id, duration, onDismiss]);

  return (
    <div
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      {...(theme ? { "data-bt-theme": theme } : {})}
      onClick={() => onDismiss(id)}
      className={cn(
        "relative flex flex-col gap-1 rounded-[var(--bt-radius-md)] border p-4",
        "text-[var(--bt-text-primary)] shadow-[var(--bt-shadow-lg)]",
        "cursor-pointer select-none",
        "animate-[bt-toast-in_0.3s_ease-out]",
        variantClasses[variant]
      )}
    >
      {title && <p className="text-sm font-semibold">{title}</p>}
      {description && <p className="text-sm opacity-90">{description}</p>}
    </div>
  );
}
`,
    },
    {
      name: "ToastProvider.tsx",
      content: `"use client";

import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { useToast } from "./useToast";
import { Toast } from "./Toast";
import type { BtTheme } from "../../types";

interface ToastProviderProps {
  theme?: BtTheme;
}

export function ToastProvider({ theme }: ToastProviderProps) {
  const { toasts, dismiss } = useToast();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div
      aria-label="Notifications"
      className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-80 max-w-[calc(100vw-2rem)]"
    >
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} onDismiss={dismiss} theme={theme} />
      ))}
    </div>,
    document.body
  );
}
`,
    },
    {
      name: "useToast.ts",
      content: `"use client";

import { useSyncExternalStore, useCallback } from "react";
import type { ToastItem, ToastOptions } from "./toast.types";

let toasts: ToastItem[] = [];
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

const store = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot(): ToastItem[] {
    return toasts;
  },
};

function addToast(options: ToastOptions): string {
  const id = Math.random().toString(36).slice(2);
  toasts = [...toasts, { id, ...options }];
  notify();
  return id;
}

function removeToast(id: string): void {
  toasts = toasts.filter((t) => t.id !== id);
  notify();
}

export function useToast() {
  const items = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);

  const toast = useCallback((options: ToastOptions) => {
    return addToast(options);
  }, []);

  const dismiss = useCallback((id: string) => {
    removeToast(id);
  }, []);

  return { toasts: items, toast, dismiss };
}
`,
    },
    {
      name: "toast.types.ts",
      content: `import type { BtTheme } from "../../types";

export type ToastVariant = "default" | "success" | "destructive" | "warning";

export interface ToastItem {
  id: string;
  title?: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}

export interface ToastProps extends ToastItem {
  onDismiss: (id: string) => void;
  theme?: BtTheme;
}

export interface ToastOptions {
  title?: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}
`,
    },
  ],
};
