// The page for an address the site doesn't have, with the way back home.
import { House } from "lucide-react";
import type { Metadata } from "next";
import { CONTAINER_CLASS } from "@/components/class-names";
import { LinkButton } from "@/components/link-button";
import { Sentences } from "@/components/sentences";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CONTENT_ID, HOME_PATH } from "@/content/constants";
import { messages } from "@/content/messages";

export const metadata: Metadata = {
  title: messages.notFound.title,
  robots: { index: false, follow: true },
};

export default function NotFoundPage() {
  return (
    <>
      <SiteHeader />

      <main id={CONTENT_ID} className={`${CONTAINER_CLASS} flex flex-1 flex-col gap-4 py-12`}>
        <h1 className="font-display text-2xl font-bold">{messages.notFound.title}</h1>

        <p className="max-w-prose break-words text-text-muted">
          <Sentences>{messages.notFound.description}</Sentences>
        </p>

        <div>
          <LinkButton href={HOME_PATH} icon={House}>
            {messages.notFound.home}
          </LinkButton>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
