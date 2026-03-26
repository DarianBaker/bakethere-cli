import { Command } from "commander";
import {
  intro,
  outro,
  multiselect,
  spinner,
  log,
  isCancel,
} from "@clack/prompts";
import { join, resolve } from "path";
import { existsSync, mkdirSync, writeFileSync } from "fs";
import { registry, categories } from "../registry";
import { infra } from "../registry/infra";
import { HTML_CSS } from "../registry/html-css-generated";
import type { HtmlVariant } from "../types";

// ── CSS helpers ───────────────────────────────────────────────────────────────

/**
 * Extracts @keyframes blocks and .bt-* class rules from globals CSS content.
 * Skips element resets, *, html, body rules — those are preflight, not needed.
 */
export function extractGlobalsForExport(css: string): string {
  const result: string[] = [];
  const lines = css.split("\n");
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    const shouldCapture =
      line.startsWith("@keyframes ") || /^\.bt-[\w-]/.test(line);

    if (shouldCapture) {
      const blockLines: string[] = [];
      let depth = 0;

      do {
        const l = lines[i];
        blockLines.push(l);
        for (const ch of l) {
          if (ch === "{") depth++;
          if (ch === "}") depth--;
        }
        i++;
      } while (depth > 0 && i < lines.length);

      result.push(blockLines.join("\n"));
    } else {
      i++;
    }
  }

  return result.join("\n\n");
}

/**
 * Combines multiple CSS strings and deduplicates rules by selector.
 * Last-write-wins on selector conflicts.
 */
export function deduplicateCss(cssStrings: string[]): string {
  const combined = cssStrings.filter(Boolean).join("\n\n");
  const seen = new Map<string, string>();
  let depth = 0;
  let blockStart = 0;

  for (let i = 0; i < combined.length; i++) {
    if (combined[i] === "{") {
      depth++;
    } else if (combined[i] === "}") {
      depth--;
      if (depth === 0) {
        const block = combined.slice(blockStart, i + 1).trim();
        if (block) {
          const selector = block.split("{")[0].trim();
          seen.set(selector, block);
        }
        blockStart = i + 1;
      }
    }
  }

  return Array.from(seen.values()).join("\n");
}

/**
 * Assembles a full HTML document for a component with all its variants.
 */
export function assembleHtml(name: string, variants: HtmlVariant[]): string {
  const title = name
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(" ");

  const variantHtml = variants
    .map((v) => `  <!-- variant: ${v.name} -->\n  ${v.html}`)
    .join("\n\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BakeThere \u2013 ${title}</title>
  <link rel="stylesheet" href="./styles.css">
</head>
<body data-bt-theme="plain">
${variantHtml}
</body>
</html>`;
}

// ── Command ───────────────────────────────────────────────────────────────────

export const exportCommand = new Command("export")
  .description("Export BakeThere components as plain HTML + CSS (no React required)")
  .argument("[components...]", "Component names to export")
  .option("-a, --all", "Export all components", false)
  .option("-o, --output <dir>", "Output directory", "./bakethere-html")
  .option("--overwrite", "Overwrite existing files without prompting", false)
  .option("-y, --yes", "Skip interactive prompts; treat conflicts as errors", false)
  .action(
    async (
      componentArgs: string[],
      options: {
        all: boolean;
        output: string;
        overwrite: boolean;
        yes: boolean;
      }
    ) => {
      const cwd = process.cwd();
      intro("BakeThere Export");

      // ── 1. Validate component names ─────────────────────────────────────────
      const unknown = componentArgs.filter((n) => !registry[n]);
      if (unknown.length > 0) {
        for (const name of unknown) {
          log.error(
            `Unknown component: "${name}". Run 'bakethere list' to see available components.`
          );
        }
        process.exit(1);
      }

      // ── 2. Resolve component list ───────────────────────────────────────────
      let selectedNames: string[];

      if (options.all) {
        selectedNames = Object.keys(registry);
      } else if (componentArgs.length > 0) {
        selectedNames = componentArgs;
      } else if (options.yes) {
        log.error(
          "Specify component names or use --all when using --yes. Example: bakethere export button badge"
        );
        process.exit(1);
      } else {
        const allOptions = Object.entries(categories).flatMap(([cat, names]) =>
          names.map((n) => ({ value: n, label: n, hint: cat }))
        );
        const selected = await multiselect({
          message: "Which components would you like to export?",
          options: allOptions,
          required: true,
        });
        if (isCancel(selected)) {
          log.info("Cancelled.");
          process.exit(0);
        }
        selectedNames = selected as string[];
      }

      // ── 3. Collect exportable components ────────────────────────────────────
      const exportable: Array<{ name: string; variants: HtmlVariant[] }> = [];

      for (const name of selectedNames) {
        const comp = registry[name];
        if (!comp.htmlVariants || comp.htmlVariants.length === 0) {
          log.warn(`Skipping "${name}" — no HTML variants defined.`);
          continue;
        }
        if (!HTML_CSS[name]) {
          log.warn(
            `Skipping "${name}" — CSS not pre-computed yet. Run: npm run build:html-css`
          );
          continue;
        }
        exportable.push({ name, variants: comp.htmlVariants });
      }

      if (exportable.length === 0) {
        log.error(
          "No components could be exported. Add htmlVariants to registry entries and run npm run build:html-css."
        );
        process.exit(1);
      }

      // ── 4. Assemble styles.css ──────────────────────────────────────────────
      const tokensCss = infra["tokens"].content;
      const globalsCss = infra["globals"].content;
      const globalsExtract = extractGlobalsForExport(globalsCss);
      const utilityCss = deduplicateCss(exportable.map((e) => HTML_CSS[e.name] ?? ""));

      const stylesCss = [
        "/* BakeThere tokens — add data-bt-theme=\"plain\"|\"dark\"|\"warm\" to a parent element to activate a theme */",
        tokensCss,
        globalsExtract ? "/* BakeThere animations and custom classes */" : "",
        globalsExtract,
        "/* Utility classes */",
        utilityCss,
      ]
        .filter(Boolean)
        .join("\n\n");

      // ── 5. Resolve and create output dir ────────────────────────────────────
      const outputDir = resolve(cwd, options.output);
      mkdirSync(outputDir, { recursive: true });

      // ── 6. Write files ──────────────────────────────────────────────────────
      const s = spinner();
      s.start("Writing files...");

      const written: string[] = [];
      let hasErrors = false;

      function writeFile(filePath: string, content: string, displayName: string) {
        if (existsSync(filePath) && !options.overwrite) {
          if (options.yes) {
            log.error(`${displayName} already exists. Use --overwrite to replace it.`);
            hasErrors = true;
            return;
          }
        }
        try {
          writeFileSync(filePath, content, "utf-8");
          written.push(displayName);
        } catch (e) {
          log.error(`Failed to write ${displayName}: ${String(e)}`);
          hasErrors = true;
        }
      }

      writeFile(join(outputDir, "styles.css"), stylesCss, "styles.css");

      for (const { name, variants } of exportable) {
        writeFile(
          join(outputDir, `${name}.html`),
          assembleHtml(name, variants),
          `${name}.html`
        );
      }

      s.stop("Done");

      if (hasErrors) {
        outro("Export finished with errors. Some files may not have been written.");
        process.exit(1);
      } else {
        for (const f of written) {
          log.success(`${join(options.output, f)}`);
        }
        outro(`Exported ${written.length} file(s) to ${options.output}`);
      }
    }
  );
