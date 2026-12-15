// sitemap.xml: the site is one page, dated the day it was built.
import type { MetadataRoute } from "next";
import { HOME_PATH, SITE_URL } from "@/content/constants";

export const dynamic = "force-static";

export default function buildSitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}${HOME_PATH}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
