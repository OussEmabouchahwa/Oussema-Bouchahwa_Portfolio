import { test, expect } from "@playwright/test";

test.describe("3D film strip", () => {
  test("scrolling through the strip draws frames and moves the counter", async ({ page }) => {
    await page.goto("/");
    const canvas = page.locator("#video canvas");
    await canvas.scrollIntoViewIfNeeded();
    await expect(canvas).toHaveAttribute("data-ready", "true", { timeout: 15000 });
    const counter = page.locator("#video span", { hasText: /^F \d{3} \/ 072$/ });
    const before = await counter.textContent();
    await page.mouse.wheel(0, 900);
    await expect(counter).not.toHaveText(before ?? "");
  });

  test("reduced motion keeps the still frame, unpinned, and loads no sequence", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const frames: string[] = [];
    page.on("request", (r) => {
      if (r.url().includes("/assets/3d/film/")) frames.push(r.url());
    });
    await page.goto("/");
    const still = page.locator("#video picture img");
    await still.scrollIntoViewIfNeeded();
    await expect(still).toBeVisible();
    const position = await page.locator("#video canvas").evaluate((c) => getComputedStyle(c.parentElement!.parentElement!).position);
    expect(position).toBe("static");
    expect(frames.length).toBeLessThanOrEqual(1);
  });
});
