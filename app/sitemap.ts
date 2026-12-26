import type { MetadataRoute } from "next";
import { LAST_MODIFIED, SITE_URL, SITEMAP_PATHS } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_PATHS.map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
