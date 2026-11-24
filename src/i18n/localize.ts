import type { Category, Dish } from "@/catalog/types";
import { cleanLabel } from "@/lib/labels";
import type { Lang } from "./lang";

export type { Lang };

export function pickName(
  item: { name?: string; nameAr?: string; nameEn?: string },
  lang: Lang,
) {
  const en = item.name ?? item.nameEn ?? "";
  const raw = lang === "ar" && item.nameAr ? item.nameAr : en;
  return cleanLabel(raw);
}

export function dishDescription(
  dish: {
    description?: string;
    descriptionAr?: string;
    descriptionEn?: string;
  },
  lang: Lang,
) {
  const en = dish.description ?? dish.descriptionEn ?? "";
  const raw = lang === "ar" && dish.descriptionAr ? dish.descriptionAr : en;
  return cleanLabel(raw);
}

export function sectionName(id: string, lang: Lang, categories: Category[]) {
  const c = categories.find((cat) => cat.id === id);
  return c ? pickName(c, lang) : cleanLabel(id);
}

export type { Dish };
