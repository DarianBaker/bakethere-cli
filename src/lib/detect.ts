import { existsSync } from "fs";
import { join } from "path";

export interface DetectedProject {
  hasSrcDir: boolean;
  hasTypeScript: boolean;
  hasUtils: boolean;
}

export function detectProject(cwd: string): DetectedProject {
  return {
    hasSrcDir: existsSync(join(cwd, "src")),
    hasTypeScript: existsSync(join(cwd, "tsconfig.json")),
    hasUtils: existsSync(join(cwd, "src/lib/utils.ts")) || existsSync(join(cwd, "lib/utils.ts")),
  };
}
