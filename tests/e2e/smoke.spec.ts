import { test, expect } from "@playwright/test";

/**
 * Thin smoke suite. Not visual regression — it covers the stateful logic of
 * the landing: the top bar's tone, the receding place, the practice steps and
 * Reduce Motion.
 */

const ROUTES: { path: string; title: RegExp }[] = [
  { path: "/", title: /Hesya/i },
  { path: "/manifesto", title: /Hesya/i },
  { path: "/support", title: /Hesya/i },
  { path: "/privacy", title: /Hesya/i },
  { path: "/practice", title: /Hesya/i },
  { path: "/practice/declare", title: /Declare/ },
  { path: "/practice/focus", title: /Focus/ },
  { path: "/practice/return", title: /Return/ },
  { path: "/practice/reflect", title: /Reflect/ },
];

for (const { path, title } of ROUTES) {
  test(`${path} renders`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(title);
  });
}

test("the Arrival recedes behind the Mark, and the bar changes tone", async ({
  page,
}) => {
  await page.goto("/");
  const bar = page.locator("header.lp-bar");
  const place = page.locator(".lp-place");
  // Faded, not removed: they stay reachable from the keyboard.
  const sectionLinks = page.locator(".lp-links ul");

  await expect(bar).toHaveAttribute("data-tone", "photo");
  await expect(place).toHaveAttribute("data-receded", "false");
  await expect(sectionLinks).toHaveCSS("opacity", "0");

  await page.locator("#questions").evaluate((el) => el.scrollIntoView());
  await expect(place).toHaveAttribute("data-receded", "true");
  await expect(bar).toHaveAttribute("data-tone", "ground");
  await expect(sectionLinks).toHaveCSS("opacity", "1");

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(place).toHaveAttribute("data-receded", "false");
  await expect(bar).toHaveAttribute("data-tone", "photo");
});

test("a deep link opens its practice step, and the keyboard walks them", async ({
  page,
}) => {
  await page.goto("/#return");

  const current = page.locator('[aria-current="step"]');
  await expect(current).toHaveText("15:10 Return");
  await expect(page.locator(".lp-link[aria-current]")).toHaveText(
    "The practice"
  );

  await current.focus();
  await page.keyboard.press("Tab");
  await expect(current).toHaveText("18:40 Reflect");
  await expect(
    page.getByText("Note what went well, and what you’d do differently.")
  ).toBeInViewport();

  await page.getByRole("button", { name: "09:00 Declare" }).click();
  await expect(current).toHaveText("09:00 Declare");
});

test("a short screen reads the practice as a column", async ({ page }) => {
  await page.setViewportSize({ width: 720, height: 450 });
  await page.goto("/");

  for (const line of [
    "Before the day decides for you, choose what matters.",
    "Note what went well, and what you’d do differently.",
  ]) {
    await expect(page.getByText(line)).not.toHaveCSS("position", "absolute");
  }
});

test("Questions is marked in the bar, and every answer is open", async ({
  page,
}) => {
  await page.goto("/#questions");

  await expect(page.locator(".lp-link[aria-current]")).toHaveText("Questions");
  await expect(page.getByRole("heading", { level: 3 })).toHaveCount(10);
  await expect(
    page.getByText("Yes. No ads, no subscriptions, no in-app purchases.")
  ).toBeVisible();
});

test("with Reduce Motion the page is at rest", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await expect(page.getByText("with intention.")).toHaveCSS("opacity", "1");
  await expect(page.getByText("with intention.")).toHaveCSS(
    "animation-name",
    "none"
  );
  await expect(page.locator(".lp-mark")).not.toHaveAttribute("data-disclose");
  await expect(page.getByText("This is Hesya.")).toHaveCSS("opacity", "1");
});

test("nothing scrolls sideways at 320 px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  // At rest, so no disclosure is mid-way.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const overflow = await page.evaluate(() => {
    const wide = Array.from(document.querySelectorAll(".landing main *, .lp-bar a"))
      // Photographs are meant to run past the edge; their boxes clip them.
      .filter(
        (element) =>
          !element.closest(
            ".lp-place-layer, .lp-sending-place, .lp-beam, .e-mark"
          )
      )
      .filter((element) => {
        const { left, right } = element.getBoundingClientRect();
        return right > window.innerWidth + 0.5 || left < -0.5;
      });
    return wide.map((element) => element.className.toString());
  });
  expect(overflow).toEqual([]);
});

test("the Download pill opens a panel with the QR code, Escape closes it and focus returns", async ({
  page,
}) => {
  await page.goto("/");
  const pill = page.getByRole("link", { name: "Download", exact: true }).first();
  await pill.click();

  const panel = page.getByRole("dialog", { name: "Get Hesya on your iPhone" });
  await expect(panel).toBeVisible();
  await expect(panel.getByRole("img", { name: /QR code/ })).toBeVisible();
  await expect(panel.getByText("Point your iPhone camera here.")).toBeVisible();
  await expect(panel.getByText("Or get Hesya for this Mac")).toBeVisible();
  await expect(panel.getByRole("link", { name: "Download on the Mac App Store" })).toHaveAttribute(
    "href",
    /apps\.apple\.com\/nl\/app\/hesya\/id6759712299/
  );

  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(pill).toBeFocused();
});

test("a phone gets the App Store link instead of a panel", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const pill = page.getByRole("link", { name: "Download", exact: true }).first();
  await expect(pill).toHaveAttribute("href", /apps\.apple\.com/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("the skip link is the first stop and reaches the main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
});

test("a missing page says so, with the status", async ({ page }) => {
  const response = await page.goto("/nothing-here");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "This page drifted." })).toBeVisible();
  await expect(page.getByRole("link", { name: /Back to Hesya/ })).toHaveAttribute("href", "/");
});

