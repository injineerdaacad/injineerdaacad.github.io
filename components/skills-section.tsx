// The languages, tools and services I work with, one area to a row of the table.
import { SectionId } from "@/content/constants";
import { messages } from "@/content/messages";
import { profile } from "@/content/profile";
import { CardTable, ToneTile } from "./card";
import { CHIP_CLASS } from "./class-names";
import { CONTENT_ICONS } from "./content-icons";
import { PageSection } from "./page-section";
import { findChartTone } from "./tones";

const SKILL_COLUMNS = [
  { key: "area", label: messages.skills.areaColumn, className: "w-1/4" },
  { key: "tools", label: messages.skills.toolsColumn },
];

export function SkillsSection() {
  return (
    <PageSection id={SectionId.skills}>
      <CardTable columns={SKILL_COLUMNS} label={messages.sections[SectionId.skills].title}>
        {profile.skills.map((group, index) => (
          <tr key={group.name} className="group/row">
            <td>
              <div className="flex min-w-0 items-center gap-2.5">
                <ToneTile
                  icon={CONTENT_ICONS[group.icon]}
                  tone={findChartTone(index)}
                  swingOn="row"
                />
                <span className="min-w-0 font-semibold break-words">{group.name}</span>
              </div>
            </td>

            <td>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item} className={CHIP_CLASS}>
                    {item}
                  </li>
                ))}
              </ul>
            </td>
          </tr>
        ))}
      </CardTable>
    </PageSection>
  );
}
