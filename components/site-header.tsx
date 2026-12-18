// The top bar in the brand colour: my logo and name, the menu of sections, the language and theme switches.
import { CONTENT_ID, LOCALE_PATHS, type Locale, SECTION_ORDER } from "@/content/constants";
import { LOCALIZED_CONTENT } from "@/content/locales";
import { buildClasses, CONTAINER_CLASS, FOCUS_RING, SEGMENT_CLASS } from "./class-names";
import { LanguageSwitch } from "./language-switch";
import { SECTION_ICONS, toSectionHref } from "./page-section";
import { SiteMark } from "./site-mark";
import { ThemeSwitch } from "./theme-switch";
import { findChartTone } from "./tones";

// The Somali titles are long, so on a laptop the links pad less to keep all eight on one row.
const MENU_LINK_CLASS = "lg:gap-1 lg:px-1.5";

export function SiteHeader({ locale }: { readonly locale: Locale }) {
  const { profile, messages } = LOCALIZED_CONTENT[locale];

  return (
    <header className="on-brand z-10 md:sticky md:top-0">
      <div className={`${CONTAINER_CLASS} flex flex-col gap-2 py-3`}>
        <a
          href={`#${CONTENT_ID}`}
          className={buildClasses(
            "sr-only rounded-md bg-surface px-3 py-2 font-semibold focus:not-sr-only focus:self-start",
            FOCUS_RING,
          )}
        >
          {messages.skipToContent}
        </a>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <a
            href={LOCALE_PATHS[locale]}
            className={buildClasses("flex min-w-0 items-center gap-3 rounded-sm", FOCUS_RING)}
          >
            <SiteMark />
            <span className="flex min-w-0 flex-col">
              <span className="font-display text-lg leading-tight font-bold break-words">
                {profile.person.name}
              </span>
              <span className="text-sm font-semibold">{profile.person.alias}</span>
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-2">
            <LanguageSwitch locale={locale} />
            <ThemeSwitch labels={messages.theme} />
          </div>
        </div>

        <nav
          aria-label={messages.sectionsLabel}
          className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0"
        >
          <ul className="flex w-max gap-1.5 py-1 sm:w-auto sm:flex-wrap lg:flex-nowrap lg:gap-1">
            {SECTION_ORDER.map((id, index) => {
              const Icon = SECTION_ICONS[id];

              return (
                <li key={id}>
                  <a
                    href={toSectionHref(locale, id)}
                    className={buildClasses(
                      SEGMENT_CLASS,
                      MENU_LINK_CLASS,
                      findChartTone(index).toneClass,
                    )}
                  >
                    <Icon aria-hidden="true" />
                    {messages.sections[id].title}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
