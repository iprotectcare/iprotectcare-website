import { expect, test } from "@playwright/test";

const intro = ".brand-intro";
const logo = "[data-site-logo]";

test.describe("brand intro", () => {
  test("plays on the first homepage visit, then hands over to the header logo", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(intro)).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-intro", "play");
    await expect(page.locator(logo)).toHaveCSS("opacity", "0");

    // lets the 8 s animation and the glide run out on their own
    await expect(page.locator(intro)).toHaveCount(0, { timeout: 15_000 });
    await expect(page.locator("html")).not.toHaveAttribute("data-intro", /.*/);
    await expect(page.locator(logo)).toHaveCSS("opacity", "1");
    expect(await page.locator(logo).evaluate((v: HTMLVideoElement) => v.paused)).toBe(false);
  });

  test("a click skips it", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(intro)).toBeVisible();
    await page.mouse.click(10, 10);
    await expect(page.locator(intro)).toHaveCount(0, { timeout: 3_000 });
  });

  test("only once per tab session", async ({ page }) => {
    await page.goto("/");
    await page.mouse.click(10, 10);
    await expect(page.locator(intro)).toHaveCount(0, { timeout: 3_000 });
    await page.reload();
    await expect(page.locator("html")).not.toHaveAttribute("data-intro", /.*/);
    await expect(page.getByRole("heading", { name: "Your Apple device, fixed right." })).toBeVisible();
  });

  test("never on other pages", async ({ page }) => {
    await page.goto("/about");
    await expect(page.locator("html")).not.toHaveAttribute("data-intro", /.*/);
  });

  test("never with reduced motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("html")).not.toHaveAttribute("data-intro", /.*/);
    await expect(page.locator(logo)).toHaveAttribute("poster", "/videos/logo-poster.jpg");
    await context.close();
  });
});
