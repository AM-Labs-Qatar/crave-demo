import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_LIST } from "@/brands/brands";
import { LandingLocaleProvider, LangButton } from "@/i18n/locale";
import { requestLang } from "@/i18n/request-lang";

export const metadata: Metadata = {
  title: { absolute: "Choose a brand · Crave Holding" },
  description: "Pickup menus for Float, Aseer Time, and BAG.",
};

export default async function Home() {
  const lang = await requestLang();
  const ar = lang === "ar";

  return (
    <LandingLocaleProvider initial={lang}>
      <main className="landing" dir={ar ? "rtl" : "ltr"} lang={lang}>
        <header className="landing-head">
          <div className="landing-top">
            <p className="landing-eyebrow">Crave Holding Qatar</p>
            <LangButton tone="light" />
          </div>
          <h1 className="landing-title">
            {ar ? "اختر علامة" : "Choose a brand"}
          </h1>
          <p className="landing-lead">
            {ar ? "استلام من الفرع" : "Pickup at the branch"}
          </p>
        </header>
        <ul className="brand-cards">
          {BRAND_LIST.map((brand) => (
            <li key={brand.id}>
              <Link
                href={`/${brand.slug}`}
                className="brand-card"
                style={{
                  ["--brand-accent" as string]: brand.accent,
                  ["--brand-deep" as string]: brand.accentDeep,
                  ["--on-accent" as string]: brand.onAccent,
                  ["--mark-bg" as string]: brand.markBg,
                }}
              >
                <span className="brand-card-mark">
                  <img
                    src={brand.logo}
                    alt=""
                    className="brand-card-logo"
                    width={96}
                    height={64}
                  />
                </span>
                <span className="brand-card-copy">
                  <span className="brand-card-name">
                    {ar ? brand.nameAr : brand.nameEn}
                  </span>
                  <span className="brand-card-loc">
                    {ar ? brand.locationAr : brand.locationEn}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="landing-foot">
          <Link href="/kitchen">{ar ? "المطبخ" : "Kitchen"}</Link>
          <Link href="/privacy">{ar ? "الخصوصية" : "Privacy"}</Link>
          <Link href="/terms">{ar ? "الشروط" : "Terms"}</Link>
          <span className="am-labs-credit am-labs-credit--branch">
            Powered by AM Labs
          </span>
        </p>
      </main>
    </LandingLocaleProvider>
  );
}
