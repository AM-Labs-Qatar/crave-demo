"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Dish } from "@/catalog/types";
import { useMenu } from "@/catalog/context";
import { useLocale } from "@/i18n/locale";
import { pickName } from "@/i18n/localize";

type StoredCart = { lines: Record<string, number> };

export type CartLine = {
  key: string;
  dish: Dish;
  qty: number;
  /** Null when the dish is priced in store. Never treat that as 0 QAR. */
  unitQar: number | null;
  lineTotal: number | null;
  displayName: string;
  note: string;
};

type CartValue = {
  add: (id: string, count?: number, note?: string) => void;
  inc: (key: string) => void;
  dec: (key: string) => void;
  clear: () => void;
  itemCount: number;
  lines: CartLine[];
  /** Sum of priced lines, or null when any line has no price. */
  totalQar: number | null;
};

const CartContext = createContext<CartValue | null>(null);

function lineKey(id: string, note: string): string {
  return note ? `${id}::note=${encodeURIComponent(note)}` : id;
}

function parseKey(key: string): { id: string; note: string } {
  const noteIndex = key.indexOf("::note=");
  if (noteIndex < 0) return { id: key, note: "" };
  let note = "";
  try {
    note = decodeURIComponent(key.slice(noteIndex + 7)).slice(0, 400);
  } catch {
    /* ignore */
  }
  return { id: key.slice(0, noteIndex), note };
}

function unitPrice(dish: Dish): number | null {
  return dish.priceQar;
}

export function CartProvider({
  children,
  storageKey,
}: {
  children: ReactNode;
  storageKey: string;
}) {
  const { lang } = useLocale();
  const { dishes } = useMenu();
  const byId = useMemo(
    () => Object.fromEntries(dishes.map((d) => [d.id, d])),
    [dishes],
  );
  const [qtys, setQtys] = useState<Record<string, number>>({});
  const [ready, setReady] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredCart;
        if (parsed?.lines && typeof parsed.lines === "object") {
          const next: Record<string, number> = {};
          for (const [key, qty] of Object.entries(parsed.lines)) {
            if (typeof qty !== "number" || !Number.isInteger(qty) || qty <= 0) continue;
            const { id } = parseKey(key);
            if (!byId[id]) continue;
            next[key] = qty;
          }
          setQtys(next);
        }
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, [byId, storageKey]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ lines: qtys }));
    } catch {
      /* ignore */
    }
  }, [qtys, ready, storageKey]);

  const add = useCallback((id: string, count = 1, note = "") => {
    if (!byId[id]) return;
    const key = lineKey(id, note.trim());
    setQtys((prev) => ({
      ...prev,
      [key]: Math.min(99, (prev[key] ?? 0) + Math.max(1, count)),
    }));
  }, [byId]);

  const inc = useCallback((key: string) => {
    setQtys((prev) => {
      if (!prev[key]) return prev;
      return { ...prev, [key]: Math.min(99, prev[key]! + 1) };
    });
  }, []);

  const dec = useCallback((key: string) => {
    setQtys((prev) => {
      const cur = prev[key];
      if (!cur) return prev;
      if (cur <= 1) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: cur - 1 };
    });
  }, []);

  const clear = useCallback(() => setQtys({}), []);

  const lines = useMemo(() => {
    const out: CartLine[] = [];
    for (const [key, qty] of Object.entries(qtys)) {
      const { id, note } = parseKey(key);
      const dish = byId[id];
      if (!dish) continue;
      const unitQar = unitPrice(dish);
      out.push({
        key,
        dish,
        qty,
        unitQar,
        lineTotal: unitQar == null ? null : unitQar * qty,
        displayName: pickName(dish, lang),
        note,
      });
    }
    return out;
  }, [qtys, byId, lang]);

  const itemCount = useMemo(
    () => lines.reduce((n, l) => n + l.qty, 0),
    [lines],
  );
  const totalQar = useMemo(() => {
    if (!lines.length || lines.some((line) => line.lineTotal == null)) return null;
    return lines.reduce((sum, line) => sum + (line.lineTotal ?? 0), 0);
  }, [lines]);

  const value = useMemo(
    () => ({ add, inc, dec, clear, itemCount, lines, totalQar }),
    [add, inc, dec, clear, itemCount, lines, totalQar],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
