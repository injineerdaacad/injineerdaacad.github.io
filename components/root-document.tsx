// The html and body every page shares: its language, the brand fonts and the theme script.
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import type { Locale } from "@/content/constants";
import { THEME_SCRIPT } from "./theme";

const sansFont = Inter({ subsets: ["latin"], variable: "--font-brand-sans", display: "swap" });

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-brand-display",
  display: "swap",
});

export function RootDocument({
  locale,
  children,
}: {
  readonly locale: Locale;
  readonly children: ReactNode;
}) {
  return (
    <html
      lang={locale}
      className={`${sansFont.variable} ${displayFont.variable}`}
      suppressHydrationWarning
    >
      {/* biome-ignore lint/style/noHeadElement: next/head is for the pages router; a root layout writes <head> itself */}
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
