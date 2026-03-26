import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { mkdtempSync, rmSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { readConfig, writeConfig, hasConfig } from "../lib/config";
import type { BakethereConfig } from "../types";

const testConfig: BakethereConfig = {
  componentsDir: "src/components/ui",
  componentsAlias: "@/components/ui",
  stylesDir: "src/styles",
  aliases: { utils: "@/lib/utils" },
};

let tmpDir: string;

beforeEach(() => {
  tmpDir = mkdtempSync(join(tmpdir(), "bt-test-"));
});

afterEach(() => {
  rmSync(tmpDir, { recursive: true, force: true });
});

describe("hasConfig", () => {
  it("returns false when bakethere.json does not exist", () => {
    expect(hasConfig(tmpDir)).toBe(false);
  });

  it("returns true when bakethere.json exists", () => {
    writeFileSync(join(tmpDir, "bakethere.json"), JSON.stringify(testConfig));
    expect(hasConfig(tmpDir)).toBe(true);
  });
});

describe("writeConfig + readConfig", () => {
  it("round-trips config correctly", () => {
    writeConfig(tmpDir, testConfig);
    const loaded = readConfig(tmpDir);
    expect(loaded).toEqual(testConfig);
  });

  it("writeConfig creates bakethere.json with pretty formatting", () => {
    writeConfig(tmpDir, testConfig);
    const { readFileSync } = require("fs");
    const raw = readFileSync(join(tmpDir, "bakethere.json"), "utf-8");
    expect(raw).toContain("\n"); // pretty-printed
  });
});

describe("readConfig", () => {
  it("throws if bakethere.json is missing", () => {
    expect(() => readConfig(tmpDir)).toThrow();
  });
});
