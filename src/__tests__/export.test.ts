import { describe, it, expect } from "vitest";
import {
  extractGlobalsForExport,
  deduplicateCss,
  assembleHtml,
} from "../commands/export";

describe("extractGlobalsForExport", () => {
  it("extracts @keyframes blocks", () => {
    const css = `
body { margin: 0; }

@keyframes bt-toast-in {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

h1 { font-size: 2rem; }

@keyframes bt-shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
`;
    const result = extractGlobalsForExport(css);
    expect(result).toContain("@keyframes bt-toast-in");
    expect(result).toContain("@keyframes bt-shimmer");
    expect(result).not.toContain("body {");
    expect(result).not.toContain("h1 {");
  });

  it("extracts .bt-* class rules", () => {
    const css = `
.some-other-class { color: red; }

.bt-button-group {
  display: flex;
}

.bt-button-group > button:not(:first-child) {
  border-left: none;
}
`;
    const result = extractGlobalsForExport(css);
    expect(result).toContain(".bt-button-group");
    expect(result).not.toContain(".some-other-class");
  });

  it("returns empty string for CSS with no keyframes or .bt-* rules", () => {
    const css = `body { margin: 0; } h1 { color: red; }`;
    const result = extractGlobalsForExport(css);
    expect(result.trim()).toBe("");
  });

  it("handles empty CSS", () => {
    expect(extractGlobalsForExport("")).toBe("");
  });

  it("does not capture rules that have bt in a non-prefix position", () => {
    const css = `.something-not-bt { color: red; }\n.also-bt-like { color: blue; }`;
    const result = extractGlobalsForExport(css);
    expect(result).not.toContain(".something-not-bt");
    expect(result).not.toContain(".also-bt-like");
  });
});

describe("deduplicateCss", () => {
  it("deduplicates rules by selector — last wins", () => {
    const a = `.flex { display: flex; }`;
    const b = `.flex { display: flex; } .block { display: block; }`;
    const result = deduplicateCss([a, b]);
    const flexCount = (result.match(/\.flex\s*\{/g) || []).length;
    expect(flexCount).toBe(1);
    expect(result).toContain(".block");
  });

  it("handles empty strings gracefully", () => {
    const result = deduplicateCss(["", "", `.p-4 { padding: 1rem; }`]);
    expect(result).toContain(".p-4");
  });

  it("combines CSS from multiple components without duplicate selectors", () => {
    const buttonCss = `.inline-flex { display: inline-flex; }\n.items-center { align-items: center; }`;
    const badgeCss = `.inline-flex { display: inline-flex; }\n.font-medium { font-weight: 500; }`;
    const result = deduplicateCss([buttonCss, badgeCss]);
    const inlineFlexCount = (result.match(/\.inline-flex\s*\{/g) || []).length;
    expect(inlineFlexCount).toBe(1);
    expect(result).toContain(".font-medium");
    expect(result).toContain(".items-center");
  });

  it("returns empty string for all-empty inputs", () => {
    expect(deduplicateCss(["", "  ", ""]).trim()).toBe("");
  });
});

describe("assembleHtml", () => {
  it("produces a full HTML document with correct title", () => {
    const html = assembleHtml("button", [
      { name: "solid", html: `<button class="btn">Click</button>` },
    ]);
    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain("BakeThere");
    expect(html).toContain("Button");
    expect(html).toContain('href="./styles.css"');
    expect(html).toContain('data-bt-theme="plain"');
  });

  it("includes all variant HTML snippets with labels", () => {
    const html = assembleHtml("badge", [
      { name: "default", html: `<span class="badge">Badge</span>` },
      { name: "outline", html: `<span class="badge-outline">Outline</span>` },
    ]);
    expect(html).toContain("<!-- variant: default -->");
    expect(html).toContain("<!-- variant: outline -->");
    expect(html).toContain(`<span class="badge">Badge</span>`);
    expect(html).toContain(`<span class="badge-outline">Outline</span>`);
  });

  it("handles kebab-case names as title-cased titles", () => {
    const html = assembleHtml("dropdown-menu", [
      { name: "default", html: `<div></div>` },
    ]);
    expect(html).toContain("Dropdown Menu");
  });

  it("sets data-bt-theme='plain' on body", () => {
    const html = assembleHtml("badge", [{ name: "x", html: `<span>X</span>` }]);
    expect(html).toContain('data-bt-theme="plain"');
  });
});
