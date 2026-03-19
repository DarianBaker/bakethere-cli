import { Command } from "commander";
import {
  intro,
  outro,
  multiselect,
  spinner,
  log,
  isCancel,
} from "@clack/prompts";
import { join, relative, resolve } from "path";
import { mkdirSync } from "fs";
import { registry, categories } from "../registry";
import { infra } from "../registry/infra";
import { hasConfig, readConfig, writeConfig } from "../lib/config";
import { detectProject } from "../lib/detect";
import { copyFiles } from "../lib/copy";
import { rewriteImports } from "../lib/rewrite";
import type { BakethereConfig, InfraDep, RegistryFile } from "../types";

// ── Dependency resolution ─────────────────────────────────────────────────────

function resolveComponents(names: string[]): {
  components: string[];
  infraDeps: Set<InfraDep>;
} {
  const visited = new Set<string>();
  const infraDeps = new Set<InfraDep>();
  const queue = [...names];

  while (queue.length > 0) {
    const name = queue.shift()!;
    if (visited.has(name)) continue;
    visited.add(name);

    const comp = registry[name];
    if (!comp) continue;

    comp.infraDeps.forEach((d) => infraDeps.add(d));
    comp.componentDeps.forEach((d) => {
      if (!visited.has(d)) queue.push(d);
    });
  }

  return { components: Array.from(visited), infraDeps };
}

// ── Import rewriting ──────────────────────────────────────────────────────────

function rewriteFiles(files: RegistryFile[], config: BakethereConfig): RegistryFile[] {
  return files.map((f) => ({
    ...f,
    content: f.name.endsWith(".css")
      ? f.content
      : rewriteImports(f.content, config),
  }));
}

// ── Command ───────────────────────────────────────────────────────────────────

export const addCommand = new Command("add")
  .description("Add one or more BakeThere components to your project")
  .argument("[components...]", "Component names to add")
  .option("-o, --overwrite", "Overwrite existing files", false)
  .option("--path <dir>", "Override output directory for component files")
  .option("-y, --yes", "Skip prompts and use defaults", false)
  .action(async (componentArgs: string[], options: { overwrite: boolean; path?: string; yes: boolean }) => {
    const cwd = process.cwd();

    intro("BakeThere");

    // ── 1. Validate component names ───────────────────────────────────────────
    const unknown = componentArgs.filter((n) => !registry[n]);
    if (unknown.length > 0) {
      for (const name of unknown) {
        log.error(`Unknown component: "${name}". Run 'bakethere list' to see available components.`);
      }
      process.exit(1);
    }

    // ── 2. Prompt if no components given ─────────────────────────────────────
    let selectedNames = componentArgs;
    if (selectedNames.length === 0 && options.yes) {
      log.error("Specify component names when using --yes. Example: bakethere add button card");
      process.exit(1);
    }
    if (selectedNames.length === 0) {
      const allOptions = Object.entries(categories).flatMap(([cat, names]) =>
        names.map((n) => ({ value: n, label: n, hint: cat }))
      );
      const selected = await multiselect({
        message: "Which components would you like to add?",
        options: allOptions,
        required: true,
      });
      if (isCancel(selected)) {
        log.info("Cancelled.");
        process.exit(0);
      }
      selectedNames = selected as string[];
    }

    // ── 3. Ensure config exists ───────────────────────────────────────────────
    if (!hasConfig(cwd)) {
      log.warn("bakethere.json not found. Running init first...");
      const detected = detectProject(cwd);
      const config: BakethereConfig = {
        componentsDir: detected.hasSrcDir ? "src/components/ui" : "components/ui",
        componentsAlias: "@/components/ui",
        stylesDir: detected.hasSrcDir ? "src/styles" : "styles",
        aliases: { utils: "@/lib/utils" },
      };
      writeConfig(cwd, config);
      log.info("bakethere.json created with defaults. Edit it to customize paths.");
    }

    const config = readConfig(cwd);
    // resolve --path relative to cwd if given; otherwise use configured dir
    const componentsDir = options.path
      ? resolve(cwd, options.path)
      : join(cwd, config.componentsDir);
    const stylesDir = join(cwd, config.stylesDir);
    const detected = detectProject(cwd);
    const utilsDir = resolve(cwd, detected.hasSrcDir ? "src/lib" : "lib");

    // ── 4. Resolve all deps ───────────────────────────────────────────────────
    const { components, infraDeps } = resolveComponents(selectedNames);

    // ── 5. Copy infra files (deduplicated) ────────────────────────────────────
    const s = spinner();
    s.start("Setting up infrastructure");
    mkdirSync(stylesDir, { recursive: true });
    mkdirSync(componentsDir, { recursive: true });
    mkdirSync(utilsDir, { recursive: true });

    const stylesInfra: RegistryFile[] = [];    // .css files → stylesDir
    const utilsInfra: RegistryFile[] = [];     // utils.ts → utilsDir
    const componentInfra: RegistryFile[] = []; // everything else → componentsDir

    for (const dep of infraDeps) {
      const file = infra[dep];
      if (!file) continue;
      if (file.name.endsWith(".css")) {
        stylesInfra.push(file);
      } else if (dep === "utils") {
        utilsInfra.push(file);
      } else {
        componentInfra.push(file);
      }
    }

    copyFiles(stylesInfra, stylesDir, { overwrite: options.overwrite });
    copyFiles(utilsInfra, utilsDir, { overwrite: options.overwrite });
    copyFiles(componentInfra, componentsDir, { overwrite: options.overwrite });
    s.stop("Infrastructure ready");

    // ── 6. Copy component files ───────────────────────────────────────────────
    const npmDepsNeeded: string[] = [];
    let hasErrors = false;

    for (const name of components) {
      const comp = registry[name];
      const rewritten = rewriteFiles(comp.files, config);
      const results = copyFiles(rewritten, componentsDir, { overwrite: options.overwrite });

      for (const r of results) {
        const rel = relative(cwd, r.path);
        if (r.error) {
          log.error(`Failed to write ${rel}: ${r.error}`);
          hasErrors = true;
        } else if (r.skipped) {
          log.warn(`Skipped (already exists): ${rel}`);
        } else {
          log.success(`Added: ${rel}`);
        }
      }

      comp.npmDeps.forEach((d) => npmDepsNeeded.push(d));
    }

    // ── 7. Summary ────────────────────────────────────────────────────────────
    if (npmDepsNeeded.length > 0) {
      log.info(`Install peer dependencies:\n  npm install ${[...new Set(npmDepsNeeded)].join(" ")}`);
    }

    if (hasErrors) {
      outro("Done with errors. Some files may not have been written.");
      process.exit(1);
    } else {
      outro(`Done! ${components.length} component(s) added.`);
    }
  });
