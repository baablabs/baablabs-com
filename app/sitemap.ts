import type { MetadataRoute } from "next";

const BASE = "https://baablabs.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { path: "/",                  priority: 1.0, changeFrequency: "weekly" },
    { path: "/nextbench",         priority: 0.9, changeFrequency: "weekly" },
    { path: "/models",            priority: 0.8, changeFrequency: "monthly" },
    { path: "/models/baab-next",  priority: 0.9, changeFrequency: "weekly" },
    { path: "/play",              priority: 0.8, changeFrequency: "weekly" },
    { path: "/about",             priority: 0.7, changeFrequency: "monthly" },
    { path: "/privacy",           priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms",             priority: 0.3, changeFrequency: "yearly" },
    { path: "/cookies",           priority: 0.3, changeFrequency: "yearly" },
  ];

  return routes.map((r) => ({
    url: `${BASE}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
