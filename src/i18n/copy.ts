import type { Lang } from "./lang";

const EN = {
  brand: "Crave Holding",
  address: "Qatar",
  company: "Crave Holding",
  langButton: "عربي",
  langButtonLabel: "Switch to Arabic",
  skip: "Skip to menu",
  tapForDetails: "Tap for details",
  viewOrder: "View order",
  addToOrder: "Add to cart",
  added: "Added",
  close: "Close",
  closeDetails: "Close details",
  closeTicket: "Close order",
  clear: "Clear",
  total: "Total",
  comment: "Note",
  commentPlaceholder: "Add a note for the kitchen",
  commentWord: "Note",
  emptyTicket: "Your cart is empty",
  yourTicket: "Your order",
  noMatch: "No matches",
  clearFilters: "Clear search",
  menu: "Menu",
  back: "Back",
  backToMenu: "Back to menu",
  category: "Category",
  categoryHint: "Jump to a category",
  searchMenu: "Search menu",
  clearSearch: "Clear search",
  menuFeed: "Menu",
  loading: "Loading",
  thankTitle: "Order placed",
  thankBody: "Show this number at pickup.",
  checkout: "Checkout",
  continue: "Continue",
  demoPayment: "Demo payment — no charge",
  orderNumber: "Order number",
  guestName: "Your name",
  guestPhone: "Phone number",
  enterName: "Enter your name",
  enterPhone: "Enter your phone",
  optionsInStore: "Options in store",
  kitchenDemo: "Kitchen board (demo)",
  brandsTitle: "Choose a brand",
  brandsLead: "Pickup ordering demo · Crave Holding Qatar",
  demoBanner: "Demo · no real charges",
  orderMissing: "This order is not on this device.",
  noOrders: "No orders yet",
  openDetails: "Open details for {0}",
  openOrderZero: "View order",
  openOrderOne: "View order · {0} item",
  openOrderOther: "View order · {0} items",
  searchResultsOne: "{0} result",
  searchResultsOther: "{0} results",
  fewerOf: "Fewer {0}",
  moreOf: "More {0}",
  itemNumber: "Item {0}",
  ofCount: "{0} of {1}",
  fewer: "Fewer",
  more: "More",
  payDemo: "Pay (demo)",
  pickup: "Pickup",
} as const;

const AR = {
  brand: "كريف هولدنج",
  address: "قطر",
  company: "كريف هولدنج",
  langButton: "EN",
  langButtonLabel: "التبديل إلى الإنجليزية",
  skip: "تخطي إلى القائمة",
  tapForDetails: "اضغط للتفاصيل",
  viewOrder: "عرض الطلب",
  addToOrder: "أضف إلى السلة",
  added: "تمت الإضافة",
  close: "إغلاق",
  closeDetails: "إغلاق التفاصيل",
  closeTicket: "إغلاق الطلب",
  clear: "مسح",
  total: "الإجمالي",
  comment: "ملاحظة",
  commentPlaceholder: "أضف ملاحظة للمطبخ",
  commentWord: "ملاحظة",
  emptyTicket: "سلتك فارغة",
  yourTicket: "طلبك",
  noMatch: "لا نتائج",
  clearFilters: "مسح البحث",
  menu: "القائمة",
  back: "رجوع",
  backToMenu: "العودة للقائمة",
  category: "التصنيف",
  categoryHint: "انتقل إلى تصنيف",
  searchMenu: "ابحث في القائمة",
  clearSearch: "مسح البحث",
  menuFeed: "القائمة",
  loading: "جارٍ التحميل",
  thankTitle: "تم الطلب",
  thankBody: "أظهر هذا الرقم عند الاستلام.",
  checkout: "إتمام الطلب",
  continue: "متابعة",
  demoPayment: "دفع تجريبي — بدون رسوم",
  orderNumber: "رقم الطلب",
  guestName: "اسمك",
  guestPhone: "رقم الهاتف",
  enterName: "أدخل اسمك",
  enterPhone: "أدخل رقم هاتفك",
  optionsInStore: "الخيارات في المحل",
  kitchenDemo: "لوحة المطبخ (تجريبي)",
  brandsTitle: "اختر علامة",
  brandsLead: "عرض طلب الاستلام · كريف هولدنج قطر",
  demoBanner: "تجريبي · بدون رسوم حقيقية",
  orderMissing: "هذا الطلب غير موجود على هذا الجهاز.",
  noOrders: "لا طلبات بعد",
  openDetails: "فتح تفاصيل {0}",
  openOrderZero: "عرض الطلب",
  openOrderOne: "عرض الطلب · {0} صنف",
  openOrderOther: "عرض الطلب · {0} أصناف",
  searchResultsOne: "نتيجة {0}",
  searchResultsOther: "{0} نتائج",
  fewerOf: "أقل {0}",
  moreOf: "المزيد {0}",
  itemNumber: "الصنف {0}",
  ofCount: "{0} من {1}",
  fewer: "أقل",
  more: "المزيد",
  payDemo: "ادفع (تجريبي)",
  pickup: "استلام",
} as const;

type TextKey = keyof typeof EN;

type TemplateKey =
  | "openDetails"
  | "fewerOf"
  | "moreOf"
  | "itemNumber"
  | "ofCount"
  | "openOrderZero"
  | "openOrderOne"
  | "openOrderOther"
  | "searchResultsOne"
  | "searchResultsOther";

export type Copy = Omit<Record<TextKey, string>, TemplateKey> & {
  openDetails: (name: string) => string;
  openOrder: (n: number) => string;
  searchResults: (n: number) => string;
  fewerOf: (name: string) => string;
  moreOf: (name: string) => string;
  itemNumber: (n: number) => string;
  ofCount: (n: number, max: number) => string;
};

function fill(template: string, ...args: (string | number)[]) {
  return template.replace(/\{(\d+)\}/g, (_, i) => String(args[Number(i)] ?? ""));
}

/** Catalog copy wins when it has a non-empty string. Built-in demo copy fills the rest. */
export function strings(lang: Lang, copy?: Record<Lang, Record<string, string>>): Copy {
  const base: Record<string, string> = { ...(lang === "ar" ? AR : EN) };
  const overlay = copy?.[lang] ?? {};
  for (const [key, value] of Object.entries(overlay)) {
    if (value) base[key] = value;
  }
  const text = (key: TextKey) => base[key] ?? key;
  return {
    ...(base as Record<TextKey, string>),
    openDetails: (name) => fill(text("openDetails"), name),
    openOrder: (n) =>
      fill(n === 0 ? text("openOrderZero") : n === 1 ? text("openOrderOne") : text("openOrderOther"), n),
    searchResults: (n) => fill(text(n === 1 ? "searchResultsOne" : "searchResultsOther"), n),
    fewerOf: (name) => fill(text("fewerOf"), name),
    moreOf: (name) => fill(text("moreOf"), name),
    itemNumber: (n) => fill(text("itemNumber"), n),
    ofCount: (n, max) => fill(text("ofCount"), n, max),
  };
}
