import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  toPascal,
  toCamel,
  registryKey,
  genComponentTsx,
  genTypesTsx,
  genIndexTs,
  genDocPage,
  genRegistryEntry,
  insertBarrelExport,
  insertSidebarItem,
  insertRegistryEntry,
} from "../../scripts/scaffold";

// ---- String helpers ----

describe("toPascal", () => {
  it("converts kebab to PascalCase", () => {
    expect(toPascal("color-picker")).toBe("ColorPicker");
  });
  it("handles single word", () => {
    expect(toPascal("button")).toBe("Button");
  });
  it("handles three segments", () => {
    expect(toPascal("data-table-row")).toBe("DataTableRow");
  });
});

describe("toCamel", () => {
  it("converts kebab to camelCase", () => {
    expect(toCamel("color-picker")).toBe("colorPicker");
  });
  it("handles single word", () => {
    expect(toCamel("button")).toBe("button");
  });
  it("handles three segments", () => {
    expect(toCamel("data-table-row")).toBe("dataTableRow");
  });
});

describe("registryKey", () => {
  it("returns quoted key for hyphenated name", () => {
    expect(registryKey("color-picker", "colorPicker")).toBe('"color-picker": colorPicker');
  });
  it("returns shorthand for single word", () => {
    expect(registryKey("button", "button")).toBe("button");
  });
});

// ---- Content generators ----

describe("genComponentTsx", () => {
  it("contains use client directive", () => {
    expect(genComponentTsx("ColorPicker", "color-picker")).toContain('"use client"');
  });
  it("uses the pascal component name in function signature", () => {
    expect(genComponentTsx("ColorPicker", "color-picker")).toContain("export function ColorPicker(");
  });
  it("imports from the correct types file", () => {
    expect(genComponentTsx("ColorPicker", "color-picker")).toContain('from "./color-picker.types"');
  });
});

describe("genTypesTsx", () => {
  it("uses type alias (not interface)", () => {
    const result = genTypesTsx("ColorPicker", "color-picker");
    expect(result).toContain("export type ColorPickerProps");
    expect(result).not.toContain("export interface");
  });
  it("extends HTMLAttributes<HTMLDivElement>", () => {
    expect(genTypesTsx("ColorPicker", "color-picker")).toContain("HTMLAttributes<HTMLDivElement>");
  });
});

describe("genIndexTs", () => {
  it("exports the component and its types", () => {
    const result = genIndexTs("ColorPicker", "color-picker");
    expect(result).toContain('export { ColorPicker } from "./ColorPicker"');
    expect(result).toContain('export type { ColorPickerProps } from "./color-picker.types"');
  });
});

describe("genDocPage", () => {
  it("contains use client directive", () => {
    expect(genDocPage("ColorPicker", "color-picker", "display", "A color picker")).toContain('"use client"');
  });
  it("imports the component from the correct category path", () => {
    const result = genDocPage("ColorPicker", "color-picker", "display", "A color picker");
    expect(result).toContain('from "@/components/bakethere/display/color-picker"');
  });
  it("includes InstallCommand with the component name", () => {
    const result = genDocPage("ColorPicker", "color-picker", "display", "A color picker");
    expect(result).toContain('componentName="color-picker"');
  });
  it("renders description with trailing period", () => {
    const result = genDocPage("ColorPicker", "color-picker", "display", "A color picker");
    expect(result).toContain("A color picker.");
  });
  it("exports a default page function named ComponentNamePage", () => {
    const result = genDocPage("ColorPicker", "color-picker", "display", "A color picker");
    expect(result).toContain("export default function ColorPickerPage()");
  });
  it("includes SourceSection and PropsTable", () => {
    const result = genDocPage("ColorPicker", "color-picker", "display", "A color picker");
    expect(result).toContain("SourceSection");
    expect(result).toContain("PropsTable");
  });
});

