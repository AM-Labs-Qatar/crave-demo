import type { Category, Dish } from "@/catalog/types";
import type { Lang } from "./lang";

export type { Lang };

export function pickName(
  item: { name?: string; nameAr?: string; nameEn?: string },
  lang: Lang,
) {
  const en = item.name ?? item.nameEn ?? "";
  return lang === "ar" && item.nameAr ? item.nameAr : en;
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
  return lang === "ar" && dish.descriptionAr ? dish.descriptionAr : en;
}

export function sectionName(id: string, lang: Lang, categories: Category[]) {
  const c = categories.find((cat) => cat.id === id);
  return c ? pickName(c, lang) : id;
}

export type { Dish };
