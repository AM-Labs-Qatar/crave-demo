import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BRANDS, isBrandId, themeStyle } from "@/brands/brands";
import { requestLang } from "@/i18n/request-lang";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string }>;
}): Promise<Metadata> {
  const { brand: slug } = await params;
  if (!isBrandId(slug)) return { title: "Order placed" };
  const brand = BRANDS[slug];
  const lang = await requestLang();
  const name = lang === "ar" ? brand.nameAr : brand.nameEn;
  return {
    title: lang === "ar" ? `تم الطلب · ${name}` : `Order placed · ${name}`,
    description:
      lang === "ar"
        ? "التذكرة محفوظة على هذا الجهاز. ليست عملية دفع."
        : "The ticket is saved on this device. It is not a payment.",
  };
}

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
      style={themeStyle(brand)}
      dir={ar ? "rtl" : "ltr"}
      lang={lang}
    >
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
      <Link href={`/${slug}`} className="checkout-primary">
        {ar ? "العودة للقائمة" : "Back to menu"}
      </Link>
      <Link href="/" className="confirm-home">
        {ar ? "كل العلامات" : "All brands"}
      </Link>
    </main>
  );
}
