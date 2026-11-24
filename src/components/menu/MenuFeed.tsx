"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { brandVoice } from "@/brands/brands";
import { isPatternImage } from "@/catalog/images";
import { useMenu } from "@/catalog/context";
import type { Dish } from "@/catalog/types";
import { LangButton, useLocale, useSetSheetOpen } from "@/i18n/locale";
import { pickName, sectionName } from "@/i18n/localize";
import { formatQar } from "@/lib/money";
import { CartProvider, useCart } from "@/ordering/cart";
import { CartSheet } from "../order/CartSheet";
import { CategoryOverlay } from "./CategoryOverlay";
import { DishDetailSheet } from "./DishDetailSheet";
import { DishSlide } from "./DishSlide";
import { PriceShown } from "./PriceShown";

function normalizeSearch(value: string) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function Feed({ location }: { location: string }) {
  const menu = useMenu();
  const { itemCount, totalQar } = useCart();
  const { lang, t } = useLocale();
  const voice = brandVoice(menu.brandId, lang);
  const [cartOpen, setCartOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [detail, setDetail] = useState<Dish | null>(null);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [showCategoryHint, setShowCategoryHint] = useState(true);
  const [pickedCategory, setPickedCategory] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [visualIndex, setVisualIndex] = useState<number | null>(null);
  const [searchWidth, setSearchWidth] = useState(0);
  const firstSection = menu.categories[0]?.id ?? "";
  const [category, setCategory] = useState(firstSection);
  const currentCategory = useRef(firstSection);
  const pendingJump = useRef<string | null>(null);
  const feedRef = useRef<HTMLDivElement>(null);
  const categoryButtonRef = useRef<HTMLButtonElement>(null);
  const categoryHintRef = useRef<HTMLSpanElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const snapHold = useRef(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowCategoryHint(false), 6500);
    return () => window.clearTimeout(timer);
  }, []);

  const search = normalizeSearch(query);
  const searchNames = useMemo(
    () => new Map(menu.dishes.map((dish) => [dish.id, normalizeSearch(`${dish.name} ${dish.nameAr}`)])),
    [menu.dishes],
  );
  const dishes = useMemo(() => {
    if (!search) return menu.dishes;
    const words = search.split(" ");
    return menu.dishes.filter((dish) => words.every((word) => searchNames.get(dish.id)?.includes(word)));
  }, [menu.dishes, search, searchNames]);
  const listKey = useMemo(() => dishes.map((dish) => dish.id).join("|"), [dishes]);
  const filled = useMemo(() => new Set(menu.dishes.map((dish) => dish.section)), [menu.dishes]);
  const sheetOpen = cartOpen || Boolean(detail) || categoriesOpen;
  const setSheetInert = useSetSheetOpen();

  useEffect(() => {
    setSheetInert(sheetOpen);
    return () => setSheetInert(false);
  }, [sheetOpen, setSheetInert]);

  const looped = useMemo(
    () => [0, 1, 2].flatMap((copy) => dishes.map((dish, real) => ({ dish, copy, real, key: `${copy}-${dish.id}` }))),
    [dishes],
  );

  const warmed = useRef(new Set<string>());
  useEffect(() => {
    if (search || !dishes.length) return;
    const n = dishes.length;
    for (let delta = -1; delta <= 3; delta++) {
      const dish = dishes[(activeIndex + delta + n) % n];
      if (!dish || isPatternImage(dish.image) || warmed.current.has(dish.image)) continue;
      warmed.current.add(dish.image);
      const img = document.createElement("img");
      img.decoding = "async";
      img.src = dish.image;
      img.decode().catch(() => {});
    }
  }, [activeIndex, dishes, search]);

  const syncCategory = useCallback(() => {
    const feed = feedRef.current;
    if (!feed || search || !dishes.length || !feed.clientHeight || snapHold.current > 0) return;
    const visual = Math.round(feed.scrollTop / feed.clientHeight);
    const real = ((visual % dishes.length) + dishes.length) % dishes.length;
    setVisualIndex(visual);
    if (real !== 0) setShowCategoryHint(false);
    setActiveIndex(real);
    currentCategory.current = dishes[real].section;
    setCategory(dishes[real].section);
  }, [dishes, search]);

  const wrapLoop = useCallback(() => {
    const feed = feedRef.current;
    const n = dishes.length;
    if (!feed || search || !n || !feed.clientHeight) return;
    const visual = Math.round(feed.scrollTop / feed.clientHeight);
    if (visual < n) feed.scrollTo({ top: (visual + n) * feed.clientHeight, behavior: "instant" });
    else if (visual >= n * 2) feed.scrollTo({ top: (visual - n) * feed.clientHeight, behavior: "instant" });
    syncCategory();
  }, [dishes.length, search, syncCategory]);

  function scrollAfterTap(top: number) {
    const token = ++snapHold.current;
    window.setTimeout(() => {
      const node = feedRef.current;
      const latest = snapHold.current === token;
      if (latest) snapHold.current = 0;
      if (!node || !latest) return;
      node.style.scrollSnapType = "none";
      node.scrollTop = top;
      syncCategory();
      window.requestAnimationFrame(() => node.style.removeProperty("scroll-snap-type"));
    }, 0);
  }

  useLayoutEffect(() => {
    const feed = feedRef.current;
    if (!feed) return;
    if (search || !dishes.length) {
      feed.scrollTo({ top: 0 });
      return;
    }
    const target = pendingJump.current ?? currentCategory.current;
    const fromCategoryTap = pendingJump.current !== null;
    pendingJump.current = null;
    const index = Math.max(0, dishes.findIndex((dish) => dish.section === target));
    const visual = dishes.length + index;
    if (fromCategoryTap) {
      setActiveIndex(index);
      setVisualIndex(visual);
      scrollAfterTap(visual * feed.clientHeight);
      return;
    }
    feed.scrollTo({ top: visual * feed.clientHeight, behavior: "instant" });
    syncCategory();
    // listKey stands in for the dish list so a same-list refresh keeps the scroll position.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listKey, search]);

  useEffect(() => {
    const feed = feedRef.current;
    if (!feed || search) return;
    let timer = 0;
    let raf = 0;
    function onScroll() {
      window.clearTimeout(timer);
      timer = window.setTimeout(wrapLoop, 140);
      if (!raf) raf = window.requestAnimationFrame(() => { raf = 0; syncCategory(); });
    }
    feed.addEventListener("scroll", onScroll, { passive: true });
    feed.addEventListener("scrollend", wrapLoop);
    syncCategory();
    return () => {
      feed.removeEventListener("scroll", onScroll);
      feed.removeEventListener("scrollend", wrapLoop);
      window.clearTimeout(timer);
      window.cancelAnimationFrame(raf);
    };
  }, [search, syncCategory, wrapLoop]);

  const measureSearch = useCallback(() => {
    const button = searchButtonRef.current;
    const header = button?.closest("header");
    if (!button || !header) return;
    const b = button.getBoundingClientRect();
    const h = header.getBoundingClientRect();
    const pad = parseFloat(getComputedStyle(header).paddingInlineStart);
    setSearchWidth(lang === "ar" ? h.right - pad - b.left : b.right - h.left - pad);
  }, [lang]);

  useLayoutEffect(() => { measureSearch(); }, [measureSearch]);
  useLayoutEffect(() => {
    if (searchOpen) searchInputRef.current?.focus({ preventScroll: true });
  }, [searchOpen]);

  useEffect(() => {
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      measureSearch();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [measureSearch]);

  function closeSearch() {
    setQuery("");
    setSearchOpen(false);
    searchButtonRef.current?.focus();
  }

  function jumpTo(section: string) {
    setSearchOpen(false);
    currentCategory.current = section;
    setCategory(section);
    if (search) {
      pendingJump.current = section;
      setQuery("");
      return;
    }
    const feed = feedRef.current;
    const index = dishes.findIndex((dish) => dish.section === section);
    if (!feed || index < 0) return;
    setActiveIndex(index);
    scrollAfterTap((dishes.length + index) * feed.clientHeight);
  }

  const labelFor = (id: string) => sectionName(id, lang, menu.categories);

  return (
    <div className={`shell${sheetOpen ? " is-sheet" : ""}${itemCount > 0 ? " has-order" : ""}`}>
      <header className={`chrome-header${searchOpen ? " search-open" : ""}`} inert={sheetOpen}>
        <Link href="/" className="branch-switch" prefetch={false}>
          <span className="branch-switch-name">{location}</span>
          <span className="branch-kind">{voice.kind}</span>
        </Link>
        <Link href="/" className="brand-mark" aria-label={t.brandsTitle} prefetch={false}>
          <img src={menu.settings.logo} alt="" className="wordmark-img" width={160} height={36} />
        </Link>
        <div className="category-navigation">
          <button
            ref={categoryButtonRef}
            type="button"
            className="cart-btn category-toggle"
            aria-label={`${t.category}: ${labelFor(category)}`}
            aria-haspopup="dialog"
            aria-expanded={categoriesOpen}
            aria-controls="category-overlay"
            onClick={() => { setShowCategoryHint(false); setSearchOpen(false); setCategoriesOpen(true); }}
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span className="current-category">{labelFor(category) || t.category}</span>
          </button>
          {showCategoryHint && !sheetOpen && !searchOpen && activeIndex === 0 ? (
            <span ref={categoryHintRef} className="category-discovery" aria-hidden="true">
              <span>{t.categoryHint}</span>
            </span>
          ) : null}
        </div>
        <div className="chrome-actions">
          <div className="header-search">
            <div
              id="menu-search-panel"
              className="header-search-field"
              role="search"
              style={{ width: searchWidth || undefined }}
              inert={!searchOpen}
            >
              <label htmlFor="menu-search" className="sr-only">{t.searchMenu}</label>
              <input
                ref={searchInputRef}
                id="menu-search"
                type="text"
                inputMode="search"
                value={query}
                placeholder={t.searchMenu}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                maxLength={100}
                enterKeyHint="search"
                onKeyDown={(e) => { if (e.key === "Escape") closeSearch(); }}
              />
            </div>
            <button
              ref={searchButtonRef}
              type="button"
              className="cart-btn search-toggle"
              aria-label={searchOpen ? t.clearSearch : t.searchMenu}
              aria-expanded={searchOpen}
              aria-controls="menu-search-panel"
              onClick={() => (searchOpen ? closeSearch() : setSearchOpen(true))}
            >
              <svg className="search-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.6" />
                <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <svg className="close-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <LangButton />
          <button type="button" className="cart-btn" onClick={() => setCartOpen(true)} aria-label={t.openOrder(itemCount)}>
            <TicketIcon />
            {itemCount > 0 ? <span className="cart-badge">{itemCount}</span> : null}
          </button>
        </div>
      </header>
      <div
        ref={feedRef}
        id="main"
        className={`feed${search ? " feed-search" : ""}`}
        role={search ? "region" : "feed"}
        aria-label={t.menuFeed}
        inert={sheetOpen ? true : undefined}
        style={{ overflowY: sheetOpen ? "hidden" : undefined }}
      >
        {dishes.length === 0 ? (
          <div className="empty-filter">
            <p>{t.noMatch}</p>
            <button type="button" className="chip chip-on" onClick={() => setQuery("")}>{t.clearFilters}</button>
          </div>
        ) : search ? (
          <div className="search-results">
            <p className="search-summary">{t.searchResults(dishes.length)}</p>
            {dishes.map((dish, i) => (
              <button
                type="button"
                className="search-result stagger"
                key={dish.id}
                onClick={() => setDetail(dish)}
                style={{ "--i": Math.min(i, 6) } as CSSProperties}
              >
                <Image className="search-thumbnail" src={dish.image} width={52} height={52} sizes="52px" alt="" unoptimized />
                <span className="search-result-name">
                  <strong>{pickName(dish, lang)}</strong>
                  <small>{labelFor(dish.section)}</small>
                </span>
                <PriceShown
                  priceQar={dish.priceQar}
                  format={(n) => formatQar(n, lang, menu.settings)}
                  optionsLabel={t.optionsInStore}
                />
              </button>
            ))}
          </div>
        ) : (
          looped.map((item) => {
            const n = dishes.length;
            const parked = visualIndex ?? n + activeIndex;
            const delta = item.copy * n + item.real - parked;
            const spot = ((parked % n) + n) % n;
            const atSeam = spot <= 3 || spot >= n - 2;
            const close = (d: number) => d >= -1 && d <= 3;
            return (
              <DishSlide
                key={item.key}
                dish={item.dish}
                marked={item.copy === 1}
                active={item.copy === 1 && item.real === activeIndex}
                eager={close(delta) || (atSeam && (close(delta - n) || close(delta + n)))}
                inert={item.copy !== 1}
                onOpen={setDetail}
              />
            );
          })
        )}
      </div>
      {itemCount > 0 && !sheetOpen ? (
        <button type="button" className="sticky-cta" onClick={() => setCartOpen(true)}>
          <span>{t.viewOrder}</span>
          {totalQar != null ? <small>{formatQar(totalQar, lang, menu.settings)}</small> : null}
        </button>
      ) : null}
      <CategoryOverlay
        open={categoriesOpen}
        title={t.menu}
        label={t.category}
        closeLabel={t.close}
        logo={menu.settings.logo}
        brand={t.brand}
        value={category}
        options={menu.categories.map((c) => ({
          id: c.id,
          label: labelFor(c.id),
          disabled: !filled.has(c.id),
        }))}
        onClose={() => {
          setCategoriesOpen(false);
          window.requestAnimationFrame(() => categoryButtonRef.current?.focus());
        }}
        onChange={(section) => {
          jumpTo(section);
          setPickedCategory(labelFor(section));
          setCategoriesOpen(false);
        }}
      />
      <div className="sr-only" aria-live="polite">{pickedCategory}</div>
      <div className="sr-only" aria-live="polite">{search ? t.searchResults(dishes.length) : ""}</div>
      {detail ? <DishDetailSheet key={detail.id} dish={detail} onClose={() => setDetail(null)} /> : null}
      <CartSheet open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}

function TicketIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 4.5h10a1.5 1.5 0 0 1 1.5 1.5v2.2a1.7 1.7 0 0 0 0 3.4V18a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 18v-6.4a1.7 1.7 0 0 0 0-3.4V6A1.5 1.5 0 0 1 7 4.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M9 9.2h6M9 12.4h6M9 15.6h3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function MenuFeed({ location }: { location: string }) {
  const { brandId } = useMenu();
  return (
    <CartProvider storageKey={`crave-demo-cart-${brandId}`}>
      <Feed location={location} />
    </CartProvider>
  );
}
