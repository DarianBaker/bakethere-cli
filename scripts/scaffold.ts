import fs from "node:fs";
import path from "node:path";
import { intro, outro, text, select, confirm, log, isCancel } from "@clack/prompts";

// ---- Path roots ----
// __dirname is available because this repo uses CommonJS ("module": "CommonJS" in tsconfig)
const CLI_ROOT = path.resolve(__dirname, "..");
const FE_ROOT  = path.resolve(CLI_ROOT, "../bakethere");

// ---- String helpers ----

export function toPascal(kebab: string): string {
  return kebab.split("-").map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join("");
}

export function toCamel(kebab: string): string {
  const parts = kebab.split("-");
  return parts[0] + parts.slice(1).map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join("");
}

/** Returns the registry object key expression for a given component name. */
export function registryKey(name: string, camel: string): string {
  return name.includes("-") ? `"${name}": ${camel}` : camel;
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Escapes backticks and template literal expressions for embedding in a template literal. */
function escTpl(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
}

// ---- Content generators ----

export function genComponentTsx(pascal: string, name: string): string {
  return `"use client";

import { cn } from "@/lib/utils";
import { useBakeThereTheme } from "../../provider";
import type { ${pascal}Props } from "./${name}.types";

export function ${pascal}({ theme, className, children, ...props }: ${pascal}Props) {
  const { theme: contextTheme } = useBakeThereTheme();
  const activeTheme = theme ?? contextTheme;

  return (
    <div data-bt-theme={activeTheme} className={cn("", className)} {...props}>
      {children}
    </div>
  );
}
`;
}

export function genTypesTsx(pascal: string, name: string): string {
  return `import type { HTMLAttributes } from "react";
import type { BtTheme } from "../../types";

export type ${pascal}Props = HTMLAttributes<HTMLDivElement> & {
  theme?: BtTheme;
};
`;
}

export function genIndexTs(pascal: string, name: string): string {
  return `export { ${pascal} } from "./${pascal}";
export type { ${pascal}Props } from "./${name}.types";
`;
}

export function genDocPage(pascal: string, name: string, category: string, description: string): string {
  return `"use client";

import { ${pascal} } from "@/components/bakethere/${category}/${name}";
import { ComponentPreview } from "@/components/docs/ComponentPreview";
import { PropsTable, type PropRow } from "@/components/docs/PropsTable";
import { SourceSection } from "@/components/docs/SourceSection";
import { InstallCommand } from "@/components/docs/InstallCommand";

const SOURCE = \`// TODO: paste final ${pascal}.tsx source here\`;

const propsData: PropRow[] = [
  { prop: "theme", type: '"dark" | "warm" | "plain"', defaultValue: "context", description: "Theme override" },
];

export default function ${pascal}Page() {
  return (
    <div className="p-8 max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--bt-text-primary)]">${pascal}</h1>
        <p className="mt-2 text-[var(--bt-text-secondary)]">${description}.</p>
      </div>
      <InstallCommand componentName="${name}" />
      <ComponentPreview title="Basic" code={\`<${pascal} />\`}>
        <${pascal} />
      </ComponentPreview>
      <div>
        <h2 className="text-xl font-semibold text-[var(--bt-text-primary)] mb-4">Props</h2>
        <PropsTable rows={propsData} />
      </div>
      <SourceSection source={SOURCE} filename="${pascal}.tsx" />
    </div>
  );
}
`;
}

export function genRegistryEntry(camel: string, name: string, pascal: string, category: string, description: string): string {
  const componentContent = escTpl(genComponentTsx(pascal, name));
  const typesContent = escTpl(genTypesTsx(pascal, name));
  return `import type { RegistryComponent } from "../../types";

export const ${camel}: RegistryComponent = {
  name: "${name}",
  category: "${category}",
  description: "${description}",
  infraDeps: ["tokens", "globals", "provider", "utils"],
  componentDeps: [],
  npmDeps: [],
  files: [
    {
      name: "${pascal}.tsx",
      content: \`${componentContent}\`,
    },
    {
      name: "${name}.types.ts",
      content: \`${typesContent}\`,
    },
  ],
  htmlVariants: [], // TODO: add HTML variants, then run: npm run build:html-css
};
`;
}

// ---- File edit operations ----

/**
 * Appends an export line to the correct category section of the FE barrel index.
 * Looks for a `// Category` comment, finds the last export in that section,
 * and inserts the new export immediately after it.
 */
export function insertBarrelExport(filePath: string, category: string, name: string): void {
  const lines = fs.readFileSync(filePath, "utf8").split("\n");
  const sectionComment = `// ${capitalize(category)}`;

  const sectionLine = lines.findIndex((l) => l.trim() === sectionComment);
  if (sectionLine === -1) throw new Error(`Section "${sectionComment}" not found in barrel: ${filePath}`);

  let insertAfter = sectionLine;
  for (let i = sectionLine + 1; i < lines.length; i++) {
    if (lines[i].startsWith(`export * from "./${category}/`)) {
      insertAfter = i;
    } else if (lines[i].startsWith("//") || lines[i] === "") {
      break;
    }
  }

  lines.splice(insertAfter + 1, 0, `export * from "./${category}/${name}";`);
  fs.writeFileSync(filePath, lines.join("\n"), "utf8");
}

/**
 * Inserts a sidebar nav item into the matching section, alphabetically by label.
 */
export function insertSidebarItem(filePath: string, category: string, pascal: string, name: string): void {
  const categoryTitle = capitalize(category);
  const lines = fs.readFileSync(filePath, "utf8").split("\n");
  const newItem = `      { label: "${pascal}", href: "/docs/${name}" },`;

  const sectionLine = lines.findIndex((l) => l.includes(`title: "${categoryTitle}"`));
  if (sectionLine === -1) throw new Error(`Sidebar section "${categoryTitle}" not found in: ${filePath}`);

  let itemsOpenLine = -1;
  let itemsCloseLine = -1;
  for (let i = sectionLine; i < lines.length; i++) {
    if (itemsOpenLine === -1 && lines[i].includes("items: [")) {
      itemsOpenLine = i;
      continue;
    }
    if (itemsOpenLine !== -1 && lines[i].trim() === "],") {
      itemsCloseLine = i;
      break;
    }
  }
  if (itemsCloseLine === -1) throw new Error("Items array closing ], not found");

  // Find alphabetical insert position (by label)
  let insertAt = itemsCloseLine;
  for (let i = itemsOpenLine + 1; i < itemsCloseLine; i++) {
    const match = lines[i].match(/label: "([^"]+)"/);
    if (match && match[1].toLowerCase() > pascal.toLowerCase()) {
      insertAt = i;
      break;
    }
  }

  lines.splice(insertAt, 0, newItem);
  fs.writeFileSync(filePath, lines.join("\n"), "utf8");
}

