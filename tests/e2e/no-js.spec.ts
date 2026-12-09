import { test, expect } from "@playwright/test";

/**
 * The page must still work when its script never runs (seen on an owner's
 * iPhone): nothing stuck invisible, hero video starts by itself.
 */
test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("homepage content is visible and the hero video autoplays", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    const hidden = await page.evaluate(
      () =>
        [...document.querySelectorAll("main *")].filter(
          (el) => getComputedStyle(el).opacity === "0" && !el.closest("[aria-hidden]"),
        ).length,
    );
    expect(hidden).toBe(0);
    await expect(page.locator('video[aria-label*="repair"]')).toHaveAttribute("autoplay", "");
  });
});

test.describe("script bundle fails to load", () => {
  test("brand intro gets out of the way so the page scrolls again", async ({ page }) => {
    test.setTimeout(30_000);
    await page.route("**/_next/static/chunks/**", (route) => route.abort());
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-intro", "play");
    await expect(page.locator("html")).not.toHaveAttribute("data-intro", /.*/, { timeout: 16_000 });
  });
});
