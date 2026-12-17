// robots.txt: every page may be indexed, and the sitemap is named for crawlers.
import type { MetadataRoute } from "next";
import { HOME_PATH, SITE_URL, SITEMAP_PATH } from "@/content/constants";

export const dynamic = "force-static";

export default function buildRobots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: HOME_PATH },
    sitemap: `${SITE_URL}${SITEMAP_PATH}`,
  };
}
