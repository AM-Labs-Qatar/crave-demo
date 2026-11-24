"use client";

import { themeStyle, type Brand } from "@/brands/brands";
import { MenuFeed } from "@/components/menu/MenuFeed";
import { useLocale } from "@/i18n/locale";

export function BrandMenu({ brand }: { brand: Brand }) {
  const { lang } = useLocale();
  const location = lang === "ar" ? brand.locationAr : brand.locationEn;
  return (
    <div className="brand-root" data-theme={brand.id} style={themeStyle(brand)}>
      <MenuFeed location={location} />
    </div>
  );
}
