import type { RegistryComponent } from "../../types";

export const text: RegistryComponent = {
  name: "text",
  category: "primitives",
  description: "Typography primitives — heading, body, caption, code",
  infraDeps: ["tokens", "globals", "utils"],
  componentDeps: [],
  npmDeps: [],
  htmlVariants: [
    {
      name: "h1",
      html: `<h1 class="text-[var(--bt-text-primary)]" style="font-size: clamp(1.875rem, 3vw + 1rem, 3rem); font-weight: 700; line-height: 1.2;">Heading 1</h1>`,
    },
    {
      name: "h2",
      html: `<h2 class="text-[var(--bt-text-primary)]" style="font-size: clamp(1.5rem, 2vw + 1rem, 2.25rem); font-weight: 600; line-height: 1.25;">Heading 2</h2>`,
    },
    {
      name: "h3",
      html: `<h3 class="text-[var(--bt-text-primary)]" style="font-size: clamp(1.25rem, 1.5vw + 0.75rem, 1.875rem); font-weight: 600; line-height: 1.3;">Heading 3</h3>`,
    },
    {
      name: "body",
      html: `<p class="text-[var(--bt-text-primary)]" style="font-size: 1rem; font-weight: 400; line-height: 1.6;">Body text — the quick brown fox jumps over the lazy dog.</p>`,
    },
    {
      name: "body-sm",
      html: `<p class="text-[var(--bt-text-primary)]" style="font-size: 0.875rem; font-weight: 400; line-height: 1.6;">Small body text — the quick brown fox jumps over the lazy dog.</p>`,
    },
    {
      name: "caption",
      html: `<span class="text-[var(--bt-text-primary)]" style="font-size: 0.75rem; font-weight: 400; line-height: 1.5;">Caption text</span>`,
    },
    {
      name: "overline",
      html: `<span class="text-[var(--bt-text-primary)]" style="font-size: 0.6875rem; font-weight: 600; line-height: 1.4; text-transform: uppercase; letter-spacing: 0.1em;">Overline label</span>`,
    },
    {
      name: "code",
      html: `<code class="text-[var(--bt-text-primary)]" style="font-size: 0.875rem; font-weight: 400; line-height: 1.5; font-family: var(--font-geist-mono), ui-monospace, monospace;">const greeting = 'hello';</code>`,
    },
  ],
  files: [
    {
      name: "Text.tsx",
      content: `import type { ElementType, JSX } from "react";
import { cn } from "@/lib/utils";
import type { TextVariant, TextFont, TextProps } from "./text.types";

const elementMap: Record<TextVariant, keyof JSX.IntrinsicElements> = {
  "display-lg": "h1",
  "display":    "h1",
  "h1":         "h1",
  "h2":         "h2",
  "h3":         "h3",
  "h4":         "h4",
  "h5":         "h5",
  "h6":         "h6",
  "body-lg":    "p",
  "body":       "p",
  "body-sm":    "p",
  "caption":    "span",
  "overline":   "span",
  "code":       "code",
};

const sizeMap: Record<TextVariant, string> = {
  "display-lg": "clamp(3rem, 6vw + 1rem, 6rem)",
  "display":    "clamp(2.25rem, 4vw + 1rem, 4.5rem)",
  "h1":         "clamp(1.875rem, 3vw + 1rem, 3rem)",
  "h2":         "clamp(1.5rem, 2vw + 1rem, 2.25rem)",
  "h3":         "clamp(1.25rem, 1.5vw + 0.75rem, 1.875rem)",
  "h4":         "clamp(1.125rem, 1vw + 0.75rem, 1.5rem)",
  "h5":         "clamp(1rem, 0.5vw + 0.75rem, 1.25rem)",
  "h6":         "clamp(0.875rem, 0.5vw + 0.625rem, 1rem)",
  "body-lg":    "clamp(1rem, 0.5vw + 0.75rem, 1.25rem)",
  "body":       "1rem",
  "body-sm":    "0.875rem",
  "caption":    "0.75rem",
  "overline":   "0.6875rem",
  "code":       "0.875rem",
};

const weightMap: Record<TextVariant, number> = {
  "display-lg": 800,
  "display":    700,
  "h1":         700,
  "h2":         600,
  "h3":         600,
  "h4":         600,
  "h5":         500,
  "h6":         500,
  "body-lg":    400,
  "body":       400,
  "body-sm":    400,
  "caption":    400,
  "overline":   600,
  "code":       400,
};

const lineHeightMap: Record<TextVariant, string> = {
  "display-lg": "1.1",
  "display":    "1.1",
  "h1":         "1.2",
  "h2":         "1.25",
  "h3":         "1.3",
  "h4":         "1.35",
  "h5":         "1.4",
  "h6":         "1.4",
  "body-lg":    "1.7",
  "body":       "1.6",
  "body-sm":    "1.6",
  "caption":    "1.5",
  "overline":   "1.4",
  "code":       "1.5",
};

const fontStacks: Record<TextFont, string> = {
  sans:  "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
  serif: "Georgia, 'Times New Roman', ui-serif, serif",
  mono:  "var(--font-geist-mono), ui-monospace, monospace",
};

export function Text({
  variant = "body",
  font,
  as,
  theme,
  style,
  className,
  children,
  ...props
}: TextProps) {
  const Tag = (as ?? elementMap[variant]) as ElementType;
  const isCode = variant === "code";
  const resolvedFont = isCode
    ? fontStacks.mono
    : font
    ? fontStacks[font]
    : undefined;

  return (
    <Tag
      {...(theme ? { "data-bt-theme": theme } : {})}
      style={{
        fontSize:   sizeMap[variant],
        fontWeight: weightMap[variant],
        lineHeight: lineHeightMap[variant],
        ...(resolvedFont ? { fontFamily: resolvedFont } : {}),
        ...(variant === "overline"
          ? { textTransform: "uppercase" as const, letterSpacing: "0.1em" }
          : {}),
        ...style,
      }}
      className={cn("text-[var(--bt-text-primary)]", className)}
      {...props}
    >
      {children}
    </Tag>
  );
}
`,
    },
    {
      name: "text.types.ts",
      content: `import type { HTMLAttributes, JSX } from "react";
import type { BtTheme } from "../../types";

export type TextVariant =
  | "display-lg"
  | "display"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "body-lg"
  | "body"
  | "body-sm"
  | "caption"
  | "overline"
  | "code";

export type TextFont = "sans" | "serif" | "mono";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  variant?: TextVariant;
  font?: TextFont;
  as?: keyof JSX.IntrinsicElements;
  theme?: BtTheme;
}
`,
    },
  ],
};
