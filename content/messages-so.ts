// Every word the Somali page shows that isn't part of the profile itself.
import { SectionId } from "./constants";
import type { Messages } from "./messages-en";

export const messagesSo: Messages = {
  skipToContent: "U gudub nuxurka",
  sectionsLabel: "Qaybaha",
  languageSwitch: { label: "Luqadda", target: "English" },
  sections: {
    [SectionId.about]: { title: "Igu saabsan", description: "" },
    [SectionId.kalsooni]: {
      title: "Kalsooni",
      description: "Shirkadda aan aasaasay iyo ERP-ga ay dhisayso.",
    },
    [SectionId.experience]: {
      title: "Khibradda",
      description: "Meelaha aan ka shaqeeyay. Kan ugu dambeeyay ayaa ugu horreeya.",
    },
    [SectionId.projects]: {
      title: "Mashaariicda",
      description:
        "Waxyaabo aan dhisay, code-koodana waad akhrisan kartaa. Qaarkood online ayay ku shaqeeyaan.",
    },
    [SectionId.skills]: {
      title: "Xirfadaha",
      description: "Luqadaha, qalabka iyo adeegyada aan ku shaqeeyo.",
    },
    [SectionId.education]: { title: "Waxbarashada", description: "" },
    [SectionId.awards]: {
      title: "Abaalmarinnada",
      description: "Waraaqaha labadii tababar, deeq waxbarasho iyo sharaf aan dugsiga ka helay.",
    },
    [SectionId.contact]: {
      title: "La xiriir",
      description: "Iimayl ii soo dir, ama iga hel LinkedIn, GitHub iyo X.",
    },
  },
  about: {
    emailMe: "Iimayl ii soo dir",
    seeProjects: "Eeg mashaariicdayda",
    location: "Degaanka",
    languages: "Luqadaha",
    now: "Hadda",
  },
  kalsooni: {
    status: "Xaaladda",
    stack: "Qalabka",
    website: "Website-ka",
    launchingSoon: "Weli lama furin",
    visit: "Booqo",
  },
  experience: {
    areaColumn: "Qaybta",
    workColumn: "Doorkayga",
    tableLabel: "InfinitiERP iyo doorkayga qayb kasta",
    commitsColumn: "Commit-yada",
  },
  projects: {
    stack: "Waxaa lagu dhisay",
    smaller: "Mashaariic yaryar",
    updated: "La cusboonaysiiyay",
    stars: "Xiddigaha GitHub",
  },
  skills: {
    areaColumn: "Qaybta",
    toolsColumn: "Luqadaha iyo qalabka",
  },
  footer: {
    copyright: "©",
    source: "Code-ka bogga",
    builtWith: "Waxaa lagu dhisay Next.js, wuxuuna ku yaal GitHub Pages.",
  },
  notFound: {
    title: "Boggan ma jiro",
    description:
      "Linkigu waxaa laga yaabaa inuu duug yahay, ama ciwaanka ayaa qalad ku jira. Bogga hore ayaa wax walba leh.",
    home: "Ku noqo bogga hore",
  },
  theme: {
    label: "Midabka bogga",
    light: "Iftiin",
    dark: "Mugdi",
    system: "Sida qalabka",
  },
};
