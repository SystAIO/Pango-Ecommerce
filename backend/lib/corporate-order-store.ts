import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { CorporateOrder } from "./corporate-orders";

const FILE = path.join(process.cwd(), ".data", "corporate-orders.json");

export function readCorporateOrders(): CorporateOrder[] {
  try {
    const parsed = JSON.parse(readFileSync(FILE, "utf8")) as CorporateOrder[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeCorporateOrders(orders: CorporateOrder[]): void {
  mkdirSync(path.dirname(FILE), { recursive: true });
  writeFileSync(FILE, JSON.stringify(orders, null, 2));
}
