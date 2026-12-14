import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { localBusinessJsonLd } from "@/lib/jsonld";
import { business } from "@/content/business";

describe("sitemap", () => {
  it("gives every page a last-modified date", () => {
    const entries = sitemap();
    expect(entries.length).toBeGreaterThan(5);
    for (const e of entries) {
      expect(e.url.startsWith("https://www.iprotectcare.com")).toBe(true);
      expect(e.lastModified).toBeInstanceOf(Date);
    }
  });
});

describe("LocalBusiness structured data", () => {
  it("links to the exact Google Maps listing via the Place ID", () => {
    const ld = localBusinessJsonLd();
    expect(ld.hasMap).toBe(`https://www.google.com/maps/place/?q=place_id:${business.googlePlaceId}`);
    expect(ld["@id"]).toBe(`${business.domain}/#business`);
  });
});
