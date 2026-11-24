import type { Lang } from "@/i18n/lang";

type Currency = { currencyEn: string; currencyAr: string };

const DEFAULT: Currency = { currencyEn: "QAR", currencyAr: "ر.ق" };

export function formatQar(
  amount: number,
  lang: Lang,
  currency: Currency = DEFAULT,
): string {
  const n = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
  return `${n} ${lang === "ar" ? currency.currencyAr : currency.currencyEn}`;
}

export function formatPrice(
  amount: number | null,
  lang: Lang,
  optionsLabel: string,
  currency: Currency = DEFAULT,
): string {
  if (amount == null) return optionsLabel;
  return formatQar(amount, lang, currency);
}
