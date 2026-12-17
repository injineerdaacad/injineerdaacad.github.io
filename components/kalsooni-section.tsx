// Kalsooni: what the ERP is, where it stands, and what it's being built with.
import { Building2, Globe } from "lucide-react";
import { type Locale, SectionId } from "@/content/constants";
import { LOCALIZED_CONTENT } from "@/content/locales";
import { SectionCard } from "./card";
import { CHIP_CLASS } from "./class-names";
import { FactList } from "./fact-list";
import { LinkButton } from "./link-button";
import { findSectionIndex, PageSection, toCardId } from "./page-section";
import { Sentences } from "./sentences";
import { StatusBadge } from "./status-badge";
import { findCardTone } from "./tones";

export function KalsooniSection({ locale }: { readonly locale: Locale }) {
  const { profile, messages } = LOCALIZED_CONTENT[locale];
  const { kalsooni } = profile;
  const { website } = kalsooni;

  const facts = [
    ...kalsooni.facts.map((fact) => ({ key: fact.label, label: fact.label, value: fact.value })),
    {
      key: messages.kalsooni.status,
      label: messages.kalsooni.status,
      value: <StatusBadge>{kalsooni.status}</StatusBadge>,
    },
    {
      key: messages.kalsooni.website,
      label: messages.kalsooni.website,
      value: (
        <>
          <span className="block">{website.label}</span>
          {website.isLive ? null : (
            <span className="block text-sm font-normal text-text-muted">
              {messages.kalsooni.launchingSoon}
            </span>
          )}
        </>
      ),
    },
  ];

  return (
    <PageSection id={SectionId.kalsooni} locale={locale}>
      <SectionCard
        id={toCardId(SectionId.kalsooni, 0)}
        title={kalsooni.company}
        icon={Building2}
        tone={findCardTone(findSectionIndex(SectionId.kalsooni))}
        meta={
          <p className="text-sm font-semibold text-text-muted">{`${kalsooni.role} · ${kalsooni.period}`}</p>
        }
      >
        <p className="text-base break-words">
          <Sentences>{kalsooni.about}</Sentences>
        </p>

        <FactList facts={facts} />

        <p className="break-words">
          <Sentences>{kalsooni.progress}</Sentences>
        </p>

        <div className="flex flex-col gap-2">
          <h4 className="text-sm font-bold">{messages.kalsooni.stack}</h4>

          <ul className="flex flex-wrap gap-1.5">
            {kalsooni.stack.map((item) => (
              <li key={item} className={CHIP_CLASS}>
                {item}
              </li>
            ))}
          </ul>

          <p className="text-sm break-words text-text-muted">
            <Sentences>{kalsooni.stackNote}</Sentences>
          </p>
        </div>

        {website.isLive ? (
          <div className="flex flex-wrap gap-2">
            <LinkButton href={website.href} icon={Globe}>
              {`${messages.kalsooni.visit} ${website.label}`}
            </LinkButton>
          </div>
        ) : null}
      </SectionCard>
    </PageSection>
  );
}
