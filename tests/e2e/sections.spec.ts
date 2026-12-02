import { test, expect } from "@playwright/test";

const ids = ["proof", "code", "video", "ai", "path", "contact"];

for (const [path, lang, sequence] of [
  ["/", "fr", "Séquence de la page"],
  ["/en", "en", "Page sequence"],
] as const) {
  test.describe(`Sections (${lang})`, () => {
    test("renders the hero and the six sections with their h2", async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("#top h1")).toHaveText("Oussema Bouchahwa");
      for (const id of ids) {
        await expect(page.locator(`section#${id} h2`)).toBeVisible();
      }
    });

    test("every timeline clip links to its section", async ({ page }) => {
      await page.goto(path);
      for (const id of ["top", ...ids]) {
        const clip = page.locator(`nav[aria-label='${sequence}'] a[data-sec='${id}']`);
        await expect(clip).toHaveAttribute("href", `#${id}`);
      }
    });
  });
}

test("French and English pages carry the same projects", async ({ page }) => {
  const collect = async (path: string) => {
    await page.goto(path);
    return page.locator("#code article").evaluateAll((els) => els.map((e) => e.id));
  };
  expect(await collect("/en")).toEqual(await collect("/"));
});
