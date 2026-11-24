"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BRANDS } from "@/brands/brands";
import { useLocale } from "@/i18n/locale";
import { formatQar } from "@/lib/money";
import { findOrder, type DemoOrder } from "@/ordering/orders";

export function OrderReceipt({ orderNumber }: { orderNumber: string }) {
  const { lang, t } = useLocale();
  const [order, setOrder] = useState<DemoOrder | null>(null);
  const [ready, setReady] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect -- hydrate from localStorage after mount */
  useEffect(() => {
    setOrder(findOrder(orderNumber) ?? null);
    setReady(true);
  }, [orderNumber]);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!ready) {
    return (
      <main className="confirm" id="main">
        <p>{t.loading}</p>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="confirm" id="main">
        <h1>{t.orderMissing}</h1>
        <Link href="/">{t.brandsTitle}</Link>
      </main>
    );
  }

  const brand = BRANDS[order.brandId];
  const money = (n: number) =>
    formatQar(n, lang, { currencyEn: "QAR", currencyAr: "ر.ق" });

  return (
    <main className="confirm" id="main" style={{ ["--brand-accent" as string]: brand.accent }}>
      <p className="demo-banner">{t.demoBanner}</p>
      <p className="landing-kicker">{order.brandName}</p>
      <p className="confirm-label">{t.orderNumber}</p>
      <h1 className="confirm-number" data-testid="order-number">
        {order.orderNumber}
      </h1>
      <p>{t.thankBody}</p>
      <p className="confirm-demo-pay">{t.demoPayment}</p>
      <p>
        {order.guestName} · {order.guestPhone}
      </p>
      <ul className="confirm-lines">
        {order.lines.map((line, i) => (
          <li key={`${line.name}-${i}`}>
            <span>
              {line.qty} × {line.name}
            </span>
            <span>
              {line.unitQar == null
                ? t.optionsInStore
                : money(line.unitQar * line.qty)}
            </span>
          </li>
        ))}
      </ul>
      {order.totalQar != null ? (
        <p className="confirm-total">
          {t.total} {money(order.totalQar)}
        </p>
      ) : null}
      <Link href={`/${order.brandId}`}>{t.backToMenu}</Link>
    </main>
  );
}
