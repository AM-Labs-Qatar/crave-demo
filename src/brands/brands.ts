import type { CSSProperties } from "react";

export type BrandId = "float" | "aseer" | "bag";

export type Brand = {
  id: BrandId;
  slug: BrandId;
  nameEn: string;
  nameAr: string;
  locationEn: string;
  locationAr: string;
  /** Filled buttons and the category label. */
  accent: string;
  accentDeep: string;
  /** Text drawn on `accent`. */
  onAccent: string;
  /** Full-colour mark for landing cards and chrome. */
  logo: string;
  /** Tile behind the mark so light/dark logos both read. */
  markBg: string;
  /**
   * The paper the guest reads on: sheet, cart, note field.
   * `scrim` is an "r g b" triple painted over the food photo.
   */
  theme: BrandTheme;
};

export type BrandTheme = {
  canvas: string;
  paper: string;
  ink: string;
  muted: string;
  faint: string;
  field: string;
  qty: string;
  line: string;
  grab: string;
  scrim: string;
  radius: string;
  control: string;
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
    logo: "/brand/float-mark.png",
    markBg: "#0B1C22",
    theme: {
      canvas: "#05080A",
      paper: "#07090B",
      ink: "#F4FBFD",
      muted: "rgba(244, 251, 253, 0.72)",
      faint: "rgba(244, 251, 253, 0.5)",
      field: "#12181C",
      qty: "#12181C",
      line: "rgba(75, 199, 236, 0.4)",
      grab: "rgba(244, 251, 253, 0.45)",
      scrim: "4 18 24",
      radius: "24px",
      control: "14px",
    },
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
    logo: "/brand/aseer-mark.png",
    markBg: "#F5F3F0",
    theme: {
      canvas: "#140606",
      paper: "#FFF6F0",
      ink: "#1C0909",
      muted: "#6B3330",
      faint: "#8A4A46",
      field: "#FFFFFF",
      qty: "#FFE4DC",
      line: "rgba(210, 32, 39, 0.32)",
      grab: "rgba(28, 9, 9, 0.28)",
      scrim: "48 8 8",
      radius: "28px",
      control: "16px",
    },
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
    logo: "/brand/bag-mark.png",
    markBg: "#F5F3F0",
    theme: {
      canvas: "#12060A",
      paper: "#FFFFFF",
      ink: "#14080C",
      muted: "#5A3040",
      faint: "#8A6070",
      field: "#FFF0F4",
      qty: "#FFE3EB",
      line: "rgba(224, 31, 75, 0.34)",
      grab: "rgba(20, 8, 12, 0.28)",
      scrim: "40 6 16",
      radius: "12px",
      control: "8px",
    },
  },
};

export function themeStyle(brand: Brand): CSSProperties {
  const theme = brand.theme;
  return {
    "--brand-accent": brand.accent,
    "--on-accent": brand.onAccent,
    "--canvas": theme.canvas,
    "--paper": theme.paper,
    "--paper-ink": theme.ink,
    "--paper-muted": theme.muted,
    "--paper-faint": theme.faint,
    "--paper-field": theme.field,
    "--paper-qty": theme.qty,
    "--paper-line": theme.line,
    "--paper-grab": theme.grab,
    "--scrim": theme.scrim,
    "--sheet-radius": theme.radius,
    "--control-radius": theme.control,
  } as CSSProperties;
}

export const BRAND_LIST: Brand[] = [BRANDS.float, BRANDS.aseer, BRANDS.bag];

export function isBrandId(value: string): value is BrandId {
  return value === "float" || value === "aseer" || value === "bag";
}

export function accentVars(brand: Brand): Record<"--accent" | "--on-accent", string> {
  return { "--accent": brand.accent, "--on-accent": brand.onAccent };
}
