import type { Metadata } from "next";
import { AppFrame } from "@/components/site/AppFrame";
import { OrderReceipt } from "@/components/order/OrderReceipt";
import { holdingCatalog } from "@/catalog/holding";
import { requestLang } from "@/i18n/request-lang";

export const metadata: Metadata = {
  title: "Pickup ticket",
  description: "The ticket saved on this device. It is not a payment.",
};

export default async function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lang = await requestLang();
  return (
    <AppFrame menu={holdingCatalog()} lang={lang}>
      <OrderReceipt orderNumber={id} />
    </AppFrame>
  );
}
