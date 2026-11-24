import type { ReactNode } from "react";
import { MenuProvider } from "@/catalog/context";
import type { BrandCatalog } from "@/catalog/types";
import { LocaleProvider, SkipLink } from "@/i18n/locale";
import type { Lang } from "@/i18n/localize";

export function AppFrame({
  menu,
  lang,
  children,
}: {
  menu: BrandCatalog;
  lang: Lang;
  children: ReactNode;
}) {
  return (
    <MenuProvider menu={menu}>
      <LocaleProvider initial={lang}>
        <SkipLink />
        {children}
      </LocaleProvider>
    </MenuProvider>
  );
}
