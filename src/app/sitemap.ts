import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/events", "/construction", "/tech", "/gallery", "/about", "/tenders", "/contact"];
  return pages.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : path.split("/").length === 2 && ["/events", "/construction", "/tech"].includes(path) ? 0.9 : 0.7,
  }));
}
