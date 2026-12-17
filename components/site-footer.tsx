// The foot of the page: whose site it is, how it's built, and a link to its code.
import { FolderGit2 } from "lucide-react";
import type { Locale } from "@/content/constants";
import { LOCALIZED_CONTENT } from "@/content/locales";
import { CONTAINER_CLASS } from "./class-names";
import { LinkButton } from "./link-button";
import { findChartTone } from "./tones";

export function SiteFooter({ locale }: { readonly locale: Locale }) {
  const { profile, messages } = LOCALIZED_CONTENT[locale];
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-sunken">
      <div
        className={`${CONTAINER_CLASS} flex flex-wrap items-center justify-between gap-3 py-6 text-sm text-text-muted`}
      >
        <p className="min-w-0 break-words">
          {`${messages.footer.copyright} ${year} ${profile.person.name}. ${messages.footer.builtWith}`}
        </p>

        <LinkButton href={profile.siteSource} icon={FolderGit2} tone={findChartTone(0)}>
          {messages.footer.source}
        </LinkButton>
      </div>
    </footer>
  );
}
