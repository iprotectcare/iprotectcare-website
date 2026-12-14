import type { MetadataRoute } from "next";
import { business } from "@/content/business";
import { devices } from "@/content/devices";

/**
 * The sitemap is generated at build time, so "last modified" is the deploy
 * date — on this site a deploy is what changes page content.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const staticRoutes = ["", "/book", "/about", "/faq", "/contact"];
  return [
    ...staticRoutes.map((path) => ({
      url: `${business.domain}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...devices.map((d) => ({
      url: `${business.domain}/${d.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];
}
