// Every word the English page shows that isn't part of the profile itself.
import { SectionId } from "./constants";

export const messagesEn = {
  skipToContent: "Skip to the content",
  sectionsLabel: "Sections",
  languageSwitch: { label: "Language", target: "Soomaali" },
  sections: {
    [SectionId.about]: { title: "About", description: "" },
    [SectionId.kalsooni]: {
      title: "Kalsooni",
      description: "The company I founded, and the ERP it's building.",
    },
    [SectionId.experience]: {
      title: "Experience",
      description: "Where I've worked, newest first.",
    },
    [SectionId.projects]: {
      title: "Projects",
      description: "Things I've built that you can read the code of. Some are live.",
    },
    [SectionId.skills]: {
      title: "Skills",
      description: "The languages, tools and services I work with.",
    },
    [SectionId.education]: { title: "Education", description: "" },
    [SectionId.awards]: {
      title: "Certificates and awards",
      description: "A scholarship, my internship certificate and an honour from school.",
    },
    [SectionId.contact]: {
      title: "Contact",
      description: "Write to me by email, or find me on LinkedIn, GitHub and X.",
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
    launchingSoon: "Launching soon",
    visit: "Visit",
  },
  experience: {
    areaColumn: "Area",
    workColumn: "My Part",
    tableLabel: "InfinitiERP, and my part in each area",
  },
  projects: {
    stack: "Built with",
    smaller: "Smaller projects",
    updated: "Updated",
    stars: "GitHub stars",
  },
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  skills: {
    areaColumn: "Area",
    toolsColumn: "Languages and Tools",
  },
  footer: {
    copyright: "©",
    source: "Source code",
    builtWith: "Built with Next.js and hosted on GitHub Pages.",
  },
  notFound: {
    title: "This page isn't here",
    description:
      "The link may be old, or the address may have a typo. The home page has everything.",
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
