import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.upgradefinancialgroup.com";
  const now = new Date();

  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/iul", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/term-life", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/term-life-with-living-benefits", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/whole-life", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/final-expense", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/investments/annuity", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/investments/real-estate", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/investments/education", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/credit-repair", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/get-licensed-and-contracted", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/partners", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/membership", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/form", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/iul/form", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/term-life/form", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/whole-life/form", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/credit-repair/form", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/investments/annuity/form", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/investments/education/form", priority: 0.75, changeFrequency: "monthly" as const },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
