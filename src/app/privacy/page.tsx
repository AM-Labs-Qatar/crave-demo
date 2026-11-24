import type { Metadata } from "next";
import Link from "next/link";
import { requestLang } from "@/i18n/request-lang";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this pickup demo stores on your device.",
};

export default async function PrivacyPage() {
  const ar = (await requestLang()) === "ar";
  return (
    <main className="doc-page" id="main" dir={ar ? "rtl" : "ltr"} lang={ar ? "ar" : "en"}>
      <article className="doc-main prose">
        <h1 className="doc-h1">{ar ? "الخصوصية" : "Privacy"}</h1>
        {ar ? (
          <>
            <p>هذا عرض لقوائم الاستلام. البيانات تبقى على جهازك.</p>
            <p>ملف تعريف ارتباط باسم crave-lang يحفظ اختيار العربية أو الإنجليزية.</p>
            <p>
              السلة والطلب — الاسم ورقم الهاتف والأصناف والإجمالي — يُحفظان في هذا المتصفح. لا يُرسلان إلى خادم، وليسا عملية دفع.
            </p>
            <p>لا يوجد تحليلات ولا ملفات إعلان.</p>
            <p>مسح بيانات هذا المتصفح يحذف الطلب.</p>
          </>
        ) : (
          <>
            <p>This is a pickup demo. What it remembers stays on your device.</p>
            <p>A cookie named crave-lang stores the choice of English or Arabic.</p>
            <p>
              The cart and the order — your name, phone, items, and total — are stored in this browser. They are not sent to a server, and they are not a payment.
            </p>
            <p>There is no analytics and no advertising cookie.</p>
            <p>Clearing this browser’s data removes the order.</p>
          </>
        )}
        <p>
          <Link href="/">{ar ? "اختر علامة" : "Choose a brand"}</Link>
        </p>
      </article>
    </main>
  );
}
