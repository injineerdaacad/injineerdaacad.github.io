// What the English page says about me, from my CV, profiles.md and my certificates.
import { ContactKind, IconKey, JobKind, LinkKind } from "./constants";
import {
  EMAIL,
  GITHUB_URL,
  HANDLE,
  KALSOONI_EMAIL,
  KALSOONI_STACK,
  LINKEDIN_URL,
  LOGO_FILES,
  Organisation,
  ProjectStack,
  ProjectUrl,
  SITE_EMAIL,
  SkillItems,
  X_URL,
} from "./facts";
import { profileSchema } from "./schema";

const { kalsooni, bulaal, taskplete, snu, dugsiiye, alImra } = Organisation;

const DUGSIIYE_EXERCISE = "A Dugsiiye AI engineering exercise.";

export const profileEn = profileSchema.parse({
  person: {
    name: "Eng. Mohamed Ahmed Yusuf",
    alias: "Engineer Honest",
    otherLanguageName: {
      label: "In Somali:",
      name: "Injineer Maxamed Axmed Yuusuf (Injineer Daacad)",
      code: "so",
    },
    role: "Full-Stack, AI & DevOps Engineer",
    city: "Mogadishu",
    country: "Somalia",
    languages: [
      { label: "Somali (native)", code: "so" },
      { label: "English", code: "en" },
    ],
    email: EMAIL,
    handle: HANDLE,
  },
  pageTitle: "Eng. Mohamed Ahmed Yusuf (Engineer Honest) · Full-Stack, AI & DevOps · Mogadishu",
  summary:
    "I'm Eng. Mohamed Ahmed Yusuf (Engineer Honest), a full-stack, AI and DevOps engineer in Mogadishu, Somalia, and the founder of Kalsooni ICT Solutions. I build ERP systems and the web and mobile apps that use them. In Somali: Injineer Maxamed Axmed Yuusuf (Injineer Daacad).",
  intro: [
    "I build business software: ERP systems, their APIs, and the web and mobile apps that use them. I write Python with Flask, and TypeScript with the MERN stack, Next.js and React Native. Most of my work is on the back end: accounting, HR, reports, REST APIs, payments and security.",
    `I founded ${kalsooni.name} to build Kalsooni, a subscription ERP for businesses in Somalia. I also work at ${bulaal.name} as a full-stack, AI and DevOps engineer. Before that I spent a year and a half at ${taskplete.name} on InfinitiERP, as the main developer of its airline and travel agency products.`,
  ],
  now: [`Founder, ${kalsooni.name}`, `Full-Stack, AI & DevOps Engineer, ${bulaal.name}`],
  openTo: "I'm open to remote or on-site work on ERP systems, SaaS, and full-stack or AI apps.",
  kalsooni: {
    company: kalsooni.name,
    logo: { ...LOGO_FILES.kalsooni, alt: kalsooni.name },
    role: "Founder",
    place: kalsooni.locality,
    period: "Nov 2026 – present",
    about:
      "Kalsooni is an ERP that businesses in Somalia pay for by subscription. It starts with accounting, stock, selling and buying. Point of sale, HR and payroll, and fixed assets come next.",
    facts: [
      { label: "Payments", value: "Mobile wallet and bank, each one confirmed" },
      { label: "Currencies", value: "USD, SOS and SLSH" },
      { label: "Languages", value: "Somali and English" },
    ],
    status: "In development",
    progress:
      "The design is done and documented, with more than 270 recorded design decisions. I'm building the first release now: the ERP, the Console we run the business from, and the websites. An Expo mobile app comes later.",
    stack: KALSOONI_STACK,
    stackNote:
      "Each customer gets its own PostgreSQL database, hosted on Contabo. I first wrote the server setup as code with OpenTofu, cloud-init and Ansible. I then moved to one Docker Compose setup behind Nginx, which a small team can run more easily.",
    website: { label: kalsooni.domain, href: kalsooni.url, isLive: kalsooni.isLive },
  },
  experience: [
    {
      kind: JobKind.founder,
      company: kalsooni.name,
      role: "Founder",
      period: "Nov 2026 – present",
      terms: "Self-employed · Hybrid",
      isCurrent: true,
      logo: { ...LOGO_FILES.kalsooni, alt: kalsooni.name },
      summary:
        "I started the company to build Kalsooni, the ERP above. I designed its architecture and made its full brand kit. I drafted its terms of service, privacy policy and SLA. I also drafted its data processing agreement and contracts.",
    },
    {
      kind: JobKind.employee,
      company: bulaal.name,
      role: "Full-Stack, AI & DevOps Engineer",
      period: "Nov 2026 – present",
      terms: "Full-time · Hybrid",
      isCurrent: true,
      logo: { ...LOGO_FILES.bulaal, alt: bulaal.name },
      summary:
        "Bulaal is a software consultancy in Mogadishu. I develop, maintain and deploy its ERP systems. I built an MCP server so Claude and ChatGPT can use the ERP. It has OAuth sign-in, and each role sees only what it may.",
    },
    {
      kind: JobKind.employee,
      company: taskplete.name,
      role: "Full-Stack Developer, InfinitiERP",
      period: "May 2025 – Oct 2026",
      terms: "Intern, then full-time · Hybrid",
      isCurrent: false,
      logo: { ...LOGO_FILES.taskplete, alt: taskplete.name },
      summary:
        "InfinitiERP is an ERP built on Flask and PostgreSQL. Airlines, travel agencies, schools and other businesses use it. I was an intern from May 2025, then full-time from November. I made over 1,800 commits across 14 of its repositories.",
      highlights: [
        {
          name: "AMS (airline)",
          icon: IconKey.plane,
          commits: 277,
          text: "I was the main developer. I built flight schedules, fares, bookings, ticket printing, refunds and flight manifests. I also built a versioned REST API with Swagger docs for the mobile booking app, with flight search and refunds.",
        },
        {
          name: "TAMS (travel agency)",
          icon: IconKey.ticketsPlane,
          commits: 207,
          text: "I was the main developer. I built ticketing, visa processing, flight manifests, cargo with WhatsApp updates in Somali, and sales and purchase invoices.",
        },
        {
          name: "EDU (education)",
          icon: IconKey.graduationCap,
          commits: 647,
          text: "I built most of it: the public admission portal, fees and receipts, result uploads, transcripts, numbered certificates and clearance cards.",
        },
        {
          name: "Shared core",
          icon: IconKey.layers,
          commits: 534,
          text: "Every product runs on it. I built cost centres, VAT, payment approvals, bank transaction import with duplicate checks, write-off reports, employee records, attendance reports, and onboarding and termination forms. I also integrated the WaafiPay payment gateway and added English and Somali translations.",
        },
        {
          name: "Security",
          icon: IconKey.shield,
          text: "I added 2FA/OTP, forced password changes, rate limiting, reCAPTCHA, sign-in audit logs and IP blocking. I also fixed an open-redirect vulnerability.",
        },
        {
          name: "Backups and deployment",
          icon: IconKey.server,
          text: "I set up server-to-server and cloud-drive backups, and wrote deployment scripts for client sites.",
        },
      ],
    },
    {
      kind: JobKind.intern,
      company: snu.name,
      role: "Software Development Intern, ICT Software Section",
      period: "Feb 2026 – Aug 2026",
      terms: "Internship · Hybrid",
      isCurrent: false,
      logo: { ...LOGO_FILES.snu, alt: snu.name },
      summary:
        "I worked on SNU's education system, under supervision. I made over 100 commits to its Flask and PostgreSQL code. My main task let each faculty publish only its own results. I also tested, wrote docs and checked Contabo servers.",
    },
  ],
  projects: [
    {
      name: "Online Voting System",
      icon: IconKey.vote,
      summary:
        "An election platform for SNU, with an admin dashboard, a student mobile app and one API behind both.",
      points: [
        "The database itself makes sure each student votes only once in an election.",
        "Results update live over Socket.IO.",
        "The student app's AI assistant tries prepared and election-specific answers first, then asks Gemini, with caching and a daily limit.",
        "It has three user roles, each with its own access.",
        "It runs on Vercel behind Cloudflare.",
      ],
      isSmall: false,
      stack: ProjectStack.ovs,
      links: [
        { kind: LinkKind.code, label: "Code", href: ProjectUrl.ovsCode },
        { kind: LinkKind.live, label: "Admin dashboard", href: ProjectUrl.ovsAdmin },
        { kind: LinkKind.live, label: "Student app (web)", href: ProjectUrl.ovsStudents },
      ],
    },
    {
      name: "SITS",
      icon: IconKey.bus,
      summary:
        "The Somali Intercity Transport System. It books bus seats and cargo. It runs on Vercel.",
      points: [
        "It manages cities, stations, routes and vehicles in one place.",
        "Passenger bookings, cargo bookings and payments share one system.",
        "Supabase Row Level Security guards each role's dashboard.",
      ],
      isSmall: true,
      stack: ProjectStack.sits,
      links: [
        { kind: LinkKind.code, label: "Code", href: ProjectUrl.sitsCode },
        { kind: LinkKind.live, label: "Live site", href: ProjectUrl.sitsLive },
      ],
    },
    {
      name: "Livestock Doctor",
      icon: IconKey.heartPulse,
      summary: `A RAG chatbot for livestock health. It advises farmers in Somali or English. ${DUGSIIYE_EXERCISE}`,
      points: [
        "It answers from 22 camel, goat, sheep and cattle diseases.",
        "Gemini embeddings and cosine similarity find the closest one.",
        "It takes photos, and sends urgent cases to the nearest vet.",
      ],
      isSmall: true,
      stack: ProjectStack.livestockDoctor,
      links: [{ kind: LinkKind.code, label: "Code", href: ProjectUrl.livestockDoctorCode }],
    },
    {
      name: "Price Agent",
      icon: IconKey.tag,
      summary: `A price comparison agent. It finds real sellers and their prices. ${DUGSIIYE_EXERCISE}`,
      points: [
        "A multi-agent pipeline does the work in six stages.",
        "It understands, searches, verifies, matches, normalises and ranks.",
        "It checks each result on a real web page before showing it.",
      ],
      isSmall: true,
      stack: ProjectStack.priceAgent,
      links: [{ kind: LinkKind.code, label: "Code", href: ProjectUrl.priceAgentCode }],
    },
  ],
  skills: [
    {
      name: "Programming languages",
      icon: IconKey.code,
      items: SkillItems.programmingLanguages,
    },
    { name: "Back end", icon: IconKey.server, items: SkillItems.backEnd },
    { name: "Front end", icon: IconKey.layout, items: SkillItems.frontEnd },
    { name: "Mobile", icon: IconKey.smartphone, items: SkillItems.mobile },
    { name: "Databases", icon: IconKey.database, items: SkillItems.databases },
    { name: "AI", icon: IconKey.sparkles, items: SkillItems.ai },
    { name: "DevOps", icon: IconKey.cloud, items: SkillItems.devOps },
    { name: "Security", icon: IconKey.shield, items: SkillItems.security },
    { name: "Integrations", icon: IconKey.plug, items: SkillItems.integrations },
  ],
  education: [
    {
      title: "Full-Stack and AI Engineering",
      icon: IconKey.bookOpen,
      school: dugsiiye.name,
      logo: { ...LOGO_FILES.dugsiiye, alt: dugsiiye.name },
      details: "Online",
      period: "Mar 2025 – Feb 2027",
      isFinished: false,
      notes: "Every course and exercise is done. The certificate is pending.",
    },
    {
      title: "BSc in Computer Science",
      icon: IconKey.school,
      school: snu.name,
      logo: { ...LOGO_FILES.snu, alt: snu.name },
      details: "Mogadishu",
      period: "Sep 2021 – Feb 2026",
      isFinished: true,
      notes: "I graduated in February 2026. I then interned in its ICT section.",
    },
    {
      title: "Primary and secondary school",
      icon: IconKey.school,
      school: alImra.name,
      logo: { ...LOGO_FILES.alImra, alt: alImra.name },
      details: alImra.locality,
      period: "Aug 2013 – Jun 2021",
      isFinished: true,
      notes: "I studied here for eight years. I was its best class monitor.",
    },
  ],
  awards: [
    {
      title: "Internship experience letter",
      icon: IconKey.graduationCap,
      issuer: snu.name,
      logo: { ...LOGO_FILES.snu, alt: snu.name },
      issueDate: "Nov 2026",
      notes:
        "SNU's HR director signed it for my internship. It covers February to August 2026 in the ICT Software Section.",
    },
    {
      title: "Internship completion certificate",
      icon: IconKey.badgeCheck,
      issuer: taskplete.name,
      logo: { ...LOGO_FILES.taskplete, alt: taskplete.name },
      issueDate: "Oct 2025",
      notes:
        "It's for my six months as a full-stack developer intern. The internship ran from May to October 2025.",
    },
    {
      title: "Dugsiiye scholarship",
      icon: IconKey.medal,
      issuer: dugsiiye.name,
      logo: { ...LOGO_FILES.dugsiiye, alt: dugsiiye.name },
      issueDate: "Mar 2025",
      notes:
        "I was one of six winners of the scholarship in 2025. With it I started the two-year Full-Stack and AI programme.",
    },
    {
      title: "Certificate of honour",
      icon: IconKey.award,
      issuer: alImra.name,
      logo: { ...LOGO_FILES.alImra, alt: alImra.name },
      issueDate: "May 2021",
      notes:
        "Al-Imra gave it to me as the best class monitor. That was 2020–2021, my last year of secondary school.",
    },
  ],
  contacts: [
    {
      kind: ContactKind.siteEmail,
      label: "Website email",
      value: SITE_EMAIL,
      href: `mailto:${SITE_EMAIL}`,
    },
    { kind: ContactKind.email, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
    {
      kind: ContactKind.kalsooniEmail,
      label: "Kalsooni email",
      value: KALSOONI_EMAIL,
      href: `mailto:${KALSOONI_EMAIL}`,
    },
    {
      kind: ContactKind.linkedIn,
      label: "LinkedIn",
      value: "linkedin.com/in/injineerdaacad",
      href: LINKEDIN_URL,
    },
    {
      kind: ContactKind.gitHub,
      label: "GitHub",
      value: "github.com/injineerdaacad",
      href: GITHUB_URL,
    },
    { kind: ContactKind.x, label: "X", value: `@${HANDLE}`, href: X_URL },
  ],
  siteSource: `${GITHUB_URL}/injineerdaacad.github.io`,
});
