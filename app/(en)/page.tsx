// The home page: every section of the profile, in the order the menu lists them.
import { AboutSection } from "@/components/about-section";
import { AwardsSection } from "@/components/awards-section";
import { ContactSection } from "@/components/contact-section";
import { EducationSection } from "@/components/education-section";
import { ExperienceSection } from "@/components/experience-section";
import { KalsooniSection } from "@/components/kalsooni-section";
import { PersonJsonLd } from "@/components/person-json-ld";
import { ProjectsSection } from "@/components/projects-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkillsSection } from "@/components/skills-section";
import { CONTENT_ID } from "@/content/constants";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main id={CONTENT_ID} className="flex flex-1 flex-col gap-12 py-8 sm:gap-16 sm:py-12">
        <AboutSection />
        <KalsooniSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <AwardsSection />
        <ContactSection />
      </main>

      <SiteFooter />
      <PersonJsonLd />
    </>
  );
}
