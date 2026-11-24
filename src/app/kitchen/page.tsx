import type { Metadata } from "next";
import { holdingCatalog } from "@/catalog/holding";
import { KitchenBoard } from "@/components/order/KitchenBoard";
import { AppFrame } from "@/components/site/AppFrame";
import { requestLang } from "@/i18n/request-lang";

export const metadata: Metadata = {
  title: "Kitchen",
  description: "Tickets saved on this device.",
};

export default async function KitchenPage() {
  const lang = await requestLang();
  return (
    <AppFrame menu={holdingCatalog()} lang={lang}>
      <KitchenBoard />
    </AppFrame>
  );
}
