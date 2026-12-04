import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { CorporateProductsConfig } from "./corporate-products-config";

const FILE = path.join(process.cwd(), ".data", "corporate-products.json");

export function readProductPages(): CorporateProductsConfig | null {
  try {
    return JSON.parse(readFileSync(FILE, "utf8")) as CorporateProductsConfig;
  } catch {
    return null;
  }
}

export function writeProductPages(config: CorporateProductsConfig): void {
  mkdirSync(path.dirname(FILE), { recursive: true });
  writeFileSync(FILE, JSON.stringify(config, null, 2));
}
