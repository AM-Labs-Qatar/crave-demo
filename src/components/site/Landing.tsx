"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { BRAND_LIST } from "@/brands/brands";
import { AmLabsCredit } from "@/components/site/AmLabsCredit";
import { LangButton, useLocale } from "@/i18n/locale";

export function Landing() {
  const { lang, t } = useLocale();
  return (
    <main className="landing" id="main">
      <p className="demo-banner">{t.demoBanner}</p>
      <header className="landing-head">
        <p className="landing-kicker">{t.company}</p>
        <div className="landing-tools">
          <h1>{t.brandsTitle}</h1>
          <LangButton />
        </div>
        <p className="landing-lead">{t.brandsLead}</p>
      </header>
      <ul className="brand-list">
        {BRAND_LIST.map((brand) => {
          const name = lang === "ar" ? brand.nameAr : brand.nameEn;
          const place = lang === "ar" ? brand.locationAr : brand.locationEn;
          return (
            <li key={brand.id}>
              <Link
                href={`/${brand.id}`}
                className="brand-card"
                style={{ "--brand-accent": brand.accent } as CSSProperties}
              >
                <img src={brand.logo} alt="" width={180} height={40} />
                <span className="brand-card-name">{name}</span>
                <span className="brand-card-place">{place}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <footer className="landing-foot">
        <Link href="/kitchen">{t.kitchenDemo}</Link>
        <AmLabsCredit placement="page" />
      </footer>
    </main>
  );
}
