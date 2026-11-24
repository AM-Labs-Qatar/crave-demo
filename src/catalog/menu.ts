import { readFileSync } from "node:fs";
import path from "node:path";
import type { BrandId } from "@/brands/brands";
import type { BrandCatalog, Dish } from "./types";

export type { Category, Dish, BrandCatalog, Selection } from "./types";
export { isPatternImage } from "./images";

const cache = new Map<BrandId, BrandCatalog>();

function dataPath(brandId: BrandId) {
  return path.join(process.cwd(), "data", `${brandId}.json`);
}

/** Server-only. Do not import from client components. */
export function loadCatalog(brandId: BrandId): BrandCatalog {
  const hit = cache.get(brandId);
  if (hit) return hit;
  const raw = readFileSync(dataPath(brandId), "utf8");
  const catalog = JSON.parse(raw) as BrandCatalog;
  if (catalog.brandId !== brandId) {
    throw new Error(`Catalog brand mismatch: expected ${brandId}`);
  }
  catalog.settings = {
    currencyEn: catalog.settings?.currencyEn || "QAR",
    currencyAr: catalog.settings?.currencyAr || "ر.ق",
    logo: catalog.settings?.logo || `/brand/${brandId}-mark.png`,
  };
  cache.set(brandId, catalog);
  return catalog;
}

export function dishById(catalog: BrandCatalog, id: string): Dish | undefined {
  return catalog.dishes.find((d) => d.id === id);
}
