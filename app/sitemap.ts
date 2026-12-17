// sitemap.xml: the English and Somali pages, each naming the other, dated the day they were built.
import type { MetadataRoute } from "next";
import { LOCALE_PATHS, Locale, SITE_URL } from "@/content/constants";

const LANGUAGE_URLS = {
  [Locale.en]: `${SITE_URL}${LOCALE_PATHS[Locale.en]}`,
  [Locale.so]: `${SITE_URL}${LOCALE_PATHS[Locale.so]}`,
};

export const dynamic = "force-static";

export default function buildSitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return Object.values(Locale).map((locale) => ({
    url: LANGUAGE_URLS[locale],
    lastModified,
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages: LANGUAGE_URLS },
  }));
}
