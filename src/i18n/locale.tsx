"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { strings, type Copy } from "./copy";
import { LANG_COOKIE, type Lang } from "./lang";

type LocaleValue = {
  lang: Lang;
  t: Copy;
  setLang: (lang: Lang) => void;
};

const LocaleContext = createContext<LocaleValue | null>(null);
const SheetOpenContext = createContext(false);
const SetSheetOpenContext = createContext<(open: boolean) => void>(() => {});

export function useSetSheetOpen() {
  return useContext(SetSheetOpenContext);
}

export function LocaleProvider({
  initial,
  children,
}: {
  initial: Lang;
  children: ReactNode;
}) {
  const router = useRouter();
  const [lang, setLangState] = useState<Lang>(initial);
  const [sheetOpen, setSheetOpen] = useState(false);
  const t = useMemo(() => strings(lang), [lang]);

  function setLang(next: Lang) {
    setLangState(next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    document.cookie = `${LANG_COOKIE}=${next};path=/;max-age=31536000;SameSite=Lax`;
    router.refresh();
  }

  return (
    <LocaleContext.Provider value={{ lang, t, setLang }}>
      <SetSheetOpenContext.Provider value={setSheetOpen}>
        <SheetOpenContext.Provider value={sheetOpen}>{children}</SheetOpenContext.Provider>
      </SetSheetOpenContext.Provider>
    </LocaleContext.Provider>
  );
}

export function LandingLocaleProvider({
  initial,
  children,
}: {
  initial: Lang;
  copy?: Record<Lang, Record<string, string>>;
  children: ReactNode;
}) {
  return <LocaleProvider initial={initial}>{children}</LocaleProvider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}

export function LangButton({
  tone = "dark",
  className = "",
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const { lang, setLang, t } = useLocale();
  const next: Lang = lang === "en" ? "ar" : "en";
  return (
    <button
      type="button"
      className={`${tone === "dark" ? "cart-btn lang-btn" : "lang-btn"} ${className}`.trim()}
      onClick={() => setLang(next)}
      aria-label={t.langButtonLabel}
    >
      <span lang={next}>{t.langButton}</span>
    </button>
  );
}

export function SkipLink() {
  const { t } = useLocale();
  const sheetOpen = useContext(SheetOpenContext);
  return (
    <a className="skip-link" href="#main" inert={sheetOpen}>
      {t.skip}
    </a>
  );
}
