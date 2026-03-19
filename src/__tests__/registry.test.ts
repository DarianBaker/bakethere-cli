import { describe, it, expect } from "vitest";
import { registry, categories } from "../registry";

const ALL_NAMES = Object.values(categories).flat();

describe("registry completeness", () => {
  it("registry has an entry for every component listed in categories", () => {
    for (const name of ALL_NAMES) {
      expect(registry[name], `Missing registry entry: "${name}"`).toBeDefined();
    }
  });

  it("every registry component has required fields", () => {
    for (const [name, comp] of Object.entries(registry)) {
      expect(comp.name, `${name}: missing name`).toBeTruthy();
      expect(comp.category, `${name}: missing category`).toBeTruthy();
      expect(comp.infraDeps, `${name}: missing infraDeps`).toBeDefined();
      expect(comp.componentDeps, `${name}: missing componentDeps`).toBeDefined();
      expect(comp.files.length, `${name}: no files`).toBeGreaterThan(0);
    }
  });

  it("every component's infraDeps are valid sentinels", () => {
    const valid = new Set(["tokens", "globals", "provider", "utils"]);
    for (const [name, comp] of Object.entries(registry)) {
      for (const dep of comp.infraDeps) {
        expect(valid.has(dep), `${name}: invalid infraDep "${dep}"`).toBe(true);
      }
    }
  });

  it("every componentDep references a known registry entry", () => {
    for (const [name, comp] of Object.entries(registry)) {
      for (const dep of comp.componentDeps) {
        expect(registry[dep], `${name}: unknown componentDep "${dep}"`).toBeDefined();
      }
    }
  });
});
