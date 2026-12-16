import { test, expect } from "@playwright/test";

/**
 * Thin smoke suite. Not visual regression — it covers the stateful logic of
 * the landing: the top bar's tone, the receding place and Reduce Motion.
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

  await page.locator("#where-title").scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(place).toHaveAttribute("data-receded", "true");
  // The page ends here for now, so the bar is still over the dimmed Mark.
  await expect(bar).toHaveAttribute("data-tone", "dimmed");
  await expect(sectionLinks).toHaveCSS("opacity", "1");

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(place).toHaveAttribute("data-receded", "false");
  await expect(bar).toHaveAttribute("data-tone", "photo");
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
  await page.goto("/");
  const overflow = await page.evaluate(() => {
    const wide = Array.from(document.querySelectorAll(".landing main *, .lp-bar a"))
      .filter((element) => !element.closest(".lp-place-layer, .e-mark"))
      .filter((element) => {
        const { left, right } = element.getBoundingClientRect();
        return right > window.innerWidth + 0.5 || left < -0.5;
      });
    return wide.map((element) => element.className.toString());
  });
  expect(overflow).toEqual([]);
});
