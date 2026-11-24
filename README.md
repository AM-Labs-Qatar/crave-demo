# Crave Holding Qatar — pickup menu pitch demo

TikTok-style vertical scroll menus for **Float**, **Aseer Time**, and **BAG**, modelled on the Sushinaa QR menu UX. Static bilingual catalog, client cart, mock pickup checkout. No Turso, no admin, no real payments.

**Repo:** [AM-Labs-Qatar/crave-demo](https://github.com/AM-Labs-Qatar/crave-demo)  
**Do not deploy** unless asked.

## Run locally

```bash
npm install
npm run import:menus  # once (or after sheet changes) — fetches CSVs + photos
npm run dev           # http://localhost:3010
```

Verify:

```bash
npm test
npm run lint
npm run build
npm run test:e2e
```

## Imported menu (last run)

| Brand | Active items | Categories |
|-------|--------------|------------|
| Float | 94 | 14 |
| Aseer Time | 147 | 12 |
| BAG | 42 | 7 |

Zero-price sheet rows are kept with `priceQar: null` (shown as “Options in store”, never “0 QAR”): Float Matcha/Cold Drinks Gathering Boxes; Aseer Icecream cone and Create Your Own Ice Cream.

Photos live under `public/menu/{brand}/`. Catalog JSON under `data/{brand}.json`. Cost fields are never written to client data.

## Demo flow

1. `/` — pick a brand  
2. `/{float\|aseer\|bag}` — scroll menu, EN/AR, cart  
3. Checkout → guest name/phone → **Demo payment — no charge** (always succeeds)  
4. `/order/{id}` — order number ticket  
5. `/kitchen` — localStorage demo board (no auth)

Carts are keyed per brand (`crave-demo-cart-{brand}`).
