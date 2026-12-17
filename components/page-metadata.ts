// Each page's title, description, language links and share card, from its locale's profile.
import type { Metadata, Viewport } from "next";
import {
  DEFAULT_LOCALE,
  LOCALE_PATHS,
  Locale,
  MANIFEST_PATH,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATHS,
  OG_IMAGE_WIDTH,
  OG_LOCALES,
  SITE_URL,
  THEME_COLOR_DARK,
  THEME_COLOR_LIGHT,
} from "@/content/constants";
import { PERSON_NAME } from "@/content/facts";
import { LOCALIZED_CONTENT } from "@/content/locales";

const LANGUAGE_LINKS = {
  [Locale.en]: LOCALE_PATHS[Locale.en],
  [Locale.so]: LOCALE_PATHS[Locale.so],
  "x-default": LOCALE_PATHS[DEFAULT_LOCALE],
};

export const PAGE_VIEWPORT: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLOR_LIGHT },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLOR_DARK },
  ],
};

export function buildPageMetadata(locale: Locale): Metadata {
  const { person, pageTitle, summary } = LOCALIZED_CONTENT[locale].profile;
  const path = LOCALE_PATHS[locale];
  const xHandle = `@${person.handle}`;
  const image = OG_IMAGE_PATHS[locale];

  return {
    metadataBase: new URL(SITE_URL),
    title: pageTitle,
    description: summary,
    applicationName: PERSON_NAME,
    authors: [{ name: PERSON_NAME, url: SITE_URL }],
    creator: PERSON_NAME,
    manifest: MANIFEST_PATH,
    alternates: { canonical: path, languages: LANGUAGE_LINKS },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, address: false, email: false },
    openGraph: {
      type: "profile",
      url: path,
      siteName: PERSON_NAME,
      title: pageTitle,
      description: summary,
      locale: OG_LOCALES[locale],
      alternateLocale: Object.values(Locale)
        .filter((other) => other !== locale)
        .map((other) => OG_LOCALES[other]),
      username: person.handle,
      images: [{ url: image, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: pageTitle }],
    },
    twitter: {
      card: "summary_large_image",
      site: xHandle,
      creator: xHandle,
      title: pageTitle,
      description: summary,
      images: [{ url: image, alt: pageTitle }],
    },
  };
}
