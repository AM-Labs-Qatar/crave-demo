/**
 * Foodics export columns (0-based):
 * id, name, sku, category_reference, tax_group_reference, is_sold_by_weight,
 * is_active, is_stock_product, price, cost, barcode, description,
 * preparation_time, calories, walking_minutes_to_burn_calories, is_high_salt,
 * image, name_localized, description_localized
 */
export const COL = {
  ID: 0,
  NAME: 1,
  SKU: 2,
  ACTIVE: 6,
  PRICE: 8,
  COST: 9,
  DESC: 11,
  IMAGE: 16,
  NAME_AR: 17,
  DESC_AR: 18,
} as const;

export type ParsedRow = {
  id: string;
  sku?: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  /** Numeric QAR from sheet; 0 stays 0 (caller maps to null for display). */
  priceQar: number;
  imageUrl: string;
};

export function isActive(raw: string): boolean {
  const v = raw.trim().toLowerCase();
  return v === "yes" || v === "true" || v === "1" || v === "active";
}

/** Minimal RFC4180 CSV splitter that keeps quoted commas. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let i = 0;
  let inQuotes = false;
  const src = text.replace(/^\uFEFF/, "");
  while (i < src.length) {
    const ch = src[i]!;
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          cell += '"';
          i += 2;
          continue;
        }
        inQuotes = false;
        i += 1;
        continue;
      }
      cell += ch;
      i += 1;
      continue;
    }
    if (ch === '"') {
      inQuotes = true;
      i += 1;
      continue;
    }
    if (ch === ",") {
      row.push(cell);
      cell = "";
      i += 1;
      continue;
    }
    if (ch === "\n" || (ch === "\r" && src[i + 1] === "\n")) {
      row.push(cell);
      cell = "";
      if (row.some((c) => c.trim() !== "")) rows.push(row);
      row = [];
      i += ch === "\r" ? 2 : 1;
      continue;
    }
    if (ch === "\r") {
      row.push(cell);
      cell = "";
      if (row.some((c) => c.trim() !== "")) rows.push(row);
      row = [];
      i += 1;
      continue;
    }
    cell += ch;
    i += 1;
  }
  row.push(cell);
  if (row.some((c) => c.trim() !== "")) rows.push(row);
  return rows;
}

export function parsePrice(raw: string): number {
  const n = Number(String(raw).replace(/,/g, "").trim());
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.round(n * 100) / 100;
}

export function slugifyCategory(title: string): string {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase()
    .slice(0, 80) || "category";
}

function decodeEntities(value: string): string {
  return value
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n: string) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

/** Strip " - Google Sheets" / " - Google Drive" suffixes; decode HTML entities. */
export function cleanPubHtmlTitle(raw: string): string {
  let t = decodeEntities(raw).trim();
  t = t.replace(/\s*[-–—]\s*Google (?:Sheets|Drive)\s*$/i, "");
  t = t.replace(/\s*Google (?:Sheets|Drive)\s*$/i, "");
  return t.trim();
}

/** Reject login walls and empty titles so the official sheet name stays. */
export function usableTitle(value: string | null): string | null {
  if (!value) return null;
  if (/sign in|google accounts|page not found|google sheets/i.test(value)) return null;
  return value;
}

export function extractTitleFromPubHtml(html: string): string | null {
  const m = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  if (!m?.[1]) return null;
  const cleaned = cleanPubHtmlTitle(m[1]);
  return cleaned || null;
}

/**
 * Parse Foodics CSV into active named rows. Never returns `cost`.
 * Skips header row when the first cell looks like "id".
 */
export function rowsFromCsv(csvText: string): ParsedRow[] {
  const table = parseCsv(csvText);
  if (table.length === 0) return [];
  let start = 0;
  const header = table[0]!;
  if (header[0]?.trim().toLowerCase() === "id") start = 1;

  const out: ParsedRow[] = [];
  for (let r = start; r < table.length; r++) {
    const cells = table[r]!;
    const name = (cells[COL.NAME] ?? "").trim();
    if (!name) continue;
    if (!isActive(cells[COL.ACTIVE] ?? "")) continue;

    const id = (cells[COL.ID] ?? "").trim() || `row-${r}`;
    const sku = (cells[COL.SKU] ?? "").trim() || undefined;
    const priceQar = parsePrice(cells[COL.PRICE] ?? "0");
    const description = (cells[COL.DESC] ?? "").trim();
    const imageUrl = (cells[COL.IMAGE] ?? "").trim();
    const nameAr = (cells[COL.NAME_AR] ?? "").trim() || name;
    const descriptionAr = (cells[COL.DESC_AR] ?? "").trim() || description;

    out.push({
      id,
      sku,
      name,
      nameAr,
      description,
      descriptionAr,
      priceQar,
      imageUrl,
    });
  }
  return out;
}

/** Client menu item. `cost` is never copied. Price 0 becomes null. */
export function toMenuItem(
  row: ParsedRow,
  categoryId: string,
  localImage: string,
  id = row.id,
): {
  id: string;
  sku?: string;
  categoryId: string;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  priceQar: number | null;
  image: string;
} {
  return {
    id,
    ...(row.sku ? { sku: row.sku } : {}),
    categoryId,
    nameEn: row.name,
    nameAr: row.nameAr,
    descriptionEn: row.description,
    descriptionAr: row.descriptionAr,
    priceQar: row.priceQar === 0 ? null : row.priceQar,
    image: localImage,
  };
}


/** Alias used by unit tests — maps to the client dish shape in data/*.json. */
export function toClientDish(
  row: ParsedRow,
  section: string,
  localImage: string,
) {
  return {
    id: row.id,
    ...(row.sku ? { sku: row.sku } : {}),
    name: row.name,
    nameAr: row.nameAr,
    description: row.description,
    descriptionAr: row.descriptionAr,
    section,
    priceQar: row.priceQar === 0 ? null : row.priceQar,
    image: localImage,
  };
}
