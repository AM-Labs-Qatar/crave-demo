import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BRAND_LIST, themeStyle } from "../src/brands/brands";

function channel(hex: string, index: number) {
  const raw = hex.slice(1);
  const full = raw.length === 3 ? raw.split("").map((c) => c + c).join("") : raw;
  const value = parseInt(full.slice(index * 2, index * 2 + 2), 16) / 255;
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function contrast(a: string, b: string) {
  const lum = (hex: string) =>
    0.2126 * channel(hex, 0) + 0.7152 * channel(hex, 1) + 0.0722 * channel(hex, 2);
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe("filled actions", () => {
  it("keeps label text readable on every brand accent", () => {
    for (const brand of BRAND_LIST) {
      assert.ok(
        contrast(brand.accent, brand.onAccent) >= 4.5,
        `${brand.id} accent ${brand.accent} on ${brand.onAccent}`,
      );
    }
  });

  it("paints the action from the brand, and leaves fields on their own radius", () => {
    for (const brand of BRAND_LIST) {
      const style = themeStyle(brand);
      assert.equal(style["--btn-radius"], brand.theme.button);
      assert.equal(style["--btn-track"], brand.theme.track);
      assert.equal(style["--btn-transform"], brand.theme.transform);
      assert.equal(style["--on-accent"], brand.onAccent);
      assert.equal(style["--control-radius"], brand.theme.control);
    }
  });
});
