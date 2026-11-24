export type BrandId = "float" | "aseer" | "bag";

/** Category from a published sheet title (emoji kept). */
export type Category = {
  id: string;
  name: string;
  nameAr: string;
  order: number;
};

/**
 * Fixed-price menu item. `priceQar` is null when the sheet price is 0 —
 * hide the number and treat as “options chosen in store”.
 */
export type Dish = {
  id: string;
  sku?: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  section: string;
  priceQar: number | null;
  image: string;
  imageAlt?: string;
  imageAltAr?: string;
};

export type CatalogSettings = {
  currencyEn: string;
  currencyAr: string;
  logo: string;
};

export type UiCopy = Record<"en" | "ar", Record<string, string>>;

/** Static catalog document written by the import script. */
export type BrandCatalog = {
  brandId: BrandId;
  categories: Category[];
  dishes: Dish[];
  settings: CatalogSettings;
  copy?: UiCopy;
};

/** Empty selection — Crave items are fixed-price. */
export type Selection = Record<string, never>;
