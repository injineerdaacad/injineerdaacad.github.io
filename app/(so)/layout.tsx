// The Somali page's root layout: lang="so", its metadata and the shared document.
import type { ReactNode } from "react";
import { buildPageMetadata, PAGE_VIEWPORT } from "@/components/page-metadata";
import { RootDocument } from "@/components/root-document";
import { Locale } from "@/content/constants";
import "../globals.css";

export const metadata = buildPageMetadata(Locale.so);
export const viewport = PAGE_VIEWPORT;

export default function SomaliLayout({ children }: { readonly children: ReactNode }) {
  return <RootDocument locale={Locale.so}>{children}</RootDocument>;
}
