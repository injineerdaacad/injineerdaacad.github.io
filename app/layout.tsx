// The root layout: brand fonts, metadata, and the theme script that runs before the first paint.
import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { THEME_SCRIPT } from "@/components/theme";
import {
  HOME_PATH,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  OG_LOCALE,
  SITE_LOCALE,
  SITE_URL,
  THEME_COLOR_DARK,
  THEME_COLOR_LIGHT,
} from "@/content/constants";
import { profile } from "@/content/profile";
import "./globals.css";

const sansFont = Inter({ subsets: ["latin"], variable: "--font-brand-sans", display: "swap" });

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-brand-display",
  display: "swap",
});

const { person, summary } = profile;
const title = `${person.name} (${person.alias}) · ${person.role}`;
const xHandle = `@${person.handle}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description: summary,
  applicationName: person.name,
  authors: [{ name: person.name, url: SITE_URL }],
  creator: person.name,
  alternates: { canonical: HOME_PATH },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: "profile",
    url: HOME_PATH,
    siteName: person.name,
    title,
    description: summary,
    locale: OG_LOCALE,
    firstName: person.givenName,
    lastName: person.familyName,
    username: person.handle,
    images: [{ url: OG_IMAGE_PATH, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    site: xHandle,
    creator: xHandle,
    title,
    description: summary,
    images: [{ url: OG_IMAGE_PATH, alt: title }],
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLOR_LIGHT },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLOR_DARK },
  ],
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html
      lang={SITE_LOCALE}
      className={`${sansFont.variable} ${displayFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: THEME_SCRIPT is a constant and has to run before the first paint */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>

      <body className="flex min-h-dvh flex-col bg-bg font-sans text-text antialiased">
        {children}
      </body>
    </html>
  );
}
