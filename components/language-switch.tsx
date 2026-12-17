// The link to the same page in the other language, named in that language.
import { Languages } from "lucide-react";
import { LOCALE_PATHS, Locale } from "@/content/constants";
import { LOCALIZED_CONTENT } from "@/content/locales";
import { buildClasses, SEGMENT_CLASS, SEGMENTED_CLASS } from "./class-names";
import { findChartTone } from "./tones";

// The third colour, so it never matches the theme switch's first segment beside it.
const LANGUAGE_TONE_INDEX = 2;

export function LanguageSwitch({ locale }: { readonly locale: Locale }) {
  const target = locale === Locale.en ? Locale.so : Locale.en;
  const { languageSwitch } = LOCALIZED_CONTENT[locale].messages;

  return (
    <nav aria-label={languageSwitch.label} className={SEGMENTED_CLASS}>
      <a
        href={LOCALE_PATHS[target]}
        hrefLang={target}
        lang={target}
        className={buildClasses(SEGMENT_CLASS, findChartTone(LANGUAGE_TONE_INDEX).toneClass)}
      >
        <Languages aria-hidden="true" />
        {languageSwitch.target}
      </a>
    </nav>
  );
}
