import type { MetadataRoute } from "next";
import { legalSlugs, pages, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pages).map((page) => {
    const legal = legalSlugs.includes(page.slug);
    return { url: new URL(page.path, siteUrl).toString(), changeFrequency: legal ? "yearly" : "monthly", priority: page.slug === "home" ? 1 : legal ? 0.3 : 0.8 };
  });
}
