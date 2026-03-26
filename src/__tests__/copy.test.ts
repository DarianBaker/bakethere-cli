import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { mkdtempSync, rmSync, existsSync, readFileSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { copyFiles } from "../lib/copy";

let tmpDir: string;

beforeEach(() => {
  tmpDir = mkdtempSync(join(tmpdir(), "bt-copy-test-"));
});

afterEach(() => {
  rmSync(tmpDir, { recursive: true, force: true });
});

describe("copyFiles", () => {
  it("writes a file to the target directory", () => {
    const results = copyFiles(
      [{ name: "Button.tsx", content: "export const Button = () => null;" }],
      tmpDir
    );
    expect(results[0].skipped).toBe(false);
    expect(results[0].error).toBeUndefined();
    expect(existsSync(join(tmpDir, "Button.tsx"))).toBe(true);
    expect(readFileSync(join(tmpDir, "Button.tsx"), "utf-8")).toContain("Button");
  });

  it("skips existing file when overwrite is false", () => {
    copyFiles([{ name: "Button.tsx", content: "v1" }], tmpDir);
    const results = copyFiles(
      [{ name: "Button.tsx", content: "v2" }],
      tmpDir,
      { overwrite: false }
    );
    expect(results[0].skipped).toBe(true);
    expect(readFileSync(join(tmpDir, "Button.tsx"), "utf-8")).toBe("v1");
  });

  it("overwrites existing file when overwrite is true", () => {
    copyFiles([{ name: "Button.tsx", content: "v1" }], tmpDir);
    const results = copyFiles(
      [{ name: "Button.tsx", content: "v2" }],
      tmpDir,
      { overwrite: true }
    );
    expect(results[0].skipped).toBe(false);
    expect(readFileSync(join(tmpDir, "Button.tsx"), "utf-8")).toBe("v2");
  });

  it("creates parent directories if they don't exist", () => {
    const nestedDir = join(tmpDir, "a", "b", "c");
    copyFiles([{ name: "file.ts", content: "x" }], nestedDir);
    expect(existsSync(join(nestedDir, "file.ts"))).toBe(true);
  });

  it("returns results for multiple files", () => {
    const results = copyFiles(
      [
        { name: "A.tsx", content: "a" },
        { name: "B.tsx", content: "b" },
      ],
      tmpDir
    );
    expect(results).toHaveLength(2);
    expect(results.every((r) => !r.skipped && !r.error)).toBe(true);
  });
});
