// The programme I'm finishing, my degree and my school, newest first and side by side.
import { type Locale, SectionId } from "@/content/constants";
import { LOCALIZED_CONTENT } from "@/content/locales";
import { SectionCard } from "./card";
import { CONTENT_ICONS } from "./content-icons";
import { findListGridClass, LIST_ITEM_CLASS } from "./list-grid";
import { findSectionIndex, PageSection, toCardId } from "./page-section";
import { Sentences } from "./sentences";
import { findCardTone } from "./tones";

export function EducationSection({ locale }: { readonly locale: Locale }) {
  const { profile } = LOCALIZED_CONTENT[locale];
  const sectionIndex = findSectionIndex(SectionId.education);

  return (
    <PageSection id={SectionId.education} locale={locale}>
      <ul className={findListGridClass(profile.education.length)}>
        {profile.education.map((study, index) => (
          <li key={study.title} className={LIST_ITEM_CLASS}>
            <SectionCard
              id={toCardId(SectionId.education, index)}
              title={study.title}
              icon={CONTENT_ICONS[study.icon]}
              logo={study.logo}
              tone={findCardTone(sectionIndex + index)}
              className="w-full"
              subtitle={study.school}
              details={[study.details, study.period]}
            >
              <p className="break-words">
                <Sentences>{study.notes}</Sentences>
              </p>
            </SectionCard>
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
