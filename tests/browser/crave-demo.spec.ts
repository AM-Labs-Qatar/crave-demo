import { expect, test, type Page } from "@playwright/test";

async function addFirstDish(page: Page, addLabel: string) {
  await page.locator("article:not([inert]) .slide-hit").first().click({ timeout: 15_000 });
  await page.getByRole("button", { name: new RegExp(addLabel) }).first().click();
}

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test("english guest can place an order", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Choose a brand" })).toBeVisible();
  await expect(page.getByText("Pickup at the branch")).toBeVisible();
  await page.getByRole("link", { name: /Float/ }).click();
  await expect(page).toHaveURL(/\/float$/);
  const float = page.locator("article:not([inert])").first();
  await expect(float.locator(".dish-name")).toHaveText("Popsicle Gathering Box (6pcs)");
  await expect(float.getByText("99 QAR")).toBeVisible();
  await expect(float.locator("img").first()).toHaveAttribute("src", /\/menu\/float\//);
  await addFirstDish(page, "Add to cart");
  await page.getByRole("button", { name: /View order/ }).click();
  await page.getByRole("button", { name: /^More / }).click();
  await expect(page.locator(".qty-num")).toHaveText("2");
  await page.getByRole("button", { name: "Checkout" }).click();
  await page.getByLabel("Your name").fill("Nora");
  await page.getByLabel("Phone number").fill("55551234");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Place order" }).click();
  await expect(page.getByTestId("order-number")).toBeVisible({ timeout: 10_000 });
  const number = (await page.getByTestId("order-number").textContent())?.trim() ?? "";
  expect(number).toMatch(/^C-\d{4}$/);
  await page.goto("/kitchen");
  await expect(page.getByRole("heading", { name: "Kitchen" })).toBeVisible();
  await expect(page.getByText(number)).toBeVisible();
});

test("arabic guest can place an order", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to Arabic" }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.getByRole("link", { name: /فلوت/ }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("article:not([inert]) .dish-name").first()).toBeVisible({ timeout: 15_000 });
  await addFirstDish(page, "أضف إلى السلة");
  await page.getByRole("button", { name: /عرض الطلب/ }).click();
  await page.getByRole("button", { name: "إتمام الطلب" }).click();
  await page.getByLabel("اسمك").fill("نورة");
  await page.getByLabel("رقم الهاتف").fill("55551234");
  await page.getByRole("button", { name: "متابعة" }).click();
  await page.getByRole("button", { name: "تأكيد الطلب" }).click();
  await expect(page.getByTestId("order-number")).toHaveText(/^C-\d{4}$/, { timeout: 10_000 });
});

test("carts stay on their own brand", async ({ page }) => {
  await page.goto("/aseer");
  const aseer = page.locator("article:not([inert])").first();
  await expect(aseer.locator(".dish-name")).toHaveText("Chocolate Rice Krispy Cookie");
  await expect(aseer.getByText("30 QAR")).toBeVisible();
  await expect(aseer.locator("img").first()).toHaveAttribute("src", /\/menu\/aseer\//);
  await page.goto("/float");
  await expect(page.locator("article:not([inert]) .dish-name").first()).toBeVisible({ timeout: 15_000 });
  await addFirstDish(page, "Add to cart");
  await expect(page.getByRole("button", { name: /View order · 1/ })).toBeVisible();
  const floatCart = await page.evaluate(() => localStorage.getItem("crave-demo-cart-float"));
  expect(floatCart).toBeTruthy();
  await page.goto("/aseer");
  await expect(page.getByRole("button", { name: /View order · 1/ })).toHaveCount(0);
  const aseerCart = await page.evaluate(() => localStorage.getItem("crave-demo-cart-aseer"));
  expect(aseerCart ?? "{}").not.toEqual(floatCart);
  await page.goto("/float");
  await expect(page.getByRole("button", { name: /View order · 1/ })).toBeVisible();
});

test("detail sheet keeps close, photo, qty and add aligned", async ({ page }) => {
  await page.goto("/float");
  await page.locator("article:not([inert]) .slide-hit").first().click({ timeout: 15_000 });
  const sheet = page.locator(".detail-sheet");
  await expect(sheet).toBeVisible();
  await expect(sheet.locator(".detail-body .detail-kicker-row .ticket-close")).toBeVisible();
  await expect(sheet.locator(".detail-photo-wrap img, .detail-photo-wrap .detail-photo")).toBeVisible();
  await expect(sheet.locator(".detail-title-row .ticket-title")).toBeVisible();
  await expect(sheet.locator(".detail-unit")).toBeVisible();
  await expect(sheet.locator(".detail-foot .qty-num")).toHaveText("1");
  await expect(sheet.locator(".detail-foot .detail-add")).toBeVisible();
  const [photo, body, kicker, note, foot, add, sheetBox] = await Promise.all([
    sheet.locator(".detail-photo-wrap").boundingBox(),
    sheet.locator(".detail-body").boundingBox(),
    sheet.locator(".detail-kicker-row").boundingBox(),
    sheet.locator(".order-comment").boundingBox(),
    sheet.locator(".detail-foot").boundingBox(),
    sheet.locator(".detail-add").boundingBox(),
    sheet.boundingBox(),
  ]);
  expect(photo?.y ?? 0).toBeLessThan(body?.y ?? 0);
  expect(kicker?.y ?? 0).toBeLessThan(note?.y ?? 0);
  expect(note?.y ?? 0).toBeLessThan(foot?.y ?? 0);
  expect((note?.y ?? 0) + (note?.height ?? 0)).toBeLessThanOrEqual((foot?.y ?? 0) + 1);
  expect(add?.width ?? 0).toBeGreaterThan(120);
  expect(Math.abs((photo?.x ?? 0) - (sheetBox?.x ?? 0))).toBeLessThan(2);
  expect(Math.abs((photo?.width ?? 0) - (sheetBox?.width ?? 0))).toBeLessThan(2);
});

test("category search and language work on bag", async ({ page }) => {
  await page.goto("/bag");
  const slide = page.locator("article:not([inert])").first();
  await expect(slide.locator(".dish-name")).toHaveText("Bag Gathering");
  await expect(slide.getByText("299 QAR")).toBeVisible();
  await expect(slide.locator("img").first()).toHaveAttribute("src", /\/menu\/bag\//);
  await page.locator(".category-toggle").click();
  await expect(page.locator("#category-overlay")).toBeVisible();
  await page.getByRole("button", { name: "Burgers", exact: true }).click();
  await expect(page.locator("#category-overlay")).toBeHidden();
  await expect(page.locator(".current-category")).toHaveText("Burgers");
  await expect.poll(async () => page.evaluate(() => {
    const mid = window.innerHeight / 2;
    const hit = [...document.querySelectorAll("article")].find((node) => {
      const box = node.getBoundingClientRect();
      return box.top <= mid && box.bottom >= mid;
    });
    return hit?.querySelector(".dish-name")?.textContent ?? "";
  })).toBe("Swiss Mushroom Burger");
  await page.locator(".search-toggle").click();
  await page.locator("#menu-search").fill("burger");
  await expect(page.locator(".search-result").first()).toBeVisible();
  await page.getByRole("button", { name: "Switch to Arabic" }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});
