import { test, expect } from "./fixtures";

test.describe("reviews", () => {
  test("'Review us on Google' opens the write-a-review dialog in a new tab", async ({ page }) => {
    await page.goto("/");
    const link = page.getByTestId("review-us");
    await link.scrollIntoViewIfNeeded();
    await expect(link).toBeVisible();
    await expect(link).toHaveText(/Review us on Google/);
    await expect(link).toHaveAttribute(
      "href",
      /^https:\/\/search\.google\.com\/local\/writereview\?placeid=ChIJ/,
    );
    await expect(link).toHaveAttribute("target", "_blank");
  });
});
