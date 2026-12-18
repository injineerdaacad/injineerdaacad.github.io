// Where I've worked, newest first, then my part in each area of InfinitiERP in a table.
import { BriefcaseBusiness, type LucideIcon, Rocket, School } from "lucide-react";
import { JobKind, type Locale, SectionId } from "@/content/constants";
import { LOCALIZED_CONTENT } from "@/content/locales";
import type { Messages } from "@/content/messages-en";
import type { HighlightInput } from "@/content/schema";
import { CardTable, SectionCard, ToneTile } from "./card";
import { CONTENT_ICONS } from "./content-icons";
import { findListGridClass, LIST_ITEM_CLASS } from "./list-grid";
import { findSectionIndex, PageSection, toCardId } from "./page-section";
import { Sentences } from "./sentences";
import { findCardTone, findChartTone } from "./tones";

const JOB_ICONS: Record<JobKind, LucideIcon> = {
  [JobKind.founder]: Rocket,
  [JobKind.employee]: BriefcaseBusiness,
  [JobKind.intern]: School,
};

function HighlightTable({
  highlights,
  words,
}: {
  readonly highlights: readonly HighlightInput[];
  readonly words: Messages["experience"];
}) {
  const columns = [
    { key: "area", label: words.areaColumn, className: "w-1/4" },
    { key: "work", label: words.workColumn },
    { key: "commits", label: words.commitsColumn, className: "w-24" },
  ];

  return (
    <CardTable columns={columns} label={words.tableLabel}>
      {highlights.map((highlight, index) => (
        <tr key={highlight.name} className="group/row">
          <td>
            <div className="flex min-w-0 items-center gap-2.5">
              <ToneTile
                icon={CONTENT_ICONS[highlight.icon]}
                tone={findChartTone(index)}
                swingOn="row"
              />
              <span className="min-w-0 font-semibold break-words">{highlight.name}</span>
            </div>
          </td>

          <td className="break-words">
            <Sentences>{highlight.text}</Sentences>
          </td>

          <td className="text-end tabular-nums">{highlight.commits}</td>
        </tr>
      ))}
    </CardTable>
  );
}

export function ExperienceSection({ locale }: { readonly locale: Locale }) {
  const { profile, messages } = LOCALIZED_CONTENT[locale];
  const sectionIndex = findSectionIndex(SectionId.experience);
  const highlights = profile.experience.flatMap((job) => job.highlights);

  return (
    <PageSection id={SectionId.experience} locale={locale}>
      <ol className={findListGridClass(profile.experience.length)}>
        {profile.experience.map((job, index) => (
          <li key={job.company} className={LIST_ITEM_CLASS}>
            <SectionCard
              id={toCardId(SectionId.experience, index)}
              title={job.company}
              icon={JOB_ICONS[job.kind]}
              logo={job.logo}
              tone={findCardTone(sectionIndex + index)}
              subtitle={job.role}
              details={[job.period, job.terms]}
              description={job.summary}
              className="w-full"
            />
          </li>
        ))}
      </ol>

      {highlights.length === 0 ? null : (
        <>
          <h3 className="font-display text-lg font-semibold">{messages.experience.tableLabel}</h3>
          <HighlightTable highlights={highlights} words={messages.experience} />
        </>
      )}
    </PageSection>
  );
}
