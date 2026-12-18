// The introduction: who I am, my photo, what I build, and where to go from here.
import { ArrowDown, Mail } from "lucide-react";
import { type Locale, MAILTO_SCHEME, SectionId } from "@/content/constants";
import { LOCALIZED_CONTENT } from "@/content/locales";
import { CONTAINER_CLASS } from "./class-names";
import { FactList } from "./fact-list";
import { LinkButton } from "./link-button";
import { toSectionHref, toTitleId } from "./page-section";
import { ProfilePhoto } from "./profile-photo";
import { Sentences } from "./sentences";
import { findChartTone } from "./tones";

export function AboutSection({ locale }: { readonly locale: Locale }) {
  const { profile, messages } = LOCALIZED_CONTENT[locale];
  const { person, intro, now, openTo } = profile;
  const titleId = toTitleId(SectionId.about);

  const facts = [
    { key: "location", label: messages.about.location, value: `${person.city}, ${person.country}` },
    {
      key: "languages",
      label: messages.about.languages,
      value: person.languages.map((language) => (
        <span key={language.code} className="block">
          {language.label}
        </span>
      )),
    },
    {
      key: "now",
      label: messages.about.now,
      value: now.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      )),
    },
  ];

  return (
    <section
      id={SectionId.about}
      aria-labelledby={titleId}
      className={`${CONTAINER_CLASS} grid gap-6 md:grid-cols-[minmax(0,1fr)_16rem] md:items-start lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-stretch lg:gap-x-10`}
    >
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h1
            id={titleId}
            className="font-display text-3xl leading-tight font-bold break-words sm:text-4xl"
          >
            {person.name}{" "}
            <span className="whitespace-nowrap text-accent">{`(${person.alias})`}</span>
          </h1>

          <p className="text-sm text-text-muted">
            {person.otherLanguageName.label}{" "}
            <span lang={person.otherLanguageName.code} className="font-semibold">
              {person.otherLanguageName.name}
            </span>
          </p>

          <p className="font-display text-lg font-semibold">{person.role}</p>
        </div>

        {intro.map((paragraph) => (
          <p key={paragraph} className="text-base break-words">
            <Sentences>{paragraph}</Sentences>
          </p>
        ))}

        <p className="break-words text-text-muted">{openTo}</p>

        <div className="flex flex-wrap gap-2">
          <LinkButton href={`${MAILTO_SCHEME}${person.email}`} icon={Mail}>
            {messages.about.emailMe}
          </LinkButton>

          <LinkButton
            href={toSectionHref(locale, SectionId.projects)}
            icon={ArrowDown}
            tone={findChartTone(1)}
          >
            {messages.about.seeProjects}
          </LinkButton>
        </div>
      </div>

      <ProfilePhoto alt={person.name} />

      <div className="min-w-0 md:col-span-2">
        <FactList facts={facts} isFramed />
      </div>
    </section>
  );
}
