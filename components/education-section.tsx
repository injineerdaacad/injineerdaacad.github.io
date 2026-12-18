// My degree, the programme I'm finishing and my secondary school, side by side.
import { type Locale, SectionId } from "@/content/constants";
import { LOCALIZED_CONTENT } from "@/content/locales";
import { SectionCard } from "./card";
import { CHIP_CLASS } from "./class-names";
import { CONTENT_ICONS } from "./content-icons";
import { findListGridClass, findListItemClass } from "./list-grid";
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
          <li key={study.title} className={findListItemClass(profile.education.length, index)}>
            <SectionCard
              id={toCardId(SectionId.education, index)}
              title={study.title}
              icon={CONTENT_ICONS[study.icon]}
              logo={study.logo}
              tone={findCardTone(sectionIndex + index)}
              className="w-full"
              meta={
                <div className="flex flex-col text-sm">
                  <span className="font-bold break-words">{study.school}</span>
                  {study.details === "" ? null : (
                    <span className="break-words text-text-muted">{study.details}</span>
                  )}
                  <span className="text-text-muted">{study.period}</span>
                </div>
              }
            >
              {study.notes === "" ? null : (
                <p className="break-words">
                  <Sentences>{study.notes}</Sentences>
                </p>
              )}

              {study.topics.length === 0 ? null : (
                <ul className="flex flex-wrap gap-1.5">
                  {study.topics.map((topic) => (
                    <li key={topic} className={CHIP_CLASS}>
                      {topic}
                    </li>
                  ))}
                </ul>
              )}
            </SectionCard>
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
