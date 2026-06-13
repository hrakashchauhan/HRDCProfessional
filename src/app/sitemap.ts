import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { primaryNav, policyNav } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticRoutes = ["", "/about", "/contact", "/signup", "/login", ...primaryNav.map((n) => n.href), ...policyNav.map((n) => n.href)];
  const unique = Array.from(new Set(staticRoutes));
  return unique.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
