import { test, expect } from "@playwright/test";

test.describe("Showreel monitor and reels", () => {
  test("the monitor has play, sound and a seek bar; nothing preloads", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Lire le showreel" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Activer le son" })).toBeVisible();
    await expect(page.getByRole("slider", { name: "Position dans le showreel" })).toBeVisible();
    const preloads = await page.locator("video").evaluateAll((vs) => vs.map((v) => v.getAttribute("preload")));
    expect(preloads.every((p) => p === "none")).toBe(true);
    const muted = await page.locator("video").evaluateAll((vs) => vs.every((v) => (v as HTMLVideoElement).muted));
    expect(muted).toBe(true);
  });

  test("tapping a reel plays it, muted, and only one at a time", async ({ page }) => {
    // Reduced motion turns hover-play off, so a click is the only trigger (as on a phone).
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const buttons = page.locator("#video button[aria-pressed]");
    await buttons.nth(0).scrollIntoViewIfNeeded();
    await buttons.nth(0).click();
    await expect(buttons.nth(0)).toHaveAttribute("aria-pressed", "true");
    await buttons.nth(1).click();
    await expect(buttons.nth(1)).toHaveAttribute("aria-pressed", "true");
    await expect(buttons.nth(0)).toHaveAttribute("aria-pressed", "false");
  });

  test("hovering a reel plays it with a fine pointer", async ({ page }) => {
    await page.goto("/");
    const reel = page.locator("#video button[aria-pressed]").first();
    await reel.scrollIntoViewIfNeeded();
    await reel.hover();
    await expect(reel).toHaveAttribute("aria-pressed", "true");
    await page.mouse.move(0, 0);
    await expect(reel).toHaveAttribute("aria-pressed", "false");
  });
});
