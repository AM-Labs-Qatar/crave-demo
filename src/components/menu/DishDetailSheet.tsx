"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import type { Dish } from "@/catalog/types";
import { isPatternImage } from "@/catalog/images";
import { useCart } from "@/ordering/cart";
import { useLocale } from "@/i18n/locale";
import { dishDescription, pickName, sectionName } from "@/i18n/localize";
import { formatQar } from "@/lib/money";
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
  const optionsLabel = t.optionsInStore;
  const lineTotal = dish.priceQar == null ? null : Math.round(dish.priceQar * qty * 100) / 100;

  function onPointerDown(e: PointerEvent) {
    const sheet = sheetRef.current;
    if (!sheet) return;
    const target = e.target as HTMLElement;
    const onGrab = Boolean(target.closest(".sheet-grab"));
    const onControl = Boolean(target.closest("button, a, input, textarea, label"));
    if (onControl && !onGrab) return;
    if (!onGrab && sheet.scrollTop > 2) return;
    trackPointer(e);
  }

  function onAdd() {
    add(dish.id, qty, note.trim());
    setJustAdded(true);
    window.clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => {
      setJustAdded(false);
      requestClose();
    }, 700);
  }

  return (
    <div className="sheet-root">
      <button ref={backdropRef} type="button" className="sheet-backdrop" aria-label={t.closeDetails} onClick={requestClose} />
      <div
        ref={sheetRef}
        className="detail-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onPointerDown={onPointerDown}
        onPointerMove={movePointer}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
      >
        <div className="sheet-grab" aria-hidden="true" />
        <header className="detail-head">
          <div>
            <p className="detail-category">{category}</p>
            <h2 className="detail-name">{title}</h2>
            <PriceShown
              priceQar={dish.priceQar}
              format={(n) => formatQar(n, lang, menu.settings)}
              optionsLabel={optionsLabel}
            />
          </div>
          <button ref={closeRef} type="button" className="ticket-close" onClick={requestClose}>{t.close}</button>
        </header>

        <button type="button" className="detail-photo-btn" onClick={(e) => setViewFrom(e.currentTarget)} aria-label={title}>
          {patterned ? (
            <div className="detail-photo dish-photo-pattern" style={{ backgroundImage: `url(${dish.image})` }} />
          ) : (
            <Image src={dish.image} alt={title} width={800} height={1000} className="detail-photo" />
          )}
        </button>

        {description ? <p className="detail-desc">{description}</p> : null}

        <label className="detail-note">
          <span>{t.comment}</span>
          <textarea value={note} onChange={(e) => setNote(e.target.value.slice(0, 400))} placeholder={t.commentPlaceholder} rows={2} />
        </label>

        <div className="detail-qty">
          <button type="button" className="qty-btn" aria-label={t.fewer} onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
          <span className="qty-num" aria-live="polite">{qty}</span>
          <button type="button" className="qty-btn" aria-label={t.more} onClick={() => setQty((q) => Math.min(20, q + 1))}>+</button>
        </div>

        <button type="button" className="detail-add" onClick={onAdd}>
          {justAdded
            ? t.added
            : lineTotal == null
              ? t.addToOrder
              : `${t.addToOrder} · ${formatQar(lineTotal, lang, menu.settings)}`}
        </button>
      </div>

      {viewFrom ? (
        <PhotoViewer src={dish.image} alt={title} closeLabel={t.close} from={viewFrom} onClose={() => setViewFrom(null)} />
      ) : null}
    </div>
  );
}