/**
 * Makes three line-based insertions into src/registry/index.ts:
 *   a) import line after the last component import
 *   b) registry object entry before closing };
 *   c) name appended to the matching category array
 */
export function insertRegistryEntry(filePath: string, name: string, camel: string, category: string): void {
  const lines = fs.readFileSync(filePath, "utf8").split("\n");

  // a) Find last import from ./components/ line
  let lastImportLine = -1;
  for (let i = 0; i < lines.length; i++) {
    if (/^import \{[^}]+\} from "\.\/components\//.test(lines[i])) {
      lastImportLine = i;
    }
  }
  if (lastImportLine === -1) throw new Error("No component import lines found in registry index");
  lines.splice(lastImportLine + 1, 0, `import { ${camel} } from "./components/${name}";`);

  // b) Find `export const registry` then its closing `};`
  const registryLine = lines.findIndex((l) => l.startsWith("export const registry"));
  if (registryLine === -1) throw new Error("export const registry not found");
  let registryClose = -1;
  for (let i = registryLine + 1; i < lines.length; i++) {
    if (lines[i] === "};") { registryClose = i; break; }
  }
  if (registryClose === -1) throw new Error("Registry closing }; not found");
  const regKey = registryKey(name, camel);
  lines.splice(registryClose, 0, `  ${regKey},`);

  // c) Find the category array line and append the name
  const catLine = lines.findIndex((l) => new RegExp(`^\\s+${category}:\\s+\\[`).test(l));
  if (catLine === -1) throw new Error(`Category "${category}" not found in categories object`);
  lines[catLine] = lines[catLine].replace(/,?\s*\]\s*,\s*$/, `, "${name}"],`);

  fs.writeFileSync(filePath, lines.join("\n"), "utf8");
}

// ---- Main ----

