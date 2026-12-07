import { test as base, expect } from "@playwright/test";

/**
 * Every page starts with the homepage brand intro already "seen" this
 * session, so tests land straight on the content. tests/e2e/intro.spec.ts
 * imports @playwright/test directly to exercise the intro itself.
 */
export const test = base.extend({
  // (`provide` is Playwright's fixture callback, usually named `use`; renamed
  // so the React hooks lint rule doesn't mistake it for React's `use`.)
  page: async ({ page }, provide) => {
    await page.addInitScript(() => sessionStorage.setItem("introSeen", "1"));
    await provide(page);
  },
});

export { expect };