describe("genRegistryEntry", () => {
  it("uses the camel name as the export identifier", () => {
    const result = genRegistryEntry("colorPicker", "color-picker", "ColorPicker", "display", "A color picker");
    expect(result).toContain("export const colorPicker: RegistryComponent");
  });
  it("sets name, category, description fields", () => {
    const result = genRegistryEntry("colorPicker", "color-picker", "ColorPicker", "display", "A color picker");
    expect(result).toContain('name: "color-picker"');
    expect(result).toContain('category: "display"');
    expect(result).toContain('description: "A color picker"');
  });
  it("includes provider in infraDeps", () => {
    const result = genRegistryEntry("colorPicker", "color-picker", "ColorPicker", "display", "A color picker");
    expect(result).toContain('"provider"');
  });
  it("has the full infraDeps array", () => {
    const result = genRegistryEntry("colorPicker", "color-picker", "ColorPicker", "display", "A color picker");
    expect(result).toContain('infraDeps: ["tokens", "globals", "provider", "utils"]');
  });
  it("has empty componentDeps and npmDeps", () => {
    const result = genRegistryEntry("colorPicker", "color-picker", "ColorPicker", "display", "A color picker");
    expect(result).toContain("componentDeps: []");
    expect(result).toContain("npmDeps: []");
  });
  it("embeds both component files", () => {
    const result = genRegistryEntry("colorPicker", "color-picker", "ColorPicker", "display", "A color picker");
    expect(result).toContain('name: "ColorPicker.tsx"');
    expect(result).toContain('name: "color-picker.types.ts"');
  });
});

// ---- File edit operations — temp-file fixtures ----

let tmpDir: string;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "scaffold-test-"));
});