test("the manifesto is one essay under one heading, and the bar points home", async ({ page }) => {
  await page.goto("/manifesto");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(
    page.getByRole("heading", { level: 1, name: "On attention, agency, and presence." })
  ).toBeVisible();
  await expect(page.getByText("I will not replace self-trust with external control.")).toBeVisible();
  await expect(page.getByRole("link", { name: "The practice" }).first()).toHaveAttribute(
    "href",
    "/#practice"
  );
  await expect(page.getByRole("link", { name: "Questions" }).first()).toHaveAttribute(
    "href",
    "/#questions"
  );
});

test("on a phone the page bar keeps only the wordmark and Download", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/nothing-here");
  const bar = page.locator(".lp-bar");
  await expect(bar.getByRole("link", { name: "Download" })).toBeVisible();
  await expect(bar.getByRole("link", { name: "The practice" })).toBeHidden();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("support lists every answer open under five groups and keeps the FAQ data", async ({ page }) => {
  await page.goto("/support");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1, name: "Questions, and their answers." })).toBeVisible();
  for (const group of ["Getting started", "Privacy and permissions", "Using Hesya", "Troubleshooting", "General"]) {
    await expect(page.getByRole("heading", { level: 2, name: group })).toBeVisible();
  }
  // No accordion: an answer is readable without opening anything.
  await expect(page.getByText("No, it’s optional. Sessions, the breathing pause")).toBeVisible();
  await expect(page.getByRole("link", { name: /Email support/ })).toHaveAttribute(
    "href",
    "mailto:support@hesya.app"
  );
  const faq = await page.evaluate(() =>
    [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map((script) => script.textContent ?? "")
      .some((json) => json.includes("FAQPage"))
  );
  expect(faq).toBe(true);
});

test("privacy keeps its words, shows the flows and has no sideways scroll on a phone", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.getByText("Last updated November 16, 2026")).toBeVisible();
  await expect(page.getByText("Anonymous usage counts", { exact: true })).toBeVisible();
  await expect(page.getByText("Cloudflare, our processor")).toBeVisible();
  await page.setViewportSize({ width: 320, height: 700 });
  await page.reload();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("the landing offers both stores and no longer says the Mac app is coming", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Free · iPhone and Mac")).toBeVisible();
  await expect(page.getByText(/coming soon/i)).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Download on the Mac App Store" })).toHaveCount(2);
});

test("the practice page gives each step research, its use and its limits, with linked sources", async ({
  page,
}) => {
  await page.goto("/practice");
  await expect(page.locator("h1")).toHaveCount(1);
  for (const title of ["Deciding in advance.", "Committing attention.", "Noticing the drift.", "Looking back."]) {
    await expect(page.getByRole("heading", { level: 2, name: title })).toBeVisible();
  }
  await expect(page.getByRole("heading", { name: "The honest limits" })).toHaveCount(4);
  const sources = page.locator(".lp-sources a");
  expect(await sources.count()).toBeGreaterThanOrEqual(7);
  for (const href of await sources.evaluateAll((links) => links.map((a) => (a as HTMLAnchorElement).href))) {
    expect(href).toMatch(/^https:\/\/doi\.org\//);
  }
  await expect(page.getByRole("link", { name: /Return in practice/ })).toHaveAttribute("href", "/practice/return");
});

test("a practice step reads in order and leads to the next one", async ({ page }) => {
  await page.goto("/practice/reflect");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1, name: "Look back, and see how far you came." })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Tomorrow" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Declare/ }).last()).toHaveAttribute("href", "/practice/declare");
  await expect(page.getByRole("link", { name: /The research behind reflecting/ })).toHaveAttribute(
    "href",
    "/practice#reflect"
  );
  await expect(page.getByRole("link", { name: "Download on the Mac App Store" })).toHaveCount(1);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("an unknown practice step is a 404", async ({ page }) => {
  const response = await page.goto("/practice/nothing");
  expect(response?.status()).toBe(404);
});

test("no page ships bracketed placeholder text", async ({ page }) => {
  for (const path of ["/", "/manifesto", "/support", "/practice", "/practice/declare", "/practice/focus", "/practice/return", "/practice/reflect"]) {
    await page.goto(path);
    const text = await page.locator("main").innerText();
    expect(text, path).not.toMatch(/\[(Draft|One|What|Placeholder|full citations)/);
  }
});

test("practice pages hold at 320 px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of ["/practice", "/practice/declare", "/practice/return"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test("the press page offers five files that exist, is unlisted and not indexed", async ({ page, request }) => {
  const response = await page.goto("/press");
  expect(response?.status()).toBe(200);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1, name: "Hesya, for the press." })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);

  const hrefs = await page.locator(".lp-assets a").evaluateAll((links) => links.map((a) => a.getAttribute("href")));
  expect(hrefs).toHaveLength(5);
  for (const href of hrefs) {
    const file = await request.get(href!);
    expect(file.status(), href!).toBe(200);
    expect((await file.body()).length, href!).toBeGreaterThan(10_000);
  }

  await expect(page.getByRole("link", { name: "Download on the Mac App Store" })).toHaveCount(1);
  await expect(page.getByRole("link", { name: "support@hesya.app" }).first()).toHaveAttribute(
    "href",
    "mailto:support@hesya.app"
  );

  await page.goto("/");
  await expect(page.locator('footer a[href="/press"]')).toHaveCount(0);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("/press");
  expect(sitemap).toContain("/practice/return");
});
