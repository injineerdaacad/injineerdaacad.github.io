// The places to reach me, each a card that opens it.
import {
  AtSign,
  BriefcaseBusiness,
  FolderGit2,
  Inbox,
  type LucideIcon,
  Mail,
  Mails,
} from "lucide-react";
import { ContactKind, type Locale, SectionId } from "@/content/constants";
import { LOCALIZED_CONTENT } from "@/content/locales";
import { ToneTile } from "./card";
import { buildClasses, CARD_CLASS, FOCUS_RING } from "./class-names";
import { findListGridClass, findListItemClass } from "./list-grid";
import { findSectionIndex, PageSection } from "./page-section";
import { findCardTone } from "./tones";

const CONTACT_ICONS: Record<ContactKind, LucideIcon> = {
  [ContactKind.email]: Mail,
  [ContactKind.siteEmail]: Mails,
  [ContactKind.linkedIn]: BriefcaseBusiness,
  [ContactKind.gitHub]: FolderGit2,
  [ContactKind.x]: AtSign,
  [ContactKind.kalsooniEmail]: Inbox,
};

export function ContactSection({ locale }: { readonly locale: Locale }) {
  const { profile } = LOCALIZED_CONTENT[locale];
  const sectionIndex = findSectionIndex(SectionId.contact);

  return (
    <PageSection id={SectionId.contact} locale={locale}>
      <p className="max-w-prose break-words">{profile.openTo}</p>

      <ul className={findListGridClass(profile.contacts.length)}>
        {profile.contacts.map((contact, index) => {
          const tone = findCardTone(sectionIndex + index);

          return (
            <li key={contact.kind} className={findListItemClass(profile.contacts.length, index)}>
              <a
                href={contact.href}
                className={buildClasses(
                  "group/link flex w-full min-w-0 items-center gap-3 p-4",
                  CARD_CLASS,
                  tone.toneClass,
                  FOCUS_RING,
                )}
              >
                <ToneTile icon={CONTACT_ICONS[contact.kind]} tone={tone} swingOn="link" />

                <span className="flex min-w-0 flex-col">
                  <span className="text-sm text-text-muted">{contact.label}</span>
                  <span className="font-semibold [overflow-wrap:anywhere]">{contact.value}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </PageSection>
  );
}
