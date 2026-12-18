// The projects anyone can read the code of: what each does, what it's built with, its links.
import { Star } from "lucide-react";
import { type Locale, SectionId } from "@/content/constants";
import { findRepoStats, toDisplayDate } from "@/content/github";
import { LOCALIZED_CONTENT } from "@/content/locales";
import type { Messages } from "@/content/messages-en";
import type { LinkInput, ProjectInput } from "@/content/schema";
import { SectionCard } from "./card";
import { CHIP_CLASS } from "./class-names";
import { CONTENT_ICONS, LINK_ICONS } from "./content-icons";
import { LinkButton } from "./link-button";
import { findListGridClass, findListItemClass } from "./list-grid";
import { findSectionIndex, PageSection, toCardId } from "./page-section";
import { findCardTone, findChartTone } from "./tones";

async function RepoMeta({
  links,
  messages,
}: {
  readonly links: readonly LinkInput[];
  readonly messages: Messages;
}) {
  const repo = await findRepoStats(links);
  if (repo === null) {
    return null;
  }

  return (
    <p className="flex flex-wrap items-center gap-x-3 text-sm font-semibold text-text-muted">
      {repo.stars === null ? null : (
        <span className="inline-flex items-center gap-1">
          <Star aria-hidden="true" className="size-4 fill-current text-accent" />
          <span className="sr-only">{messages.projects.stars}</span>
          {repo.stars}
        </span>
      )}
      <span>
        {`${messages.projects.updated} `}
        <time dateTime={repo.pushedAt.toISOString()}>{toDisplayDate(repo.pushedAt)}</time>
      </span>
    </p>
  );
}

function ProjectCard({
  project,
  index,
  messages,
}: {
  readonly project: ProjectInput;
  readonly index: number;
  readonly messages: Messages;
}) {
  return (
    <SectionCard
      id={toCardId(SectionId.projects, index)}
      title={project.name}
      icon={CONTENT_ICONS[project.icon]}
      tone={findCardTone(findSectionIndex(SectionId.projects) + index)}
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

      <div className="mt-auto flex flex-col gap-2">
        <h4 className="text-sm font-bold">{messages.projects.stack}</h4>

        <ul className="flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <li key={item} className={CHIP_CLASS}>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-2">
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

      <RepoMeta links={project.links} messages={messages} />
    </SectionCard>
  );
}

export function ProjectsSection({ locale }: { readonly locale: Locale }) {
  const { profile, messages } = LOCALIZED_CONTENT[locale];
  const mainProjects = profile.projects.filter(({ isSmall }) => !isSmall);
  const smallProjects = profile.projects.filter(({ isSmall }) => isSmall);

  return (
    <PageSection id={SectionId.projects} locale={locale}>
      <ul className={findListGridClass(mainProjects.length)}>
        {mainProjects.map((project, index) => (
          <li key={project.name} className={findListItemClass(mainProjects.length, index)}>
            <ProjectCard project={project} index={index} messages={messages} />
          </li>
        ))}
      </ul>

      <h3 className="font-display text-lg font-semibold">{messages.projects.smaller}</h3>

      <ul className={findListGridClass(smallProjects.length)}>
        {smallProjects.map((project, index) => (
          <li key={project.name} className={findListItemClass(smallProjects.length, index)}>
            <ProjectCard
              project={project}
              index={mainProjects.length + index}
              messages={messages}
            />
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
