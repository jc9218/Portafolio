import type { MetadataRoute } from "next";
import { SITE_URL, SITE_LAST_UPDATED } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(SITE_LAST_UPDATED),
      changeFrequency: "monthly",
      priority: 1.0,
    },
  ];
}
