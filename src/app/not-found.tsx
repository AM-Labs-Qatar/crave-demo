import Link from "next/link";
import { requestLang } from "@/i18n/request-lang";

export default async function NotFound() {
  const lang = await requestLang();
  const ar = lang === "ar";
  return (
    <main className="confirm" id="main">
      <h1>{ar ? "الصفحة غير موجودة" : "Page not found"}</h1>
      <Link href="/">{ar ? "اختر علامة" : "Choose a brand"}</Link>
    </main>
  );
}
