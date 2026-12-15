// Where I've worked, newest first, with the products I built at Taskplete in a table.
import { BriefcaseBusiness, type LucideIcon, Rocket, School } from "lucide-react";
import { JobKind, SectionId } from "@/content/constants";
import { messages } from "@/content/messages";
import { profile } from "@/content/profile";
import type { HighlightInput, JobInput } from "@/content/schema";
import { CardTable, SectionCard, ToneTile } from "./card";
import { CONTENT_ICONS } from "./content-icons";
import { findSectionIndex, PageSection, toCardId } from "./page-section";
import { Sentences } from "./sentences";
import { findCardTone, findChartTone } from "./tones";

const JOB_ICONS: Record<JobKind, LucideIcon> = {
  [JobKind.founder]: Rocket,
  [JobKind.employee]: BriefcaseBusiness,
  [JobKind.intern]: School,
};

const HIGHLIGHT_COLUMNS = [
  { key: "area", label: messages.experience.areaColumn, className: "w-1/3" },
  { key: "work", label: messages.experience.workColumn },
];

function JobMeta({ job }: { readonly job: JobInput }) {
  return (
    <div className="flex flex-col text-sm">
      <span className="font-bold break-words">{job.role}</span>
      <span className="break-words text-text-muted">{`${job.period} · ${job.terms}`}</span>
    </div>
  );
}

function HighlightTable({ highlights }: { readonly highlights: readonly HighlightInput[] }) {
  return (
    <CardTable columns={HIGHLIGHT_COLUMNS} label={messages.experience.tableLabel}>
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
        </tr>
      ))}
    </CardTable>
  );
}

export function ExperienceSection() {
  const sectionIndex = findSectionIndex(SectionId.experience);

  return (
    <PageSection id={SectionId.experience}>
      <ol className="flex flex-col gap-4">
        {profile.experience.map((job, index) => (
          <li key={job.company}>
            <SectionCard
              id={toCardId(SectionId.experience, index)}
              title={job.company}
              icon={JOB_ICONS[job.kind]}
              logo={job.logo}
              tone={findCardTone(sectionIndex + index)}
              meta={<JobMeta job={job} />}
            >
              <p className="break-words">
                <Sentences>{job.summary}</Sentences>
              </p>

              {job.highlights.length === 0 ? null : <HighlightTable highlights={job.highlights} />}
            </SectionCard>
          </li>
        ))}
      </ol>
    </PageSection>
  );
}
