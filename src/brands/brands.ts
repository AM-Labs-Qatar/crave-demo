export type BrandId = "float" | "aseer" | "bag";

export type Brand = {
  id: BrandId;
  slug: BrandId;
  nameEn: string;
  nameAr: string;
  locationEn: string;
  locationAr: string;
  /** Filled buttons and the category label. The page chrome stays dark. */
  accent: string;
  accentDeep: string;
  /** Text drawn on `accent`. */
  onAccent: string;
  logo: string;
};

export const BRANDS: Record<BrandId, Brand> = {
  float: {
    id: "float",
    slug: "float",
    nameEn: "Float",
    nameAr: "فلوت",
    locationEn: "Lusail Night Market",
    locationAr: "سوق لوسيل الليلي",
    accent: "#4BC7EC",
    accentDeep: "#26BBEB",
    onAccent: "#042633",
    logo: "/brand/float.svg",
  },
  aseer: {
    id: "aseer",
    slug: "aseer",
    nameEn: "Aseer Time",
    nameAr: "عصير تايم",
    locationEn: "Milos District, Legtaifiya",
    locationAr: "حي ميلوس، لقطيفية",
    accent: "#D22027",
    accentDeep: "#B01016",
    onAccent: "#fff",
    logo: "/brand/aseer.svg",
  },
  bag: {
    id: "bag",
    slug: "bag",
    nameEn: "BAG",
    nameAr: "باج",
    locationEn: "Downtown Aspire, Al Waab",
    locationAr: "داون تاون أسباير، الوعب",
    accent: "#E01F4B",
    accentDeep: "#DE0B3F",
    onAccent: "#fff",
    logo: "/brand/bag.svg",
  },
};

export const BRAND_LIST: Brand[] = [BRANDS.float, BRANDS.aseer, BRANDS.bag];

export function isBrandId(value: string): value is BrandId {
  return value === "float" || value === "aseer" || value === "bag";
}

export function accentVars(brand: Brand): Record<"--accent" | "--on-accent", string> {
  return { "--accent": brand.accent, "--on-accent": brand.onAccent };
}
