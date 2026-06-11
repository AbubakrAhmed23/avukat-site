import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { practiceAreas } from "@/lib/content";
import { getAllArticles } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.domain;
  const staticRoutes = [
    "",
    "/hakkimizda",
    "/calisma-alanlari",
    "/makaleler",
    "/iletisim",
    "/kvkk",
    "/cerez-politikasi",
  ].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const areaRoutes = practiceAreas.map((a) => ({
    url: `${base}/calisma-alanlari/${a.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const articleRoutes = getAllArticles().map((a) => ({
    url: `${base}/makaleler/${a.slug}`,
    lastModified: a.date || undefined,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...areaRoutes, ...articleRoutes];
}
