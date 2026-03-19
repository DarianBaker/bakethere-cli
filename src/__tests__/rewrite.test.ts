import { describe, it, expect } from "vitest";
import { rewriteImports } from "../lib/rewrite";

const baseConfig = {
  componentsAlias: "@/components/ui",
  aliases: { utils: "@/lib/utils" },
};

describe("rewriteImports", () => {
  it("rewrites ../../provider to componentsAlias/BakeThereProvider", () => {
    const input = `import { useBakeThereTheme } from "../../provider";`;
    const result = rewriteImports(input, baseConfig);
    expect(result).toBe(
      `import { useBakeThereTheme } from "@/components/ui/BakeThereProvider";`
    );
  });

  it("rewrites ../provider to componentsAlias/BakeThereProvider", () => {
    const input = `import { useBakeThereTheme } from "../provider";`;
    const result = rewriteImports(input, baseConfig);
    expect(result).toBe(
      `import { useBakeThereTheme } from "@/components/ui/BakeThereProvider";`
    );
  });

  it("does not change @/lib/utils when user alias matches default", () => {
    const input = `import { cn } from "@/lib/utils";`;
    const result = rewriteImports(input, baseConfig);
    expect(result).toBe(`import { cn } from "@/lib/utils";`);
  });

  it("rewrites @/lib/utils to custom user alias", () => {
    const input = `import { cn } from "@/lib/utils";`;
    const result = rewriteImports(input, {
      ...baseConfig,
      aliases: { utils: "~/lib/utils" },
    });
    expect(result).toBe(`import { cn } from "~/lib/utils";`);
  });

  it("rewrites ../../types to componentsAlias/BakeThereProvider (BtTheme is inlined there)", () => {
    const input = `import type { BtTheme } from "../../types";`;
    const result = rewriteImports(input, baseConfig);
    expect(result).toBe(
      `import type { BtTheme } from "@/components/ui/BakeThereProvider";`
    );
  });

  it("rewrites ../types to componentsAlias/BakeThereProvider", () => {
    const input = `import type { BtBaseProps } from "../types";`;
    const result = rewriteImports(input, baseConfig);
    expect(result).toBe(
      `import type { BtBaseProps } from "@/components/ui/BakeThereProvider";`
    );
  });

  it("rewrites any ../../<subpath> to componentsAlias/<LastSegmentPascalCase>", () => {
    const input = `import { Button } from "../../primitives/button";`;
    const result = rewriteImports(input, baseConfig);
    expect(result).toBe(
      `import { Button } from "@/components/ui/Button";`
    );
  });

  it("rewrites ../<subpath> to componentsAlias/<LastSegmentPascalCase>", () => {
    const input = `import { Toast } from "../overlay/toast";`;
    const result = rewriteImports(input, baseConfig);
    expect(result).toBe(`import { Toast } from "@/components/ui/Toast";`);
  });

  it("handles multi-line file with mixed imports", () => {
    const input = [
      `"use client";`,
      `import { cn } from "@/lib/utils";`,
      `import { useBakeThereTheme } from "../../provider";`,
      `import type { ButtonProps } from "./button.types";`,
    ].join("\n");
    const result = rewriteImports(input, baseConfig);
    expect(result).toContain(`from "@/lib/utils"`);
    expect(result).toContain(
      `from "@/components/ui/BakeThereProvider"`
    );
    expect(result).toContain(`from "./button.types"`); // same-dir imports unchanged
  });
});
