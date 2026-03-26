import { existsSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";
import type { BakethereConfig } from "../types";

const CONFIG_FILE = "bakethere.json";

export function hasConfig(cwd: string): boolean {
  return existsSync(join(cwd, CONFIG_FILE));
}

export function readConfig(cwd: string): BakethereConfig {
  const configPath = join(cwd, CONFIG_FILE);
  if (!existsSync(configPath)) {
    throw new Error(`bakethere.json not found at ${configPath}. Run 'bakethere init' first.`);
  }
  return JSON.parse(readFileSync(configPath, "utf-8")) as BakethereConfig;
}

export function writeConfig(cwd: string, config: BakethereConfig): void {
  writeFileSync(join(cwd, CONFIG_FILE), JSON.stringify(config, null, 2) + "\n");
}
