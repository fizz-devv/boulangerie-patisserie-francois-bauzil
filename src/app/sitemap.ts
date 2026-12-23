import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/bakery-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/pains",
    "/viennoiseries-patisseries",
    "/boutique",
    "/mentions-legales",
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/mentions-legales" ? 0.3 : 0.8,
  }));
}
