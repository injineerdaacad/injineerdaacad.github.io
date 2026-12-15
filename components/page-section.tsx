// One section of the page: its anchor, its title beside a coloured tile, and its description.
import {
  Award,
  BriefcaseBusiness,
  Building2,
  FolderGit2,
  GraduationCap,
  type LucideIcon,
  Mail,
  UserRound,
  Wrench,
} from "lucide-react";
import type { ReactNode } from "react";
import { SECTION_ORDER, SectionId } from "@/content/constants";
import { messages } from "@/content/messages";
import { ToneTile } from "./card";
import { CONTAINER_CLASS } from "./class-names";
import { Sentences } from "./sentences";
import { findChartTone } from "./tones";

export const SECTION_ICONS: Record<SectionId, LucideIcon> = {
  [SectionId.about]: UserRound,
  [SectionId.kalsooni]: Building2,
  [SectionId.experience]: BriefcaseBusiness,
  [SectionId.projects]: FolderGit2,
  [SectionId.skills]: Wrench,
  [SectionId.education]: GraduationCap,
  [SectionId.awards]: Award,
  [SectionId.contact]: Mail,
};

export function findSectionIndex(id: SectionId): number {
  return SECTION_ORDER.indexOf(id);
}

export function toTitleId(id: SectionId): string {
  return `${id}-title`;
}

export function toCardId(id: SectionId, index: number): string {
  return `${id}-${index}`;
}

export function toSectionHref(id: SectionId): string {
  return `/#${id}`;
}

export function PageSection({
  id,
  children,
}: {
  readonly id: SectionId;
  readonly children: ReactNode;
}) {
  const { title, description } = messages.sections[id];
  const titleId = toTitleId(id);

  return (
    <section id={id} aria-labelledby={titleId} className={`${CONTAINER_CLASS} flex flex-col gap-5`}>
      <div className="group/heading flex min-w-0 items-start gap-3">
        <ToneTile
          icon={SECTION_ICONS[id]}
          tone={findChartTone(findSectionIndex(id))}
          size="large"
          swingOn="heading"
        />

        <div className="flex min-w-0 flex-col gap-1">
          <h2 id={titleId} className="font-display text-2xl leading-tight font-bold break-words">
            {title}
          </h2>

          {description === "" ? null : (
            <p className="break-words text-text-muted">
              <Sentences>{description}</Sentences>
            </p>
          )}
        </div>
      </div>

      {children}
    </section>
  );
}
