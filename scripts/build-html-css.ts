/**
 * build-html-css.ts
 * Dev-time script: generates per-component CSS from htmlVariants using Tailwind v4.
 * Writes output to src/registry/html-css-generated.ts.
 *
 * Run: npm run build:html-css
 * Re-run whenever you change htmlVariants in any registry component.
 */

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execSync } from "node:child_process";
import { registry } from "../src/registry";

const CLI_ROOT = path.resolve(__dirname, "..");
const GENERATED_PATH = path.join(CLI_ROOT, "src/registry/html-css-generated.ts");

/** Extract all class name tokens from an HTML string's class="..." attributes */
function extractClasses(html: string): string[] {
  const allClasses: string[] = [];
  const classAttrRegex = /class="([^"]*)"/g;
  let match: RegExpExecArray | null;
  while ((match = classAttrRegex.exec(html)) !== null) {
    const classes = match[1].split(/\s+/).filter(Boolean);
    allClasses.push(...classes);
  }
  return [...new Set(allClasses)];
}

/**
 * Strip non-utility rules from generated Tailwind CSS.
 * Removes @layer base (element resets) and [data-bt-*] blocks.
 * Unwraps @layer utilities/theme/components wrappers.
 * Keeps utility class selectors and Tailwind theme :root vars.
 */
function stripNonUtilities(css: string): string {
  let result = css;

  // Remove @layer base { ... } blocks (including nested braces)
  const layerBaseRegex = /@layer\s+base\s*\{/g;
  let match: RegExpExecArray | null;

  while ((match = layerBaseRegex.exec(result)) !== null) {
    const start = match.index;
    let depth = 0;
    let i = match.index;
    while (i < result.length) {
      if (result[i] === "{") depth++;
      else if (result[i] === "}") {
        depth--;
        if (depth === 0) {
          result = result.slice(0, start) + result.slice(i + 1);
          break;
        }
      }
      i++;
    }
    layerBaseRegex.lastIndex = 0; // reset after splice
  }

  // Remove [data-bt-*] blocks
  result = result.replace(/\[data-bt-[^\]]*\][^{]*\{[^}]*\}/g, "");

  // Unwrap @layer wrappers (keep contents)
  result = result.replace(/@layer\s+utilities\s*\{([\s\S]*?)\}(?:\s*$|\s*@)/g, "$1");
  result = result.replace(/@layer\s+components\s*\{([\s\S]*?)\}(?:\s*$|\s*@)/g, "$1");

  return result.trim();
}

async function buildHtmlCss() {
  // Use a temp dir inside CLI_ROOT so Tailwind can resolve `@import "tailwindcss"` from local node_modules
  const tmpDir = fs.mkdtempSync(path.join(CLI_ROOT, "bakethere-build-"));
  console.log("Building HTML/CSS for export...");
  console.log(`Temp dir: ${tmpDir}`);

  const results: Record<string, string> = {};

  for (const [name, comp] of Object.entries(registry)) {
    if (!comp.htmlVariants || comp.htmlVariants.length === 0) {
      console.log(`  [skip] ${name} — no htmlVariants`);
      results[name] = "";
      continue;
    }

    // 1. Collect all classes from HTML variants
    const allHtml = comp.htmlVariants.map((v) => v.html).join(" ");
    const classes = extractClasses(allHtml);

    if (classes.length === 0) {
      console.log(`  [skip] ${name} — no classes found in htmlVariants`);
      results[name] = "";
      continue;
    }

    // 2. Write temp HTML file containing the class names
    const htmlFile = path.join(tmpDir, `${name}.html`);
    // Put all classes on a single element so Tailwind scans them
    fs.writeFileSync(
      htmlFile,
      `<!DOCTYPE html><html><body><div class="${classes.join(" ")}"></div></body></html>`,
      "utf-8"
    );

    // 3. Write temp Tailwind input CSS file
    const inputCssFile = path.join(tmpDir, `${name}-input.css`);
    fs.writeFileSync(
      inputCssFile,
      `@import "tailwindcss";\n@source "${htmlFile.replace(/\\/g, "/")}";\n`,
      "utf-8"
    );

    // 4. Output CSS file path
    const outputCssFile = path.join(tmpDir, `${name}-output.css`);

    // 5. Run Tailwind v4 CLI
    // Use local binary directly (npx can fail to resolve @tailwindcss/cli on some environments)
    const twBin = path.join(CLI_ROOT, "node_modules", ".bin", "tailwindcss");
    try {
      execSync(
        `"${twBin}" -i "${inputCssFile}" -o "${outputCssFile}"`,
        {
          cwd: CLI_ROOT,
          stdio: "pipe",
          timeout: 60_000,
        }
      );
    } catch (e) {
      console.error(`  [error] ${name}: Tailwind CLI failed`);
      console.error(String(e));
      results[name] = "";
      continue;
    }

    if (!fs.existsSync(outputCssFile)) {
      console.error(`  [error] ${name}: output file not created`);
      results[name] = "";
      continue;
    }

    // 6. Read and strip non-utility CSS
    const rawCss = fs.readFileSync(outputCssFile, "utf-8");
    const cleaned = stripNonUtilities(rawCss);
    results[name] = cleaned;
    console.log(`  [done] ${name} — ${cleaned.length} chars`);
  }

  // 7. Write html-css-generated.ts
  const entries = Object.entries(results)
    .map(([name, css]) => {
      const escaped = css.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
      return `  "${name}": \`${escaped}\``;
    })
    .join(",\n");

  const output = `// AUTO-GENERATED by scripts/build-html-css.ts — do not edit manually
// Run \`npm run build:html-css\` to regenerate after changing htmlVariants

export const HTML_CSS: Record<string, string> = {\n${entries}\n};\n`;

  fs.writeFileSync(GENERATED_PATH, output, "utf-8");
  console.log(`\nWrote: ${GENERATED_PATH}`);

  // 8. Cleanup temp dir
  fs.rmSync(tmpDir, { recursive: true, force: true });
  console.log("Done.");
}

buildHtmlCss().catch((e) => {
  console.error(e);
  process.exit(1);
});
