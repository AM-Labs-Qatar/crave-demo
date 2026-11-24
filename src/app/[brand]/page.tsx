import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BRANDS, brandVoice, isBrandId } from "@/brands/brands";
import { loadCatalog } from "@/catalog/menu";
import { BrandMenu } from "@/components/menu/BrandMenu";
import { AppFrame } from "@/components/site/AppFrame";
import { requestLang } from "@/i18n/request-lang";

type Params = { brand: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { brand: id } = await params;
  if (!isBrandId(id)) return {};
  const brand = BRANDS[id];
  const lang = await requestLang();
  const name = lang === "ar" ? brand.nameAr : brand.nameEn;
  const place = lang === "ar" ? brand.locationAr : brand.locationEn;
  const kind = brandVoice(brand.id, lang).kind;
  return {
    title: name,
    description: lang === "ar" ? `${name} · ${kind} · ${place}` : `${name}, a ${kind.toLowerCase()} at ${place}.`,
  };
}

export default async function BrandPage({ params }: { params: Promise<Params> }) {
  const { brand: id } = await params;
  if (!isBrandId(id)) notFound();
  const lang = await requestLang();
  return (
    <AppFrame menu={loadCatalog(id)} lang={lang}>
      <BrandMenu brand={BRANDS[id]} />
    </AppFrame>
  );
}
