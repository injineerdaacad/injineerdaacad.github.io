// My scholarship, internship certificate and school honour, named here and never published.
import { SectionId } from "@/content/constants";
import { profile } from "@/content/profile";
import { SectionCard } from "./card";
import { CONTENT_ICONS } from "./content-icons";
import { findSectionIndex, PageSection, toCardId } from "./page-section";
import { Sentences } from "./sentences";
import { findCardTone } from "./tones";

export function AwardsSection() {
  const sectionIndex = findSectionIndex(SectionId.awards);

  return (
    <PageSection id={SectionId.awards}>
      <ul className="grid gap-4 md:grid-cols-2">
        {profile.awards.map((award, index) => (
          <li key={award.title} className="flex min-w-0">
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
