// The page described for search engines as schema.org's ProfilePage of a Person.
import { HOME_PATH, MAILTO_SCHEME, PROFILE_PHOTO_PATH, SITE_URL } from "@/content/constants";
import { profile } from "@/content/profile";

const PERSON_ID = `${SITE_URL}${HOME_PATH}#person`;

function buildPersonJsonLd() {
  const { person, experience, skills, education, sameAs, summary, kalsooni } = profile;
  const currentEmployers = experience.filter((job) => job.isCurrent).map((job) => job.company);

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}${HOME_PATH}`,
    name: person.name,
    mainEntity: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: person.name,
      alternateName: person.alternateNames,
      image: `${SITE_URL}${PROFILE_PHOTO_PATH}`,
      jobTitle: person.role,
      knowsLanguage: person.languages.map((language) => language.code),
      description: summary,
      url: `${SITE_URL}${HOME_PATH}`,
      email: `${MAILTO_SCHEME}${person.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: person.city,
        addressCountry: person.country,
      },
      worksFor: currentEmployers.map((company) =>
        company === kalsooni.company
          ? {
              "@type": "Organization",
              name: company,
              url: kalsooni.website.isLive ? kalsooni.website.href : undefined,
              founder: { "@id": PERSON_ID },
            }
          : { "@type": "Organization", name: company },
      ),
      alumniOf: education
        .filter((study) => study.isFinished)
        .map((study) => ({ "@type": "EducationalOrganization", name: study.school })),
      knowsAbout: skills.flatMap((group) => group.items),
      sameAs,
    },
  };
}

export function PersonJsonLd() {
  // JSON.stringify leaves < as it is, which could end the script early.
  const json = JSON.stringify(buildPersonJsonLd()).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: structured data built from our own content, with < escaped
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
