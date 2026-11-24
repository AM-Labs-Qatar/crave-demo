import type { BrandId } from "@/brands/brands";

export type DemoOrderLine = {
  name: string;
  qty: number;
  unitQar: number | null;
  note?: string;
};

export type DemoOrder = {
  id: string;
  orderNumber: string;
  brandId: BrandId;
  brandName: string;
  guestName: string;
  guestPhone: string;
  totalQar: number | null;
  lines: DemoOrderLine[];
  createdAt: string;
  demo: true;
};

export const ORDERS_KEY = "crave-demo-orders";

export function makeOrderNumber(): string {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `C-${n}`;
}

export function readOrders(): DemoOrder[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (o): o is DemoOrder =>
        !!o && typeof o === "object" && (o as DemoOrder).demo === true,
    );
  } catch {
    return [];
  }
}

export function saveOrder(order: DemoOrder): void {
  const all = readOrders().filter((item) => item.orderNumber !== order.orderNumber);
  all.unshift(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(all.slice(0, 50)));
}

export function findOrder(orderNumber: string): DemoOrder | undefined {
  return readOrders().find((order) => order.orderNumber === orderNumber || order.id === orderNumber);
}
