"use client";

import type { CSSProperties } from "react";
import type { Brand } from "@/brands/brands";
import { MenuFeed } from "@/components/menu/MenuFeed";
import { useLocale } from "@/i18n/locale";

export function BrandMenu({ brand }: { brand: Brand }) {
  const { lang } = useLocale();
  const location = lang === "ar" ? brand.locationAr : brand.locationEn;
  return (
    <div
      className="brand-root"
      style={{ "--brand-accent": brand.accent, "--on-accent": brand.onAccent, "--brand-ink": "#14110f" } as CSSProperties}
    >
      <MenuFeed location={location} />
    </div>
  );
}
