import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/paths";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/programs", "/nutrition", "/register", "/portal-demo"];
  return routes.map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route}/`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}