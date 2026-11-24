import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import {
  cleanPubHtmlTitle,
  extractTitleFromPubHtml,
  rowsFromCsv,
  slugifyCategory,
  toClientDish,
} from "../scripts/import/parse-csv";

const fixture = readFileSync(
  path.join(path.dirname(fileURLToPath(import.meta.url)), "fixtures/sample-foodics.csv"),
  "utf8",
);

describe("Foodics CSV import", () => {
  it("keeps active rows only and maps Arabic fields", () => {
    const rows = rowsFromCsv(fixture);
    assert.equal(rows.length, 3);
    assert.deepEqual(
      rows.map((r) => r.name),
      ["Matcha Latte", "Icecream cone", "Active One"],
    );
    assert.equal(rows[0]!.nameAr, "لاتيه ماتشا");
    assert.equal(rows[0]!.descriptionAr, "ماتشا كريمي");
    assert.equal(rows[2]!.priceQar, 22.5);
  });

  it("maps zero price to null for client dishes and never exposes cost", () => {
    const rows = rowsFromCsv(fixture);
    const zero = rows.find((r) => r.name === "Icecream cone")!;
    const dish = toClientDish(zero, "ice-cream", "/menu/aseer/cone.jpg");
    assert.equal(dish.priceQar, null);
    assert.equal("cost" in dish, false);
    const json = JSON.stringify(dish);
    assert.equal(/cost/i.test(json), false);
  });

  it("cleans pubhtml category titles", () => {
    assert.equal(
      cleanPubHtmlTitle("🥪Sandwiches - Google Sheets"),
      "🥪Sandwiches",
    );
    assert.equal(
      extractTitleFromPubHtml("<html><title>🍦Soft Serve Icecream &#39;s &amp; Co - Google Sheets</title></html>"),
      "🍦Soft Serve Icecream 's & Co",
    );
    assert.equal(slugifyCategory("🥗 Bowls"), "bowls");
  });
});
