import type { BrandCatalog } from "./types";

/**
 * Copy host for pages that are not a brand menu (landing, kitchen, receipt).
 * `brandId` is unused there. Brand menus load their own catalog.
 */
export function holdingCatalog(): BrandCatalog {
  return {
    brandId: "float",
    categories: [],
    dishes: [],
    settings: {
      currencyEn: "QAR",
      currencyAr: "ر.ق",
      logo: "/brand/float-mark.png",
    },
    copy: {
      en: { brand: "Crave Holding", address: "Qatar" },
      ar: { brand: "كريف هولدنج", address: "قطر" },
    },
  };
}