async function main(): Promise<void> {
  intro("BakeThere Component Scaffold");

  // 1. Component name
  const nameInput = await text({
    message: "Component name (kebab-case):",
    placeholder: "color-picker",
    validate(val) {
      if (!/^[a-z][a-z0-9-]*$/.test(val.trim())) {
        return "Must be kebab-case: lowercase letters, digits, hyphens only (e.g. color-picker)";
      }
    },
  });
  if (isCancel(nameInput)) { outro("Cancelled."); process.exit(0); }
  const name = (nameInput as string).trim();

  // 2. Category
  const categoryInput = await select({
    message: "Category:",
    options: [
      { value: "primitives", label: "primitives" },
      { value: "display",    label: "display" },
      { value: "overlay",    label: "overlay" },
      { value: "navigation", label: "navigation" },
      { value: "data",       label: "data" },
      { value: "layout",     label: "layout" },
    ],
  });
  if (isCancel(categoryInput)) { outro("Cancelled."); process.exit(0); }
  const category = categoryInput as string;

  // 3. Description
  const descInput = await text({
    message: "Short description (one sentence, no period required):",
    placeholder: "Displays a color selection widget",
    validate(val) {
      if (!val.trim()) return "Description is required";
    },
  });
  if (isCancel(descInput)) { outro("Cancelled."); process.exit(0); }
  const description = (descInput as string).trim();

  // Derive values
  const pascal = toPascal(name);
  const camel  = toCamel(name);

  // Resolve paths
  const feComponentDir  = path.join(FE_ROOT, "src/components/bakethere", category, name);
  const feDocsDir       = path.join(FE_ROOT, "src/app/docs", name);
  const feBarrelFile    = path.join(FE_ROOT, "src/components/bakethere/index.ts");
  const feSidebarFile   = path.join(FE_ROOT, "src/components/docs/DocsSidebar.tsx");
  const cliRegistryFile = path.join(CLI_ROOT, "src/registry/components", `${name}.ts`);
  const cliIndexFile    = path.join(CLI_ROOT, "src/registry/index.ts");

  const newFiles = [
    path.join(feComponentDir, `${pascal}.tsx`),
    path.join(feComponentDir, `${name}.types.ts`),
    path.join(feComponentDir, "index.ts"),
    path.join(feDocsDir, "page.tsx"),
    cliRegistryFile,
  ];

  // 4. Conflict check — abort before writing anything
  const conflicts = newFiles.filter((f) => fs.existsSync(f));
  if (conflicts.length > 0) {
    log.error("Aborting — the following files already exist:");
    for (const f of conflicts) log.error(`  ${path.relative(CLI_ROOT, f)}`);
    process.exit(1);
  }

  // 5. Confirmation summary
  log.info("Files to create:");
  for (const f of newFiles) log.info(`  + ${path.relative(CLI_ROOT, f)}`);
  log.info("Files to edit:");
  log.info(`  ~ ${path.relative(CLI_ROOT, feBarrelFile)}`);
  log.info(`  ~ ${path.relative(CLI_ROOT, feSidebarFile)}`);
  log.info(`  ~ ${path.relative(CLI_ROOT, cliIndexFile)}`);

  const ok = await confirm({ message: "Proceed?" });
  if (isCancel(ok) || !ok) { outro("Cancelled."); process.exit(0); }

  // Write new files
  fs.mkdirSync(feComponentDir, { recursive: true });
  fs.mkdirSync(feDocsDir, { recursive: true });

  fs.writeFileSync(path.join(feComponentDir, `${pascal}.tsx`), genComponentTsx(pascal, name), "utf8");
  fs.writeFileSync(path.join(feComponentDir, `${name}.types.ts`), genTypesTsx(pascal, name), "utf8");
  fs.writeFileSync(path.join(feComponentDir, "index.ts"), genIndexTs(pascal, name), "utf8");
  fs.writeFileSync(path.join(feDocsDir, "page.tsx"), genDocPage(pascal, name, category, description), "utf8");
  fs.writeFileSync(cliRegistryFile, genRegistryEntry(camel, name, pascal, category, description), "utf8");

  // Edit existing files
  insertBarrelExport(feBarrelFile, category, name);
  insertSidebarItem(feSidebarFile, category, pascal, name);
  insertRegistryEntry(cliIndexFile, name, camel, category);

  log.info("→ HTML export: add HTML snippets to htmlVariants[] in the new registry file, then run: npm run build:html-css");

  outro(`✔ Created 5 files, updated 3

Next steps:
  1. Implement the component in ${pascal}.tsx
  2. Update ${name}.types.ts with your actual props
  3. Update the CLI registry entry in src/registry/components/${name}.ts
     — replace the stub file contents with the final component source
  4. Update the doc page SOURCE constant and add real previews
  5. Run npm run build in ../bakethere to verify TypeScript`);
}

if (require.main === module) {
  main().catch((err) => { console.error(err); process.exit(1); });
}
