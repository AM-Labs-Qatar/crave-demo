"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent } from "react";
import { useRouter } from "next/navigation";
import { brandVoice, BRANDS } from "@/brands/brands";
import { useMenu } from "@/catalog/context";
import { AmLabsCredit } from "@/components/site/AmLabsCredit";
import { useLocale } from "@/i18n/locale";
import { formatQar } from "@/lib/money";
import { useSheetDismiss } from "@/lib/sheet-dismiss";
import { useCart } from "@/ordering/cart";
import { makeOrderNumber, saveOrder } from "@/ordering/orders";

type Props = {
  open: boolean;
  onClose: () => void;
};

type Step = "cart" | "guest" | "pay";

export function CartSheet({ open, onClose }: Props) {
  const { lines, totalQar, inc, dec, clear } = useCart();
  const { lang, t } = useLocale();
  const menu = useMenu();
  const voice = brandVoice(menu.brandId, lang);
  const router = useRouter();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [step, setStep] = useState<Step>("cart");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const { sheetRef, backdropRef, trackPointer, movePointer, endPointer, requestClose } =
    useSheetDismiss(open, onClose);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!open) {
      setStep("cart");
      setError("");
      return;
    }
    closeRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") requestClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, requestClose]);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!open) return null;

  const money = (n: number) => formatQar(n, lang, menu.settings);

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

  function onGuest(e: FormEvent) {
    e.preventDefault();
    const guest = name.trim();
    const digits = phone.replace(/\D/g, "");
    if (!guest) {
      setError(t.enterName);
      return;
    }
    if (digits.length < 8) {
      setError(t.enterPhone);
      return;
    }
    setError("");
    setStep("pay");
  }

  const nameInvalid = error === t.enterName;
  const phoneInvalid = error === t.enterPhone;

  function pay() {
    const orderNumber = makeOrderNumber();
    const brand = BRANDS[menu.brandId];
    saveOrder({
      id: orderNumber,
      orderNumber,
      brandId: menu.brandId,
      brandName: lang === "ar" ? brand.nameAr : brand.nameEn,
      guestName: name.trim(),
      guestPhone: phone.trim(),
      totalQar,
      lines: lines.map((line) => ({
        name: line.displayName,
        qty: line.qty,
        unitQar: line.unitQar,
        note: line.note || undefined,
      })),
      createdAt: new Date().toISOString(),
      demo: true,
    });
    clear();
    onClose();
    router.push(`/order/${orderNumber}`);
  }

  return (
    <div className="sheet-root">
      <button ref={backdropRef} type="button" className="sheet-backdrop" aria-label={t.closeTicket} onClick={requestClose} />
      <div
        ref={sheetRef}
        className="ticket"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ticket-title"
        onPointerDown={onPointerDown}
        onPointerMove={movePointer}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
      >
        <div className="sheet-grab sheet-grab-ink" aria-hidden="true" />
        <header className="ticket-head">
          <div>
            <p className="ticket-kicker">{voice.kind}</p>
            <h2 id="ticket-title" className="ticket-title">{step === "pay" ? t.placeOrder : voice.order}</h2>
          </div>
          <button ref={closeRef} type="button" className="ticket-close" onClick={requestClose}>{t.close}</button>
        </header>
        <p className="ticket-rule" aria-hidden="true" />

        {step === "cart" && lines.length === 0 ? <p className="ticket-empty-title">{voice.empty}</p> : null}

        {step === "cart" && lines.length > 0 ? (
          <>
            <ul className="ticket-lines">
              {lines.map((line, i) => (
                <li key={line.key} className="ticket-line stagger" style={{ "--i": Math.min(i, 6) } as CSSProperties}>
                  <div className="line-main">
                    <p className="line-name">{line.displayName}</p>
                    {line.qty > 1 && line.unitQar != null ? (
                      <p className="line-meta line-unit">{line.qty} × {money(line.unitQar)}</p>
                    ) : null}
                    {line.note ? <p className="line-note">{t.commentWord}: {line.note}</p> : null}
                  </div>
                  <div className="line-qty">
                    <button type="button" className="qty-btn" aria-label={t.fewerOf(line.displayName)} onClick={() => dec(line.key)}>−</button>
                    <span className="qty-num" aria-live="polite">{line.qty}</span>
                    <button type="button" className="qty-btn" aria-label={t.moreOf(line.displayName)} onClick={() => inc(line.key)}>+</button>
                  </div>
                  <p className="line-total">{line.lineTotal == null ? t.optionsInStore : money(line.lineTotal)}</p>
                </li>
              ))}
            </ul>
            {totalQar != null ? (
              <div className="ticket-sum">
                <span>{t.total}</span>
                <strong>{money(totalQar)}</strong>
              </div>
            ) : null}
            <button type="button" className="detail-add ticket-action" onClick={() => setStep("guest")}>{t.checkout}</button>
            <div className="ticket-foot">
              <AmLabsCredit placement="ticket" />
              <button type="button" className="clear-ticket" onClick={clear}>{t.clear}</button>
            </div>
          </>
        ) : null}

        {step === "guest" ? (
          <form onSubmit={onGuest} noValidate>
            <label className="ticket-field">
              <span>{t.guestName}</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                maxLength={80}
                required
                aria-invalid={nameInvalid}
                aria-describedby={error ? "guest-error" : undefined}
              />
            </label>
            <label className="ticket-field">
              <span>{t.guestPhone}</span>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                autoComplete="tel"
                inputMode="tel"
                maxLength={20}
                required
                aria-invalid={phoneInvalid}
                aria-describedby={error ? "guest-error" : undefined}
              />
            </label>
            {error ? <p id="guest-error" className="ticket-error" role="alert">{error}</p> : null}
            <button type="submit" className="detail-add ticket-action">{t.continue}</button>
            <button type="button" className="clear-ticket" onClick={() => setStep("cart")}>{t.back}</button>
          </form>
        ) : null}

        {step === "pay" ? (
          <>
            <p className="line-name">{name.trim()}</p>
            <p className="line-meta">{phone.trim()}</p>
            {totalQar != null ? (
              <div className="ticket-sum">
                <span>{t.total}</span>
                <strong>{money(totalQar)}</strong>
              </div>
            ) : null}
            <button type="button" className="detail-add ticket-action" onClick={pay}>{t.placeOrder}</button>
            <button type="button" className="clear-ticket" onClick={() => setStep("guest")}>{t.back}</button>
          </>
        ) : null}
      </div>
    </div>
  );
}
