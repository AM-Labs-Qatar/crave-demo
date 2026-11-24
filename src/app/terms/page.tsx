import type { Metadata } from "next";
import Link from "next/link";
import { requestLang } from "@/i18n/request-lang";

export const metadata: Metadata = {
  title: "Terms",
  description: "What placing an order on this pickup demo does and does not do.",
};

export default async function TermsPage() {
  const ar = (await requestLang()) === "ar";
  return (
    <main className="doc-page" id="main" dir={ar ? "rtl" : "ltr"} lang={ar ? "ar" : "en"}>
      <article className="doc-main prose">
        <h1 className="doc-h1">{ar ? "الشروط" : "Terms"}</h1>
        {ar ? (
          <>
            <p>هذا عرض لقوائم الاستلام لفلوت وعصير تايم وباج.</p>
            <p>تأكيد الطلب يحفظ تذكرة على هذا الجهاز. لا يخصم بطاقة ولا يرسل الطلب إلى المطعم.</p>
            <p>الأسعار هي أسعار القائمة الظاهرة على الصنف. الدفع يتم في الفرع إذا طلبت هناك.</p>
            <p>رقم التذكرة يعمل فقط على الجهاز الذي أنشأها.</p>
          </>
        ) : (
          <>
            <p>This is a demonstration of pickup menus for Float, Aseer Time, and BAG.</p>
            <p>Placing an order saves a ticket on this device. It does not charge a card and it does not send the order to the restaurant.</p>
            <p>Prices are the menu prices shown on the dish. You pay the branch if you order there in person.</p>
            <p>The ticket number works only on the device that created it.</p>
          </>
        )}
        <p>
          <Link href="/">{ar ? "اختر علامة" : "Choose a brand"}</Link>
        </p>
      </article>
    </main>
  );
}
