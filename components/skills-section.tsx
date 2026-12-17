// The languages, tools and services I work with, one area to a row of the table.
import { type Locale, SectionId } from "@/content/constants";
import { LOCALIZED_CONTENT } from "@/content/locales";
import { CardTable, ToneTile } from "./card";
import { CHIP_CLASS } from "./class-names";
import { CONTENT_ICONS } from "./content-icons";
import { PageSection } from "./page-section";
import { findChartTone } from "./tones";

export function SkillsSection({ locale }: { readonly locale: Locale }) {
  const { profile, messages } = LOCALIZED_CONTENT[locale];
  const columns = [
    { key: "area", label: messages.skills.areaColumn, className: "w-1/4" },
    { key: "tools", label: messages.skills.toolsColumn },
  ];

  return (
    <PageSection id={SectionId.skills} locale={locale}>
      <CardTable columns={columns} label={messages.sections[SectionId.skills].title}>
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
