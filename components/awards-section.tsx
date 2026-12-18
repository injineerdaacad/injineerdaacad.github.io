// My scholarship, internship certificate and school honour, named here and never published.
import { type Locale, SectionId } from "@/content/constants";
import { LOCALIZED_CONTENT } from "@/content/locales";
import { SectionCard } from "./card";
import { CONTENT_ICONS } from "./content-icons";
import { findListGridClass, findListItemClass } from "./list-grid";
import { findSectionIndex, PageSection, toCardId } from "./page-section";
import { Sentences } from "./sentences";
import { findCardTone } from "./tones";

export function AwardsSection({ locale }: { readonly locale: Locale }) {
  const { profile } = LOCALIZED_CONTENT[locale];
  const sectionIndex = findSectionIndex(SectionId.awards);

  return (
    <PageSection id={SectionId.awards} locale={locale}>
      <ul className={findListGridClass(profile.awards.length)}>
        {profile.awards.map((award, index) => (
          <li key={award.title} className={findListItemClass(profile.awards.length, index)}>
            <SectionCard
              id={toCardId(SectionId.awards, index)}
              title={award.title}
              icon={CONTENT_ICONS[award.icon]}
              logo={award.logo}
              tone={findCardTone(sectionIndex + index)}
              className="w-full"
              meta={
                <div className="flex flex-col text-sm">
                  <span className="font-bold break-words">{award.issuer}</span>
                  <span className="text-text-muted">{award.issueDate}</span>
                </div>
              }
            >
              <p className="break-words">
                <Sentences>{award.notes}</Sentences>
              </p>
            </SectionCard>
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
