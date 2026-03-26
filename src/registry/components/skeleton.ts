import type { RegistryComponent } from "../../types";

export const skeleton: RegistryComponent = {
  name: "skeleton",
  category: "display",
  description: "Loading placeholder with shimmer animation",
  infraDeps: ["tokens", "globals", "utils"],
  componentDeps: [],
  npmDeps: [],
  files: [
    {
      name: "Skeleton.tsx",
      content: `import { cn } from "@/lib/utils";
import type { SkeletonProps } from "./skeleton.types";

const shapeClasses: Record<string, string> = {
  line:   "h-4 w-full rounded-full",
  rect:   "rounded-[var(--bt-radius-md)]",
  circle: "rounded-full",
};

export function Skeleton({ shape = "line", width, height, className }: SkeletonProps) {
  return (
    <div
      style={{
        width:  width  ? (typeof width  === "number" ? \`\${width}px\`  : width)  : undefined,
        height: height ? (typeof height === "number" ? \`\${height}px\` : height) : undefined,
        background: "linear-gradient(90deg, var(--bt-skeleton-base) 25%, var(--bt-skeleton-highlight) 50%, var(--bt-skeleton-base) 75%)",
        backgroundSize: "200% 100%",
        animation: "bt-shimmer 1.5s ease-in-out infinite",
      }}
      className={cn(shapeClasses[shape], className)}
    />
  );
}
`,
    },
    {
      name: "skeleton.types.ts",
      content: `export type SkeletonShape = "line" | "rect" | "circle";

export interface SkeletonProps {
  shape?: SkeletonShape;
  width?: string | number;
  height?: string | number;
  className?: string;
}
`,
    },
  ],
  htmlVariants: [
    {
      name: "text line",
      html: `<div class="h-4 w-full rounded-full" style="background: linear-gradient(90deg, var(--bt-skeleton-base) 25%, var(--bt-skeleton-highlight) 50%, var(--bt-skeleton-base) 75%); background-size: 200% 100%; animation: bt-shimmer 1.5s ease-in-out infinite;"></div>`,
    },
    {
      name: "avatar circle",
      html: `<div class="rounded-full" style="width: 40px; height: 40px; background: linear-gradient(90deg, var(--bt-skeleton-base) 25%, var(--bt-skeleton-highlight) 50%, var(--bt-skeleton-base) 75%); background-size: 200% 100%; animation: bt-shimmer 1.5s ease-in-out infinite;"></div>`,
    },
  ],
};
