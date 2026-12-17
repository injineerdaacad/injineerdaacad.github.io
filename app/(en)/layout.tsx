// The English page's root layout: lang="en", its metadata and the shared document.
import type { ReactNode } from "react";
import { buildPageMetadata, PAGE_VIEWPORT } from "@/components/page-metadata";
import { RootDocument } from "@/components/root-document";
import { Locale } from "@/content/constants";
import "../globals.css";

export const metadata = buildPageMetadata(Locale.en);
export const viewport = PAGE_VIEWPORT;

export default function EnglishLayout({ children }: { readonly children: ReactNode }) {
  return <RootDocument locale={Locale.en}>{children}</RootDocument>;
}
