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
      <header className="landing-head">
        <div className="landing-top">
          <p className="landing-eyebrow">{t.company}</p>
          <LangButton tone="light" />
        </div>
        <h1 className="landing-title">{t.brandsTitle}</h1>
        <p className="landing-lead">{t.brandsLead}</p>
      </header>
      <ul className="brand-cards">
        {BRAND_LIST.map((brand) => {
          const name = lang === "ar" ? brand.nameAr : brand.nameEn;
          const place = lang === "ar" ? brand.locationAr : brand.locationEn;
          return (
            <li key={brand.id}>
              <Link
                href={`/${brand.id}`}
                className="brand-card"
                style={
                  {
                    "--brand-accent": brand.accent,
                    "--brand-deep": brand.accentDeep,
                    "--on-accent": brand.onAccent,
                    "--mark-bg": brand.markBg,
                  } as CSSProperties
                }
              >
                <span className="brand-card-mark">
                  <img src={brand.logo} alt="" className="brand-card-logo" width={96} height={64} />
                </span>
                <span className="brand-card-copy">
                  <span className="brand-card-name">{name}</span>
                  <span className="brand-card-loc">{place}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <footer className="landing-foot">
        <Link href="/kitchen">{t.kitchen}</Link>
        <AmLabsCredit placement="page" />
      </footer>
    </main>
  );
}
