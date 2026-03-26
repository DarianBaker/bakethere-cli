import { existsSync, mkdirSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import type { RegistryFile } from "../types";

export interface CopyResult {
  path: string;
  skipped: boolean;
  error?: string;
}

export function copyFiles(
  files: RegistryFile[],
  targetDir: string,
  options: { overwrite?: boolean } = {}
): CopyResult[] {
  const results: CopyResult[] = [];

  for (const file of files) {
    const dest = join(targetDir, file.name);
    if (existsSync(dest) && !options.overwrite) {
      results.push({ path: dest, skipped: true });
      continue;
    }
    try {
      mkdirSync(dirname(dest), { recursive: true });
      writeFileSync(dest, file.content, "utf-8");
      results.push({ path: dest, skipped: false });
    } catch (e) {
      results.push({ path: dest, skipped: false, error: String(e) });
    }
  }

  return results;
}
