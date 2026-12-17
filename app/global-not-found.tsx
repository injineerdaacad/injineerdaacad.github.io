// The page for an address the site doesn't have, with the way back home, in English.
import { House } from "lucide-react";
import type { Metadata } from "next";
import { CONTAINER_CLASS } from "@/components/class-names";
import { LinkButton } from "@/components/link-button";
import { RootDocument } from "@/components/root-document";
import { Sentences } from "@/components/sentences";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CONTENT_ID, DEFAULT_LOCALE, LOCALE_PATHS } from "@/content/constants";
import { LOCALIZED_CONTENT } from "@/content/locales";
import "./globals.css";

const { messages } = LOCALIZED_CONTENT[DEFAULT_LOCALE];

// Next adds the noindex tag to every 404 page itself.
export const metadata: Metadata = { title: messages.notFound.title };

export default function GlobalNotFound() {
  return (
    <RootDocument locale={DEFAULT_LOCALE}>
      <SiteHeader locale={DEFAULT_LOCALE} />

      <main id={CONTENT_ID} className={`${CONTAINER_CLASS} flex flex-1 flex-col gap-4 py-12`}>
        <h1 className="font-display text-2xl font-bold">{messages.notFound.title}</h1>

        <p className="max-w-prose break-words text-text-muted">
          <Sentences>{messages.notFound.description}</Sentences>
        </p>

        <div>
          <LinkButton href={LOCALE_PATHS[DEFAULT_LOCALE]} icon={House}>
            {messages.notFound.home}
          </LinkButton>
        </div>
      </main>

      <SiteFooter locale={DEFAULT_LOCALE} />
    </RootDocument>
  );
}
