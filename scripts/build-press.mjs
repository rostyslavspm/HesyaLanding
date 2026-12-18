/**
 * Builds the press files that come from this repository:
 *   public/press/hesya-wordmark.zip   SVG and PNG, for dark and light grounds
 *   public/press/hesya-product-facts.pdf
 *
 * The other three press files are made from sources outside the repository
 * and are committed as they were exported:
 *   hesya-app-icon-1024.png                 the 1024 px app icon
 *   hesya-screenshots.zip                   iPhone and Mac, from the Figma frames at 3x
 *   hesya-signature-images-night-2400.zip   the Night photographs used on the site, at 2400 px
 *
 * Run with: node scripts/build-press.mjs   (needs Playwright's Chromium)
 */
import { chromium } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const out = join(root, "public/press");
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();

// Wordmark: the site's own mark, in two inks.
const source = readFileSync(join(root, "public/landing/wordmark.svg"), "utf8")
  .replace(/ id="[^"]*"/g, "");
const grounds = { "on-dark": "#E4F1F7", "on-light": "#00060A" };
const work = mkdtempSync(join(tmpdir(), "hesya-wordmark-"));
for (const [name, ink] of Object.entries(grounds)) {
  const svg = source.replaceAll("#E4F1F7", ink);
  writeFileSync(join(work, `hesya-wordmark-${name}.svg`), svg);
  const page = await browser.newPage({ viewport: { width: 2400, height: 1599 } });
  await page.setContent(
    `<style>html,body{margin:0;background:transparent}svg{display:block;width:2400px;height:auto}</style>${svg}`
  );
  await page.screenshot({
    path: join(work, `hesya-wordmark-${name}.png`),
    omitBackground: true,
    clip: { x: 0, y: 0, width: 2400, height: 1599 },
  });
  await page.close();
}
rmSync(join(out, "hesya-wordmark.zip"), { force: true });
execFileSync("zip", ["-q", "-j", join(out, "hesya-wordmark.zip"), ...[
  "hesya-wordmark-on-dark.svg",
  "hesya-wordmark-on-dark.png",
  "hesya-wordmark-on-light.svg",
  "hesya-wordmark-on-light.png",
].map((file) => join(work, file))]);
rmSync(work, { recursive: true, force: true });

// Product facts: one A4 page.
const page = await browser.newPage();
await page.goto(pathToFileURL(join(root, "scripts/press-facts.html")).href);
await page.pdf({ path: join(out, "hesya-product-facts.pdf"), format: "A4", printBackground: true });
await browser.close();
console.log("press files written to public/press");
