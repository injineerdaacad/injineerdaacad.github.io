// The page described for search engines: the profile page, me, where I studied and work, and what I built.
import {
  AVATAR_PATH,
  LinkKind,
  LOCALE_PATHS,
  type Locale,
  MAILTO_SCHEME,
  SITE_URL,
} from "@/content/constants";
import {
  DEGREE_NAME,
  Organisation,
  PERSON_ALTERNATE_NAMES,
  PERSON_CITY,
  PERSON_COUNTRY_CODE,
  PERSON_NAME,
  SAME_AS,
  SPOKEN_LANGUAGE_CODES,
} from "@/content/facts";
import { LOCALIZED_CONTENT } from "@/content/locales";
import type { ProjectInput } from "@/content/schema";

const SITE_HOME = `${SITE_URL}/`;
const PERSON_ID = `${SITE_HOME}#person`;
const WEBSITE_ID = `${SITE_HOME}#website`;
const SNU_ID = `${SITE_HOME}#snu`;
const { kalsooni, bulaal, snu, alImra, dugsiiye } = Organisation;

const SNU = {
  "@type": "EducationalOrganization",
  "@id": SNU_ID,
  name: snu.name,
  alternateName: snu.somaliName,
  url: snu.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: PERSON_CITY,
    addressCountry: PERSON_COUNTRY_CODE,
  },
};

function toProjectNode(project: ProjectInput) {
  const live = project.links.find((link) => link.kind === LinkKind.live);
  const code = project.links.find((link) => link.kind === LinkKind.code);
  const author = { "@id": PERSON_ID };

  if (live) {
    return {
      "@type": "SoftwareApplication",
      name: project.name,
      description: project.summary,
      url: live.href,
      applicationCategory: "WebApplication",
      author,
      ...(code ? { sameAs: code.href } : {}),
    };
  }

  return {
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.summary,
    url: code?.href,
    codeRepository: code?.href,
    author,
  };
}

function buildJsonLd(locale: Locale) {
  const { profile } = LOCALIZED_CONTENT[locale];
  const { person, pageTitle, summary, skills, projects, awards } = profile;
  const pageUrl = `${SITE_URL}${LOCALE_PATHS[locale]}`;

  const kalsooniNode = {
    "@type": "Organization",
    name: kalsooni.name,
    founder: { "@id": PERSON_ID },
    ...(kalsooni.isLive ? { url: kalsooni.url } : {}),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#page`,
        url: pageUrl,
        name: pageTitle,
        description: summary,
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_HOME,
        name: PERSON_NAME,
        alternateName: PERSON_ALTERNATE_NAMES,
        inLanguage: SPOKEN_LANGUAGE_CODES,
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: PERSON_NAME,
        alternateName: PERSON_ALTERNATE_NAMES,
        image: `${SITE_URL}${AVATAR_PATH}`,
        jobTitle: person.role,
        description: summary,
        url: SITE_HOME,
        email: `${MAILTO_SCHEME}${person.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: PERSON_CITY,
          addressCountry: PERSON_COUNTRY_CODE,
        },
        knowsLanguage: SPOKEN_LANGUAGE_CODES,
        worksFor: [kalsooniNode, { "@type": "Organization", name: bulaal.name, url: bulaal.url }],
        alumniOf: [
          SNU,
          {
            "@type": "EducationalOrganization",
            name: alImra.name,
            address: {
              "@type": "PostalAddress",
              addressLocality: alImra.locality,
              addressCountry: PERSON_COUNTRY_CODE,
            },
          },
          { "@type": "EducationalOrganization", name: dugsiiye.name, url: dugsiiye.url },
        ],
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          name: DEGREE_NAME,
          credentialCategory: "degree",
          recognizedBy: { "@id": SNU_ID },
        },
        award: awards.map((award) => `${award.title}, ${award.issuer}, ${award.issueDate}`),
        knowsAbout: skills.flatMap((group) => group.items),
        sameAs: SAME_AS,
      },
      ...projects.map(toProjectNode),
    ],
  };
}

export function PersonJsonLd({ locale }: { readonly locale: Locale }) {
  // JSON.stringify leaves < as it is, which could end the script early.
  const json = JSON.stringify(buildJsonLd(locale)).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: structured data built from our own content, with < escaped
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
