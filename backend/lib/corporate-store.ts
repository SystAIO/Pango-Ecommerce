import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { CorporateConfig } from "./corporate-config";

const FILE = path.join(process.cwd(), ".data", "corporate-config.json");

export function readCorporateConfig(): CorporateConfig | null {
  try {
    return JSON.parse(readFileSync(FILE, "utf8")) as CorporateConfig;
  } catch {
    return null;
  }
}

export function writeCorporateConfig(config: CorporateConfig): void {
  mkdirSync(path.dirname(FILE), { recursive: true });
  writeFileSync(FILE, JSON.stringify(config, null, 2));
}
