import type { Metadata } from "next";
import Link from "next/link";
import { requestLang } from "@/i18n/request-lang";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That page is not part of this pickup demo.",
};

export default async function NotFound() {
  const lang = await requestLang();
  const ar = lang === "ar";
  return (
    <main className="confirm-page" id="main">
      <p className="confirm-kicker">Crave Holding</p>
      <h1 className="confirm-title">{ar ? "الصفحة غير موجودة" : "Page not found"}</h1>
      <p className="confirm-body">
        {ar ? "هذا الرابط ليس جزءاً من قوائم الاستلام." : "That link is not part of the pickup menus."}
      </p>
      <Link href="/" className="checkout-primary">
        {ar ? "اختر علامة" : "Choose a brand"}
      </Link>
    </main>
  );
}
