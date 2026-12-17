// The projects anyone can read the code of: what each does, what it's built with, its links.
import { type Locale, SectionId } from "@/content/constants";
import { LOCALIZED_CONTENT } from "@/content/locales";
import { SectionCard } from "./card";
import { CHIP_CLASS } from "./class-names";
import { CONTENT_ICONS, LINK_ICONS } from "./content-icons";
import { LinkButton } from "./link-button";
import { findSectionIndex, PageSection, toCardId } from "./page-section";
import { findCardTone, findChartTone } from "./tones";

export function ProjectsSection({ locale }: { readonly locale: Locale }) {
  const { profile, messages } = LOCALIZED_CONTENT[locale];
  const sectionIndex = findSectionIndex(SectionId.projects);

  return (
    <PageSection id={SectionId.projects} locale={locale}>
      <ul className="grid gap-4 md:grid-cols-2">
        {profile.projects.map((project, index) => (
          <li key={project.name} className="flex min-w-0">
            <SectionCard
              id={toCardId(SectionId.projects, index)}
              title={project.name}
              icon={CONTENT_ICONS[project.icon]}
              tone={findCardTone(sectionIndex + index)}
              description={project.summary}
              className="w-full"
            >
              <ul className="flex list-disc flex-col gap-1.5 ps-5 marker:text-(--tone)">
                {project.points.map((point) => (
                  <li key={point} className="break-words">
                    {point}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-2">
                <h4 className="text-sm font-bold">{messages.projects.stack}</h4>

                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <li key={item} className={CHIP_CLASS}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto flex flex-wrap gap-2">
                {project.links.map((link, linkIndex) => (
                  <LinkButton
                    key={link.href}
                    href={link.href}
                    icon={LINK_ICONS[link.kind]}
                    tone={findChartTone(linkIndex)}
                  >
                    {link.label}
                  </LinkButton>
                ))}
              </div>
            </SectionCard>
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
