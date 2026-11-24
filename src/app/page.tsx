import Link from "next/link";
import { BRAND_LIST } from "@/brands/brands";
import { LandingLocaleProvider, LangButton } from "@/i18n/locale";
import { requestLang } from "@/i18n/request-lang";

export default async function Home() {
  const lang = await requestLang();
  const ar = lang === "ar";

  return (
    <LandingLocaleProvider initial={lang} >
      <main className="landing" dir={ar ? "rtl" : "ltr"} lang={lang}>
        <header className="landing-head">
          <p className="demo-banner" role="status">
            {ar ? "تجريبي · بدون رسوم حقيقية" : "Demo · no real charges"}
          </p>
          <div className="landing-top">
            <p className="landing-eyebrow">Crave Holding Qatar</p>
            <LangButton tone="light" />
          </div>
          <h1 className="landing-title">
            {ar ? "اختر علامة" : "Choose a brand"}
          </h1>
          <p className="landing-lead">
            {ar
              ? "عرض طلب الاستلام · كريف هولدنج قطر"
              : "Pickup ordering demo · Crave Holding Qatar"}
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
                }}
              >
                <img
                  src={brand.logo}
                  alt=""
                  className="brand-card-logo"
                  width={120}
                  height={36}
                />
                <span className="brand-card-name">
                  {ar ? brand.nameAr : brand.nameEn}
                </span>
                <span className="brand-card-loc">
                  {ar ? brand.locationAr : brand.locationEn}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="landing-foot">
          <Link href="/kitchen">
            {ar ? "لوحة المطبخ (تجريبي)" : "Kitchen board (demo)"}
          </Link>
          <span className="am-labs-credit am-labs-credit--branch">
            Powered by AM Labs
          </span>
        </p>
      </main>
    </LandingLocaleProvider>
  );
}
