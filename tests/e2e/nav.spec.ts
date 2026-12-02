import { test, expect } from "@playwright/test";

test.describe("Nav, language switch and timeline", () => {
  test("links the two languages with hreflang", async ({ page }) => {
    await page.goto("/");
    const en = page.locator("header a[hreflang='en']");
    await expect(en).toHaveAttribute("href", "/en");
    await expect(page.locator("header a[hreflang='fr']")).toHaveAttribute("aria-current", "page");
    await en.click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("keeps « Me contacter » visible at every scroll position", async ({ page }) => {
    await page.goto("/");
    const contact = page.locator("a[href='#contact']", { hasText: "Me contacter" }).last();
    await expect(contact).toBeInViewport();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    await expect(contact).toBeInViewport();
  });

  test("scrolling moves the playhead and the timecode", async ({ page }) => {
    await page.goto("/");
    const tc = page.getByLabel("Position dans la page");
    await expect(tc).toContainText("00:00:00:00");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(tc).toContainText("00:05:");
    const current = page.locator("a[data-sec][aria-current='location']");
    await expect(current).toHaveAttribute("data-sec", "contact");
  });

  test("dragging along the timeline scrubs the page", async ({ page }) => {
    await page.goto("/");
    const clip = page.locator("a[data-sec='path']");
    const box = await clip.boundingBox();
    if (!box) throw new Error("no timeline clip");
    await page.mouse.move(box.x - 200 > 0 ? box.x - 200 : 5, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 8 });
    await page.mouse.up();
    await expect(page.locator("a[data-sec][aria-current='location']")).toHaveAttribute("data-sec", "path");
  });
});
