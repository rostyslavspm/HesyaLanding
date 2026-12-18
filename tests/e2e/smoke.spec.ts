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
