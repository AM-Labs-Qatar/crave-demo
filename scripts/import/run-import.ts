/**
 * One-off importer: fetch published Foodics CSVs + pubhtml titles,
 * download photos under public/menu/{brand}/, write data/{brand}.json.
 * Never fetches Google Sheets or Foodics S3 at runtime.
 */
import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { BRANDS, type BrandId } from "../../src/brands/brands";
import type { BrandCatalog, Category, Dish } from "../../src/catalog/types";
import {
  extractTitleFromPubHtml,
  rowsFromCsv,
  slugifyCategory,
  toClientDish,
} from "./parse-csv";
import { SHEETS, csvToPubHtml } from "./sheets";
import { uiCopyFor } from "./ui-copy";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const DATA = path.join(ROOT, "data");
const PUBLIC_MENU = path.join(ROOT, "public", "menu");

async function fetchText(url: string): Promise<string> {
  let lastErr: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "user-agent": "crave-demo-import/1.0" },
        redirect: "follow",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (err) {
      lastErr = err;
      if (attempt === 0) await new Promise((r) => setTimeout(r, 800));
    }
  }
  throw new Error(`Failed to fetch ${url}: ${String(lastErr)}`);
}

async function fetchBuffer(url: string): Promise<Buffer | null> {
  let last = "unknown";
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "user-agent": "Mozilla/5.0 (compatible; crave-demo-import/1.0)" },
        redirect: "follow",
        signal: AbortSignal.timeout(25_000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      last = err instanceof Error ? err.message : String(err);
      if (attempt === 1) console.error(`retry ${url} (${last})`);
    }
  }
  console.error(`image failed ${url} — ${last}`);
  return null;
}

async function resolveTitle(csvUrl: string, fallback: string): Promise<string> {
  try {
    const html = await fetchText(csvToPubHtml(csvUrl));
    return extractTitleFromPubHtml(html) ?? fallback;
  } catch {
    return fallback;
  }
}

function extFromUrl(url: string): string {
  try {
    const p = new URL(url).pathname.toLowerCase();
    if (p.endsWith(".png")) return ".png";
    if (p.endsWith(".webp")) return ".webp";
    if (p.endsWith(".gif")) return ".gif";
    return ".jpg";
  } catch {
    return ".jpg";
  }
}

async function savePhoto(
  brandId: BrandId,
  dishId: string,
  imageUrl: string,
): Promise<string> {
  const placeholder = `/brand/${brandId}-pattern.svg`;
  if (!imageUrl || !/^https?:\/\//i.test(imageUrl)) return placeholder;

  const dir = path.join(PUBLIC_MENU, brandId);
  await mkdir(dir, { recursive: true });
  const hash = createHash("sha1").update(imageUrl).digest("hex").slice(0, 10);
  const safeId = dishId.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40) || "item";
  const file = `${safeId}-${hash}.jpg`;
  const abs = path.join(dir, file);
  const publicPath = `/menu/${brandId}/${file}`;

  const buf = await fetchBuffer(imageUrl);
  if (!buf) return placeholder;

  try {
    await sharp(buf)
      .rotate()
      .resize({ width: 1400, height: 1400, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: "4:4:4" })
      .toFile(abs);
    return publicPath;
  } catch {
    // Fall back to original bytes with a matching extension if sharp fails.
    const fallback = path.join(dir, `${safeId}-${hash}${extFromUrl(imageUrl)}`);
    await writeFile(fallback, buf);
    return `/menu/${brandId}/${path.basename(fallback)}`;
  }
}

async function importBrand(brandId: BrandId): Promise<BrandCatalog> {
  const brand = BRANDS[brandId];
  const sources = SHEETS.filter((s) => s.brandId === brandId);
  const categories: Category[] = [];
  const dishes: Dish[] = [];
  const usedIds = new Set<string>();

  for (let i = 0; i < sources.length; i++) {
    const source = sources[i]!;
    console.log(`  [${brandId}] ${source.title}`);
    const title = await resolveTitle(source.csvUrl, source.title);
    const section = slugifyCategory(title);
    categories.push({
      id: section,
      name: title,
      nameAr: title,
      order: i,
    });

    let csvText: string;
    try {
      csvText = await fetchText(source.csvUrl);
    } catch (err) {
      console.error(`RETRY FAILED: ${source.csvUrl}`);
      throw err;
    }

    const rows = rowsFromCsv(csvText);
    for (const row of rows) {
      let id = row.id;
      if (usedIds.has(id)) id = `${brandId}-${id}-${usedIds.size}`;
      usedIds.add(id);
      const image = await savePhoto(brandId, id, row.imageUrl);
      dishes.push(toClientDish({ ...row, id }, section, image));
    }
  }

  return {
    brandId,
    categories,
    dishes,
    settings: {
      currencyEn: "QAR",
      currencyAr: "ر.ق",
      logo: brand.logo,
    },
    copy: uiCopyFor(brandId),
  };
}

async function main() {
  await mkdir(DATA, { recursive: true });
  await mkdir(PUBLIC_MENU, { recursive: true });

  const counts: Record<string, number> = {};
  for (const brandId of ["float", "aseer", "bag"] as BrandId[]) {
    console.log(`Importing ${brandId}…`);
    const catalog = await importBrand(brandId);
    const out = path.join(DATA, `${brandId}.json`);
    // Ensure cost never sneaks into client JSON.
    const raw = JSON.stringify(catalog, null, 2);
    if (/"cost"\s*:/i.test(raw)) throw new Error("cost field leaked into catalog JSON");
    await writeFile(out, raw + "\n", "utf8");
    counts[brandId] = catalog.dishes.length;
    console.log(`  → ${catalog.dishes.length} active items, ${catalog.categories.length} categories`);
  }

  console.log("\nDone:", counts);
  const expected = { float: 94, aseer: 147, bag: 42 };
  for (const [k, exp] of Object.entries(expected)) {
    const got = counts[k] ?? 0;
    if (got !== exp) {
      console.warn(`  note: ${k} expected ~${exp} last verified, got ${got}`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