afterEach(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

// -- insertBarrelExport --

const BARREL_FIXTURE = `// Primitives
export * from "./primitives/button";
export * from "./primitives/input";

// Display
export * from "./display/card";
export * from "./display/badge";

// Layout
export * from "./layout/sidebar";
`;

describe("insertBarrelExport", () => {
  it("appends export after the last entry in the correct section", () => {
    const filePath = path.join(tmpDir, "index.ts");
    fs.writeFileSync(filePath, BARREL_FIXTURE, "utf8");
    insertBarrelExport(filePath, "display", "avatar");
    const result = fs.readFileSync(filePath, "utf8");
    const lines = result.split("\n");
    const badgeIdx = lines.indexOf('export * from "./display/badge";');
    const avatarIdx = lines.indexOf('export * from "./display/avatar";');
    expect(avatarIdx).toBeGreaterThan(badgeIdx);
    const buttonIdx = lines.indexOf('export * from "./primitives/button";');
    expect(avatarIdx).toBeGreaterThan(buttonIdx);
    const layoutCommentIdx = lines.indexOf("// Layout");
    expect(avatarIdx).toBeLessThan(layoutCommentIdx);
  });

  it("throws when section not found", () => {
    const filePath = path.join(tmpDir, "index.ts");
    fs.writeFileSync(filePath, BARREL_FIXTURE, "utf8");
    expect(() => insertBarrelExport(filePath, "overlay", "dialog")).toThrow();
  });
});

// -- insertSidebarItem --

const SIDEBAR_FIXTURE = `const navSections = [
  {
    title: "Display",
    items: [
      { label: "Card", href: "/docs/card" },
      { label: "Skeleton", href: "/docs/skeleton" },
    ],
  },
  {
    title: "Layout",
    items: [
      { label: "Header", href: "/docs/header" },
      { label: "Sidebar", href: "/docs/sidebar" },
    ],
  },
];
`;

describe("insertSidebarItem", () => {
  it("inserts item alphabetically within the correct section", () => {
    const filePath = path.join(tmpDir, "DocsSidebar.tsx");
    fs.writeFileSync(filePath, SIDEBAR_FIXTURE, "utf8");
    insertSidebarItem(filePath, "display", "Avatar", "avatar");
    const result = fs.readFileSync(filePath, "utf8");
    const lines = result.split("\n");
    const avatarIdx = lines.findIndex((l) => l.includes('href: "/docs/avatar"'));
    const cardIdx = lines.findIndex((l) => l.includes('href: "/docs/card"'));
    expect(avatarIdx).toBeGreaterThan(-1);
    expect(avatarIdx).toBeLessThan(cardIdx);
  });

  it("inserts item at end of section when it sorts last", () => {
    const filePath = path.join(tmpDir, "DocsSidebar.tsx");
    fs.writeFileSync(filePath, SIDEBAR_FIXTURE, "utf8");
    insertSidebarItem(filePath, "display", "Stat", "stat");
    const result = fs.readFileSync(filePath, "utf8");
    const lines = result.split("\n");
    const skeletonIdx = lines.findIndex((l) => l.includes('href: "/docs/skeleton"'));
    const statIdx = lines.findIndex((l) => l.includes('href: "/docs/stat"'));
    expect(statIdx).toBeGreaterThan(skeletonIdx);
  });

  it("does not modify other sections", () => {
    const filePath = path.join(tmpDir, "DocsSidebar.tsx");
    fs.writeFileSync(filePath, SIDEBAR_FIXTURE, "utf8");
    insertSidebarItem(filePath, "display", "Badge", "badge");
    const result = fs.readFileSync(filePath, "utf8");
    expect(result).toContain('href: "/docs/header"');
    expect(result).toContain('href: "/docs/sidebar"');
  });

  it("throws when section not found", () => {
    const filePath = path.join(tmpDir, "DocsSidebar.tsx");
    fs.writeFileSync(filePath, SIDEBAR_FIXTURE, "utf8");
    expect(() => insertSidebarItem(filePath, "overlay", "Dialog", "dialog")).toThrow();
  });
});

// -- insertRegistryEntry --

const REGISTRY_INDEX_FIXTURE = `import type { RegistryComponent } from "../types";
import { button } from "./components/button";
import { card } from "./components/card";

export const registry: Record<string, RegistryComponent> = {
  button,
  card,
};

export const categories: Record<string, string[]> = {
  primitives: ["button"],
  display:    ["card"],
};
`;

describe("insertRegistryEntry", () => {
  it("adds the import line after the last component import", () => {
    const filePath = path.join(tmpDir, "index.ts");
    fs.writeFileSync(filePath, REGISTRY_INDEX_FIXTURE, "utf8");
    insertRegistryEntry(filePath, "badge", "badge", "display");
    const result = fs.readFileSync(filePath, "utf8");
    const lines = result.split("\n");
    const cardImportIdx = lines.findIndex((l) => l.includes('from "./components/card"'));
    const badgeImportIdx = lines.findIndex((l) => l.includes('from "./components/badge"'));
    expect(badgeImportIdx).toBeGreaterThan(cardImportIdx);
  });

  it("adds a quoted registry entry for hyphenated names", () => {
    const filePath = path.join(tmpDir, "index.ts");
    fs.writeFileSync(filePath, REGISTRY_INDEX_FIXTURE, "utf8");
    insertRegistryEntry(filePath, "color-picker", "colorPicker", "display");
    const result = fs.readFileSync(filePath, "utf8");
    expect(result).toContain('"color-picker": colorPicker,');
  });

  it("adds a shorthand registry entry for single-word names", () => {
    const filePath = path.join(tmpDir, "index.ts");
    fs.writeFileSync(filePath, REGISTRY_INDEX_FIXTURE, "utf8");
    insertRegistryEntry(filePath, "badge", "badge", "display");
    const result = fs.readFileSync(filePath, "utf8");
    expect(result).toContain("\n  badge,\n");
  });

  it("appends name to the matching category array", () => {
    const filePath = path.join(tmpDir, "index.ts");
    fs.writeFileSync(filePath, REGISTRY_INDEX_FIXTURE, "utf8");
    insertRegistryEntry(filePath, "badge", "badge", "display");
    const result = fs.readFileSync(filePath, "utf8");
    expect(result).toContain('"card", "badge"');
  });

  it("throws when category not found", () => {
    const filePath = path.join(tmpDir, "index.ts");
    fs.writeFileSync(filePath, REGISTRY_INDEX_FIXTURE, "utf8");
    expect(() => insertRegistryEntry(filePath, "dialog", "dialog", "overlay")).toThrow();
  });
});
