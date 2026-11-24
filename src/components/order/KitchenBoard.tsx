"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatQar } from "@/lib/money";
import { readOrders, type DemoOrder } from "@/ordering/orders";

export function KitchenBoard() {
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [ready, setReady] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const refresh = () => setOrders(readOrders());
    refresh();
    setReady(true);
    const id = window.setInterval(refresh, 2000);
    window.addEventListener("storage", refresh);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!ready) {
    return (
      <main className="kitchen-page" id="main">
        <p>Loading…</p>
      </main>
    );
  }

  return (
    <main className="kitchen-page" id="main">
      <p className="demo-banner" role="status">
        Kitchen board (demo) · local only · no auth
      </p>
      <header className="kitchen-head">
        <h1>Kitchen</h1>
        <Link href="/">Brands</Link>
      </header>
      {orders.length === 0 ? (
        <p className="kitchen-empty">No demo orders yet.</p>
      ) : (
        <ul className="kitchen-list">
          {orders.map((o) => (
            <li key={o.id} className="kitchen-card" data-testid="kitchen-order">
              <div className="kitchen-card-top">
                <strong data-testid="kitchen-order-number">{o.orderNumber}</strong>
                <span>{o.brandName}</span>
              </div>
              <p>
                {o.guestName} · {o.guestPhone}
              </p>
              <ul>
                {o.lines.map((l, i) => (
                  <li key={i}>
                    {l.qty}× {l.name}
                    {l.note ? ` (${l.note})` : ""}
                  </li>
                ))}
              </ul>
              <p className="kitchen-total">
                {o.totalQar == null ? "—" : formatQar(o.totalQar, "en")}
              </p>
              <time dateTime={o.createdAt}>{new Date(o.createdAt).toLocaleString()}</time>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
