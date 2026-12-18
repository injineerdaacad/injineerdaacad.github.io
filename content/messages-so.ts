// Every word the Somali page shows that isn't part of the profile itself.
import { SectionId } from "./constants";
import type { Messages } from "./messages-en";

export const messagesSo: Messages = {
  skipToContent: "U gudub qoraalka",
  sectionsLabel: "Qaybaha",
  languageSwitch: { label: "Luqadda", target: "English" },
  sections: {
    [SectionId.about]: { title: "Ku saabsan", description: "" },
    [SectionId.kalsooni]: {
      title: "Kalsooni",
      description: "Shirkadda aan aasaasay iyo ERP-ga ay dhisayso.",
    },
    [SectionId.experience]: {
      title: "Khibradda",
      description: "Meelaha aan ka shaqeeyay, kuwa ugu dambeeyay marka hore.",
    },
    [SectionId.projects]: {
      title: "Mashaariicda",
      description: "Waxyaabo aan dhisay oo aad akhrisan karto code-kooda. Qaarkood waa online.",
    },
    [SectionId.skills]: {
      title: "Xirfadaha",
      description: "Luqadaha, qalabka iyo adeegyada aan ku shaqeeyo.",
    },
    [SectionId.education]: { title: "Waxbarashada", description: "" },
    [SectionId.awards]: {
      title: "Shahaadooyin iyo abaalmarino",
      description: "Deeq waxbarasho, shahaadada tababarkayga iyo sharaf aan dugsiga ka helay.",
    },
    [SectionId.contact]: {
      title: "La xiriir",
      description: "Iimayl ii soo dir, ama iga hel LinkedIn, GitHub iyo X.",
    },
  },
  about: {
    emailMe: "Iimayl ii soo dir",
    seeProjects: "Eeg mashaariicdayda",
    location: "Goobta",
    languages: "Luqadaha",
    now: "Hadda",
  },
  kalsooni: {
    status: "Xaaladda",
    stack: "Tiknoolajiyadda",
    website: "Website",
    launchingSoon: "Dhawaan ayuu furmayaa",
    visit: "Booqo",
  },
  experience: {
    areaColumn: "Qaybta",
    workColumn: "Doorkayga",
    tableLabel: "InfinitiERP, iyo doorkayga qayb kasta",
  },
  projects: {
    stack: "Waxaa lagu dhisay",
    smaller: "Mashaariic yaryar",
    updated: "La cusboonaysiiyay",
    stars: "Xiddigaha GitHub",
  },
  months: [
    "Janaayo",
    "Febraayo",
    "Maarso",
    "Abriil",
    "Maajo",
    "Juun",
    "Luulyo",
    "Ogost",
    "Sebtembar",
    "Oktoobar",
    "Nofembar",
    "Diseembar",
  ],
  skills: {
    areaColumn: "Qaybta",
    toolsColumn: "Luqadaha iyo qalabka",
  },
  footer: {
    copyright: "©",
    source: "Code-ka bogga",
    builtWith: "Waxaa lagu dhisay Next.js, waxaana lagu martigeliyay GitHub Pages.",
  },
  notFound: {
    title: "Boggan ma jiro",
    description:
      "Linkigu waa laga yaabaa inuu duugoobay, ama ciwaanka ayaa qalad ku jira. Bogga hore ayaa wax walba leh.",
    home: "Tag bogga hore",
  },
  theme: {
    label: "Midabka bogga",
    light: "Iftiin",
    dark: "Mugdi",
    system: "Nidaamka",
  },
};
