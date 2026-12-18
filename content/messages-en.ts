// Every word the English page shows that isn't part of the profile itself.
import { SectionId } from "./constants";

export const messagesEn = {
  skipToContent: "Skip to content",
  sectionsLabel: "Sections",
  languageSwitch: { label: "Language", target: "Soomaali" },
  sections: {
    [SectionId.about]: { title: "About", description: "" },
    [SectionId.kalsooni]: {
      title: "Kalsooni",
      description: "The company I founded, and the ERP I'm building.",
    },
    [SectionId.experience]: {
      title: "Experience",
      description: "Where I've worked, newest first.",
    },
    [SectionId.projects]: {
      title: "Projects",
      description: "Things I've built, with public code. Some are live.",
    },
    [SectionId.skills]: {
      title: "Skills",
      description: "The languages, tools and services I use.",
    },
    [SectionId.education]: { title: "Education", description: "" },
    [SectionId.awards]: {
      title: "Awards",
      description: "Papers from my two internships, a scholarship and a school honour.",
    },
    [SectionId.contact]: {
      title: "Contact",
      description: "Email me, or find me on LinkedIn, GitHub and X.",
    },
  },
  about: {
    emailMe: "Email me",
    seeProjects: "See my projects",
    location: "Based in",
    languages: "Languages",
    now: "Now",
  },
  kalsooni: {
    status: "Status",
    stack: "Stack",
    website: "Website",
    launchingSoon: "Not live yet",
    visit: "Visit",
  },
  experience: {
    areaColumn: "Area",
    workColumn: "My part",
    tableLabel: "My part in each area of InfinitiERP",
    commitsColumn: "Commits",
  },
  projects: {
    stack: "Built with",
    smaller: "Smaller projects",
    updated: "Updated",
    stars: "GitHub stars",
  },
  skills: {
    areaColumn: "Area",
    toolsColumn: "Languages and tools",
  },
  footer: {
    copyright: "©",
    source: "Source code",
    builtWith: "Built with Next.js, hosted on GitHub Pages.",
  },
  notFound: {
    title: "Page not found",
    description:
      "The link may be old, or the address may have a typo. Everything is on the home page.",
    home: "Go to the home page",
  },
  theme: {
    label: "Colour theme",
    light: "Light",
    dark: "Dark",
    system: "System",
  },
};

export type Messages = typeof messagesEn;
