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
  voice: BrandVoice;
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
  /** Corner of fields and notes. */
  control: string;
  /** Corner of the filled action. */
  button: string;
  /** Tracking on the filled action. */
  track: string;
  /** Case of the filled action. Arabic turns this off. */
  transform: "none" | "uppercase";
};

/** How the place speaks. The words are the restaurant, not the cart software. */
export type BrandVoice = {
  kindEn: string;
  kindAr: string;
  addEn: string;
  addAr: string;
  orderEn: string;
  orderAr: string;
  emptyEn: string;
  emptyAr: string;
  noteEn: string;
  noteAr: string;
  noteHintEn: string;
  noteHintAr: string;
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
      canvas: "#071016",
      paper: "#F4FBFD",
      ink: "#0B1C22",
      muted: "#3E5C68",
      faint: "#6A8794",
      field: "#FFFFFF",
      qty: "#E7F6FB",
      line: "rgba(75, 199, 236, 0.45)",
      grab: "rgba(11, 28, 34, 0.28)",
      scrim: "6 22 30",
      radius: "24px",
      control: "16px",
      button: "999px",
      track: "0",
      transform: "none",
    },
    voice: {
      kindEn: "Dessert cafe",
      kindAr: "مقهى حلويات",
      addEn: "For the table",
      addAr: "للطاولة",
      orderEn: "The table",
      orderAr: "الطاولة",
      emptyEn: "Nothing on the table yet",
      emptyAr: "الطاولة فاضية",
      noteEn: "For the cafe",
      noteAr: "للمقهى",
      noteHintEn: "Less sweet, oat milk, no ice…",
      noteHintAr: "أقل سكر، حليب شوفان، بدون ثلج…",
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
      button: "999px",
      track: "0",
      transform: "none",
    },
    voice: {
      kindEn: "Juice house",
      kindAr: "بيت عصير",
      addEn: "Order this",
      addAr: "اطلبه",
      orderEn: "Your juices",
      orderAr: "عصيرك",
      emptyEn: "No juices yet",
      emptyAr: "ما طلبت عصير بعد",
      noteEn: "For the juice",
      noteAr: "للعصير",
      noteHintEn: "Less sugar, no ice, extra mint…",
      noteHintAr: "سكر أقل، بدون ثلج، نعناع زيادة…",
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
      button: "8px",
      track: "0.06em",
      transform: "uppercase",
    },
    voice: {
      kindEn: "Burger counter",
      kindAr: "كاونتر برجر",
      addEn: "Add it",
      addAr: "زيده",
      orderEn: "The bag",
      orderAr: "الكيس",
      emptyEn: "The bag is empty",
      emptyAr: "الكيس فاضي",
      noteEn: "For the kitchen",
      noteAr: "للمطبخ",
      noteHintEn: "No onion, extra sauce, well done…",
      noteHintAr: "بدون بصل، صوص زيادة…",
    },
  },
};

export function brandVoice(id: BrandId, lang: "en" | "ar") {
  const voice = BRANDS[id].voice;
  const ar = lang === "ar";
  return {
    kind: ar ? voice.kindAr : voice.kindEn,
    add: ar ? voice.addAr : voice.addEn,
    order: ar ? voice.orderAr : voice.orderEn,
    empty: ar ? voice.emptyAr : voice.emptyEn,
    note: ar ? voice.noteAr : voice.noteEn,
    noteHint: ar ? voice.noteHintAr : voice.noteHintEn,
  };
}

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
    "--btn-radius": theme.button,
    "--btn-track": theme.track,
    "--btn-transform": theme.transform,
  } as CSSProperties;
}

export const BRAND_LIST: Brand[] = [BRANDS.float, BRANDS.aseer, BRANDS.bag];

export function isBrandId(value: string): value is BrandId {
  return value === "float" || value === "aseer" || value === "bag";
}

export function accentVars(brand: Brand): Record<"--accent" | "--on-accent", string> {
  return { "--accent": brand.accent, "--on-accent": brand.onAccent };
}
