import { chromium } from "@playwright/test";
// Usage: next start -p 3100, then node scripts/screenshots.mjs <outDir> fr,en
const base = process.env.BASE_URL ?? "http://localhost:3100";
const out = process.argv[2];
// Pages by name ("fr", "en"): Git Bash rewrites bare "/" arguments into Windows paths.
const paths = (process.argv[3] || "fr").split(",").map((n) => (n === "en" ? "/en" : "/"));
const widths = [1440, 768, 390];
const browser = await chromium.launch();
for (const p of paths) for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: w === 390 ? 844 : w === 768 ? 1024 : 900 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(base + p, { waitUntil: "networkidle" });
  await page.screenshot({ path: `${out}/${(p === "/" ? "fr" : "en") + "-" + w}-fold.png` });
  // Walk down the page so lazy images load before the full-page capture.
  for (let y = 0; y < (await page.evaluate(() => document.body.scrollHeight)); y += 700) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForLoadState("networkidle");
  const info = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth, h: document.documentElement.scrollHeight }));
  const tag = (p === "/" ? "fr" : "en") + "-" + w;
  await page.screenshot({ path: `${out}/${tag}-full.png`, fullPage: true });
  console.log(tag, JSON.stringify(info), errors.join(" | "));
  await page.close();
}
await browser.close();
