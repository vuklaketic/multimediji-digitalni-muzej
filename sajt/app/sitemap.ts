import type { MetadataRoute } from "next";
import data from "@/data/exhibits.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://retroteka.vercel.app";
  const staticRoutes = ["", "/zbirka", "/hronologija", "/predlozi"].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));
  const exhibitRoutes = data.exhibits.map((exhibit) => ({
    url: `${base}/eksponat/${exhibit.slug}`,
    lastModified: new Date(),
  }));
  return [...staticRoutes, ...exhibitRoutes];
}
