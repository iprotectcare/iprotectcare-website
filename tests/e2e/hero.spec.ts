import { expect, test } from "@playwright/test";

test.describe("hero video", () => {
  test("hero video is silent, looping and inline", async ({ page }) => {
    await page.goto("/");
    const video = page.locator('video[aria-label*="repair"]');
    await expect(video).toBeVisible();
    await expect(video).toHaveAttribute("src", /\/videos\/hero-repair\.mp4$/);
    await expect(video).toHaveAttribute("poster", "/videos/hero-repair-poster.jpg");
    await expect(video).toHaveAttribute("loop", "");
    await expect(video).toHaveAttribute("playsinline", "");
    expect(await video.evaluate((v: HTMLVideoElement) => v.muted)).toBe(true);
  });
});
