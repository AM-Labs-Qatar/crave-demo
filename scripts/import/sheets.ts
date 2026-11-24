import type { BrandId } from "../../src/brands/brands";

export type SheetSource = {
  brandId: BrandId;
  /** Official category title (emoji included). Used when pubhtml title fetch fails. */
  title: string;
  csvUrl: string;
};

/** Verified 24 Nov 2026 — category titles match published sheet file names. */
export const SHEETS: SheetSource[] = [
  // Float (14)
  {
    brandId: "float",
    title: "Float Gathering",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ95n2ZgxdCpZARgvWTMxbUJlFhjrEE-WDWoyp8RmpxXdEGh8CamfTMFtwyok-f7C3GepKoAKivXLlt/pub?output=csv",
  },
  {
    brandId: "float",
    title: "Trendy Items",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vRKP7f6VsErljQO0eRd_Rb8w54mqd1TAUZtVNvr4PeR97d4kTlyekKQBSOLfiYMhXSRhlY5MoTMiYUK/pub?output=csv",
  },
  {
    brandId: "float",
    title: "🥪Sandwiches",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vTPPiAJewRO1OLRV2uqWj2FaPL9gH7cTxAoDTwh_GKxrX-4066BocQmfOYTW-WeTiiGnYcgeJWfKN1P/pub?output=csv",
  },
  {
    brandId: "float",
    title: "🥗 Bowls",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vQydH8GNzCw73lcnbRvOeAobvKFY4KhY3a_TzPQabWH4sEMyze-5FEiwKCYdJAyoKDelgXfRzwJQSG9/pub?output=csv",
  },
  {
    brandId: "float",
    title: "🧁Bites",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vTsdsCPUHNrty4xOA33bIIP0Wa0N3puIokL1QLvR2_xAbc9nlODYv41M8cLWIuiJYTSgbiWjBOrFhwv/pub?output=csv",
  },
  {
    brandId: "float",
    title: "🍦Soft Serve Icecream",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vTla4mJqJkyzCq5roifFtjI5BaUDiX6zoS8ZFGTAfvytxdDK5vWn_o9C48iQYsUgvmZEmFOkMYDdS4q/pub?output=csv",
  },
  {
    brandId: "float",
    title: "🍰 Artisanal Desserts",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vT20fI1Kurx1ouXhAF35f2etwa30u-ITkErjMNiaR_FSqLxW9DUErT_8b9QhZgviLTeSprVjOdkbbrG/pub?output=csv",
  },
  {
    brandId: "float",
    title: "🧊 Specialty Coffee (Iced)",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vQHtXjHCM1n15bJKNFls1wM1jRjb3Aq2Z5uTK5hPotWRRIpX6hhrGmUw3daIWGuvmBj_rt0WzEeiD0u/pub?output=csv",
  },
  {
    brandId: "float",
    title: "☕️ Espresso Bar",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vTu76D_zVZ_iXRCN9RHPfiQlG7VdEpe1CYFiKJp2qCc--jJGXNLvRxaj97i_bgaHEh3-xvdAk78kgXt/pub?output=csv",
  },
  {
    brandId: "float",
    title: "Special Barista Bar",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSQXJZY3QjBWurcLQ5zOvgPv2cjnxhL8TMD3J2JMy531cYNNVupptQuvHYg-12rRsMK_2QFrQe-bcpx/pub?output=csv",
  },
  {
    brandId: "float",
    title: "🎨 Coffee Creations",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSSW6sJruVpqigAofINW-MafU2YSq3AbNcpXrvf5PPzWGlAhiVB83f-RWKx0L5ml1Aq7d5MCLJMebR3/pub?output=csv",
  },
  {
    brandId: "float",
    title: "🍵 Matcha Bar",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vRETDHwthHWCZE8B7zprO8eYwMKNyawPkYtNnrIiL1ut_4pSUrAhQ7exehTwt-0TaevOENauEVgbiWC/pub?output=csv",
  },
  {
    brandId: "float",
    title: "Float Double",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSS3nBIOuTToO_cGB50vnN5BNo75t9zVgSvzxGElinKhxD5WqdIqpLSn1ffuNx-_DR1N1BhVjhcmLJj/pub?output=csv",
  },
  {
    brandId: "float",
    title: "🛍️ Retail Coffee & Merch",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vRjbDsXXliNXq4yruF41g14mAhVH7ulG99uRbqOCZmSUMpgpYKLkRzXNrAUyxIhMZ1XyuFZdnGpyevU/pub?output=csv",
  },

  // Aseer Time (12)
  {
    brandId: "aseer",
    title: "Viral Now",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSPuRNJMAz2NYm8-2zp_CbZ6b3k9jjdLxHALEMGI2CbeNPQvw7F_sK8KHgDYI7GPPM_wulJORutOD-y/pub?output=csv",
  },
  {
    brandId: "aseer",
    title: "Summer Offers",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vQhdsCAetPnMrh1mxxjUVuzzNPnwRz2polYbRHMBZ8Xe5sGnVcIceeKP6Gh_d93gCDuGY0McvRG5fyK/pub?output=csv",
  },
  {
    brandId: "aseer",
    title: "🥤Milkshakes",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vS5iMFKlZ9DMKftrY-9Ucgyoh9_8KOjpN6e4Jpa78E8AqCYQ90AwUnRBg7vvdhQP2dbO5DCoBm3vzih/pub?output=csv",
  },
  {
    brandId: "aseer",
    title: "🥞Pancakes, Waffles & Crepes",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vTGvGJlJOFoCCpA3FpX-XTCcH5BFfyxI3OdyFwxv4QCD_dlF2RHT5HxH2UUdzpn3rvfgwKyXXItHajf/pub?output=csv",
  },
  {
    brandId: "aseer",
    title: "🎉Gathering Boxes",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ-85CSFdiI6fF6VF70xLdZeV8KNSYKc_5CX268eiQiTzdf5ph2LE77y5uFAuEAibkEliHQHGPnymRV/pub?output=csv",
  },
  {
    brandId: "aseer",
    title: "🍹Special Juices",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vRQwDPkLOdiaokznaI3S8PFCA-jNNmltH7w_gVuVOvlP__P_7s8La2fH1m5dV6N--SY54plmTGO9PXH/pub?output=csv",
  },
  {
    brandId: "aseer",
    title: "🍫 Garagni",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vRabMlKxMik6y2Xdr7k5jioxVNDQBaG6T92UbNmjPCB0eVpBz9nzjfCeiIrtL_XdGzPSzVDEJYDHIwk/pub?output=csv",
  },
  {
    brandId: "aseer",
    title: "🍪Cookies, Cakes & Sweet Bites",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vR4lU4xoPPEN79dtdqLlyzIkOPouxdtvgFz77rEgEKYFm5OYRPjaryO6J1FhukJHDDM26U3IkstUTsm/pub?output=csv",
  },
  {
    brandId: "aseer",
    title: "🍦Ice Cream",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vTIsjvF3N19mj5tyBlwSxf4K3pIRLPyV1GDGSofOXeG8HK1SvM9IAyAfj3c2q9Miq2YPo3BN0CPfxkw/pub?output=csv",
  },
  {
    brandId: "aseer",
    title: "🍓Chocolate Strawberries",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vTiS6XMbM7fkS84yk77r6s6OVA-vktWo4dh9InXcHx_Kdbje5J-xj6VM0Tnd-d77C1YjxbEVRceIe5E/pub?output=csv",
  },
  {
    brandId: "aseer",
    title: "🍊Fresh Juices",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSCkeNR5iod5EvlgxRgf0dzgUTX9_vHrCx8Y1ejBg35BRuE5qWMkgw8ybRdcwtxAVIn_xOpJSMJJo78/pub?output=csv",
  },
  {
    brandId: "aseer",
    title: "☀️Summer Drinks Mojitos, Slush & Iced Tea",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSZQkyjt_vNwYClsuYZxXltVIf_n-FypLYmKPZQkh24ZjqSqVWRy-1Yb6ab_Y8vqct12xBYDe37tBOP/pub?output=csv",
  },

  // BAG (7)
  {
    brandId: "bag",
    title: "Bag Gathering",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vQB99R5oC-XB0WnBAl2do5HBVVUlUUZe51Z-kK5TU-Mw1ZgyrFtu7JoFC5hCyK83Ytuvcbkonkh9hbG/pub?output=csv",
  },
  {
    brandId: "bag",
    title: "Burgers",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vQjMgo5dxDzmghCnNisppKYOH47xMkiKXyrpXSwLXL-cR51JYt-SF2USQKTsrVQ3-82v3XZ3754v1uJ/pub?output=csv",
  },
  {
    brandId: "bag",
    title: "Single Burgers",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vTbo9IRoFh370p0-AoyHcOkDSohLIEFxV8-cKg0FtvszWAVk1IJNS6nDnSHQKvX1zTmF4KN_hl3EG3o/pub?gid=1385314070&single=true&output=csv",
  },
  {
    brandId: "bag",
    title: "Sides",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vQJndX71KW3khSK4CIqVLDY6ZGYRSH9tckjfEgkdDO4nukcGxBlmJFHxUsyIhvYGtCZTzYk4r_imsTU/pub?output=csv",
  },
  {
    brandId: "bag",
    title: "Dips",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vTGaH2EJs_tw-NV2VkVxqYvLcpRjgf-Zus9O-4CsBbp-jQXalHMaA2tbJlR1g9cxm6LByuRhFuvQY5h/pub?output=csv",
  },
  {
    brandId: "bag",
    title: "Thickshakes",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vRRRrjVBvN9YNvDmNg_GiXGhrA4_aemN0_u4G7eGyf3lF8bl6KpKipqwlQCP2jhdeT4EpQenEPUYso5/pub?output=csv",
  },
  {
    brandId: "bag",
    title: "Bag Drinks",
    csvUrl:
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vToF1uaq9_otG2snI1Gg1x04CrcMWG-b09c-0VkMCRGe8Py4sDbg4TxVcZVD2tBVb7IQxy5LeE6K6Xk/pub?output=csv",
  },
];

/** Published CSV URL → pubhtml URL, keeping the tab id and dropping export flags. */
export function csvToPubHtml(csvUrl: string): string {
  const url = new URL(csvUrl);
  url.searchParams.delete("output");
  url.searchParams.delete("single");
  url.pathname = url.pathname.replace(/\/pub$/, "/pubhtml");
  return url.toString();
}
