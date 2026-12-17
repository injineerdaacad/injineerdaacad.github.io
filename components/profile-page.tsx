// The whole profile in one language: every section, in the order the menu lists them.
import { CONTENT_ID, type Locale } from "@/content/constants";
import { AboutSection } from "./about-section";
import { AwardsSection } from "./awards-section";
import { ContactSection } from "./contact-section";
import { EducationSection } from "./education-section";
import { ExperienceSection } from "./experience-section";
import { KalsooniSection } from "./kalsooni-section";
import { PersonJsonLd } from "./person-json-ld";
import { ProjectsSection } from "./projects-section";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { SkillsSection } from "./skills-section";

export function ProfilePage({ locale }: { readonly locale: Locale }) {
  return (
    <>
      <SiteHeader locale={locale} />

      <main id={CONTENT_ID} className="flex flex-1 flex-col gap-12 py-8 sm:gap-16 sm:py-12">
        <AboutSection locale={locale} />
        <KalsooniSection locale={locale} />
        <ExperienceSection locale={locale} />
        <ProjectsSection locale={locale} />
        <SkillsSection locale={locale} />
        <EducationSection locale={locale} />
        <AwardsSection locale={locale} />
        <ContactSection locale={locale} />
      </main>

      <SiteFooter locale={locale} />
      <PersonJsonLd locale={locale} />
    </>
  );
}
