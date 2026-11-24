"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import type { Dish } from "@/catalog/types";
import { isPatternImage } from "@/catalog/images";
import { useCart } from "@/ordering/cart";
import { useLocale } from "@/i18n/locale";
import { dishDescription, pickName, sectionName } from "@/i18n/localize";
import { formatQar } from "@/lib/money";
import { brandVoice } from "@/brands/brands";
import { useMenu } from "@/catalog/context";
import { useSheetDismiss } from "@/lib/sheet-dismiss";
import { PhotoViewer } from "./PhotoViewer";
import { PriceShown } from "./PriceShown";

type Props = { dish: Dish; onClose: () => void };

export function DishDetailSheet({ dish, onClose }: Props) {
  const { add } = useCart();
  const { lang, t } = useLocale();
  const menu = useMenu();
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const [justAdded, setJustAdded] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [viewFrom, setViewFrom] = useState<HTMLElement | null>(null);
  const addedTimer = useRef(0);
  const { sheetRef, backdropRef, trackPointer, movePointer, endPointer, requestClose } =
    useSheetDismiss(true, onClose);

  useEffect(() => {
    closeRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") requestClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [requestClose]);

  useEffect(() => () => window.clearTimeout(addedTimer.current), []);

  const title = pickName(dish, lang);
  const description = dishDescription(dish, lang);
  const category = sectionName(dish.section, lang, menu.categories);
  const patterned = isPatternImage(dish.image) || dish.image.startsWith("/brand/");
  const lineTotal = dish.priceQar == null ? null : Math.round(dish.priceQar * qty * 100) / 100;
  const voice = brandVoice(menu.brandId, lang);

  function onPointerDown(e: PointerEvent) {
    const sheet = sheetRef.current;
    if (!sheet) return;
    const target = e.target as HTMLElement;
    const onGrab = Boolean(target.closest(".sheet-grab, .detail-photo-wrap"));
    const onControl = Boolean(target.closest("button, a, input, textarea, label"));
    if (onControl && !onGrab) return;
    const body = sheet.querySelector(".detail-body");
    const scrolled = (body instanceof HTMLElement ? body.scrollTop : sheet.scrollTop) > 2;
    if (!onGrab && scrolled) return;
    trackPointer(e);
  }

  function onAdd() {
    if (justAdded) return;
    add(dish.id, qty, note.trim());
    setJustAdded(true);
    window.clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => requestClose(), 320);
  }

  return (
    <div className="sheet-root">
      <button
        ref={backdropRef}
        type="button"
        className="sheet-backdrop"
        aria-label={t.closeDetails}
        onClick={requestClose}
      />
      <div
        ref={sheetRef}
        className="detail-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        onPointerDown={onPointerDown}
        onPointerMove={movePointer}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
      >
        <div className="detail-photo-wrap">
          <div className="sheet-grab" aria-hidden="true" />
          {patterned ? (
            <div
              className="detail-photo dish-photo-pattern"
              style={{ backgroundImage: `url(${dish.image})` }}
              aria-hidden="true"
            />
          ) : (
            <Image
              src={dish.image}
              alt={title}
              fill
              sizes="(max-width: 430px) 100vw, 430px"
              unoptimized
              className="detail-photo"
              draggable={false}
            />
          )}
          {!patterned ? (
            <button
              type="button"
              className="detail-photo-open"
              aria-label={title}
              aria-haspopup="dialog"
              onClick={(e) => setViewFrom(e.currentTarget.parentElement)}
            />
          ) : null}
        </div>

        <div className="detail-body">
          <header className="detail-kicker-row">
            <p className="ticket-kicker">{category}</p>
            <button ref={closeRef} type="button" className="ticket-close" onClick={requestClose}>
              {t.close}
            </button>
          </header>

          <div className="detail-title-row">
            <h2 id="detail-title" className="ticket-title">
              {title}
            </h2>
            <p className="detail-unit" aria-live="polite">
              <PriceShown
                priceQar={dish.priceQar}
                format={(n) => formatQar(n, lang, menu.settings)}
                optionsLabel={t.optionsInStore}
              />
            </p>
          </div>

          {description ? <p className="detail-desc">{description}</p> : null}

          <label className="order-comment">
          <span>{voice.note}</span>
          <textarea
            value={note}
            maxLength={400}
            rows={2}
            placeholder={voice.noteHint}
              onChange={(e) => setNote(e.target.value)}
            />
          </label>
        </div>

        <div className="detail-foot">
          <div className="line-qty">
            <button
              type="button"
              className="qty-btn"
              aria-label={t.fewer}
              disabled={qty <= 1}
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              −
            </button>
            <span className="qty-num" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              className="qty-btn"
              aria-label={t.more}
              onClick={() => setQty((q) => Math.min(20, q + 1))}
            >
              +
            </button>
          </div>
          <button
            type="button"
            className={`detail-add${justAdded ? " detail-add-done" : ""}`}
            onClick={onAdd}
          >
            {justAdded
              ? t.added
              : lineTotal == null
                ? voice.add
                : `${voice.add} · ${formatQar(lineTotal, lang, menu.settings)}`}
          </button>
        </div>
      </div>

      {viewFrom ? (
        <PhotoViewer
          src={dish.image}
          alt={title}
          closeLabel={t.close}
          from={viewFrom}
          onClose={() => setViewFrom(null)}
        />
      ) : null}
    </div>
  );
}
