"use client";

import { themeStyle, type Brand } from "@/brands/brands";
import { MenuFeed } from "@/components/menu/MenuFeed";

export function BrandMenu({ brand }: { brand: Brand }) {
  return (
    <div className="brand-root" data-theme={brand.id} style={themeStyle(brand)}>
      <MenuFeed />
    </div>
  );
}
