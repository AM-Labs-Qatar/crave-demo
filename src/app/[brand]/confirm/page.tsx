import Link from "next/link";
import { notFound } from "next/navigation";
import { BRANDS, isBrandId } from "@/brands/brands";
import { requestLang } from "@/i18n/request-lang";

export default async function ConfirmPage({
  params,
  searchParams,
}: {
  params: Promise<{ brand: string }>;
  searchParams: Promise<{ n?: string }>;
}) {
  const { brand: slug } = await params;
  const { n } = await searchParams;
  if (!isBrandId(slug)) notFound();
  const brand = BRANDS[slug];
  const lang = await requestLang();
  const ar = lang === "ar";
  const orderNumber = n?.trim() || "—";
  const name = ar ? brand.nameAr : brand.nameEn;
  const location = ar ? brand.locationAr : brand.locationEn;

  return (
    <main
      className="confirm-page"
      style={{ ["--brand-accent" as string]: brand.accent }}
      dir={ar ? "rtl" : "ltr"}
      lang={lang}
    >
      <p className="demo-banner" role="status">
        {ar ? "تجريبي · بدون رسوم حقيقية" : "Demo · no real charges"}
      </p>
      <p className="confirm-kicker">{name}</p>
      <h1 className="confirm-title">
        {ar ? "تم الطلب" : "Order placed"}
      </h1>
      <p className="confirm-order-label">
        {ar ? "رقم الطلب" : "Order number"}
      </p>
      <p className="confirm-order-number" data-testid="order-number">
        {orderNumber}
      </p>
      <p className="confirm-body">
        {ar
          ? `أظهر هذه التذكرة عند الاستلام · ${location}`
          : `Show this ticket at pickup · ${location}`}
      </p>
      <p className="confirm-demo-pay">
        {ar ? "دفع تجريبي — بدون رسوم" : "Demo payment — no charge"}
      </p>
      <Link href={`/${slug}`} className="checkout-primary">
        {ar ? "العودة للقائمة" : "Back to menu"}
      </Link>
      <Link href="/" className="confirm-home">
        {ar ? "كل العلامات" : "All brands"}
      </Link>
    </main>
  );
}
