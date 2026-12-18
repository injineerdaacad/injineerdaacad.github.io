// What the English page says about me, from my CV, profiles.md and my certificates.
import { ContactKind, IconKey, JobKind, LinkKind } from "./constants";
import {
  DUGSIIYE_TOPICS,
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

const DUGSIIYE_EXERCISE = "I built it as a Dugsiiye AI engineering exercise.";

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
    `I work at ${bulaal.name} as a full-stack and DevOps engineer. I also founded ${kalsooni.name} to build Kalsooni, a subscription ERP for businesses in Somalia. Before that I spent a year and a half at ${taskplete.name} on InfinitiERP, as the main developer of its airline and travel agency products.`,
  ],
  now: [`Founder, ${kalsooni.name}`, `Full-Stack & DevOps Engineer, ${bulaal.name}`],
  openTo: "I'm open to remote or on-site work on ERP systems, SaaS, and full-stack or AI apps.",
  kalsooni: {
    company: kalsooni.name,
    role: "Founder",
    place: kalsooni.locality,
    period: "Nov 2026 – present",
    about:
      "Kalsooni is an ERP that businesses in Somalia pay for by subscription. It starts with accounting, stock, selling and buying. Point of sale, HR and payroll, and fixed assets come next.",
    facts: [
      { label: "Payments", value: "Mobile wallet and bank, each one confirmed" },
      { label: "Currencies", value: "USD, SOS and SLSH" },
      { label: "Languages", value: "English and Somali" },
    ],
    status: "In development",
    progress:
      "The design is done and documented, with more than 270 recorded design decisions. I'm building the first release now: the ERP, the Console we run the business from, and the websites. An Expo mobile app comes later.",
    stack: KALSOONI_STACK,
    stackNote:
      "Each customer gets its own PostgreSQL database, and Kalsooni is hosted on Contabo. I first wrote the server setup as code with OpenTofu, cloud-init and Ansible. I then replaced it with one Docker Compose setup behind Nginx, because it's simpler for a small team to run.",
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
        "I started the company to build Kalsooni, the ERP above. I designed its architecture, made a full brand kit, and drafted its legal documents: terms of service, privacy policy, SLA, data processing agreement and contracts.",
    },
    {
      kind: JobKind.employee,
      company: bulaal.name,
      role: "Full-Stack & DevOps Engineer",
      period: "Nov 2026 – present",
      terms: "Full-time · Hybrid",
      isCurrent: true,
      logo: { ...LOGO_FILES.bulaal, alt: bulaal.name },
      summary:
        "Bulaal is a software consultancy in Mogadishu. I develop and maintain its ERP systems, and I handle deployment and the servers. I built an MCP server that lets AI assistants such as Claude and ChatGPT work with the ERP, behind OAuth sign-in and role-based access.",
    },
    {
      kind: JobKind.employee,
      company: taskplete.name,
      role: "Full-Stack Developer, InfinitiERP",
      period: "May 2025 – Oct 2026",
      terms: "Intern May – Oct 2025, then full-time · Hybrid",
      isCurrent: false,
      logo: { ...LOGO_FILES.taskplete, alt: taskplete.name },
      summary:
        "InfinitiERP is an ERP built on Flask and PostgreSQL, used by airlines, travel agencies, educational institutions and other businesses. I joined as an intern in May 2025, then worked full-time from November 2025 to October 2026. I made more than 1,800 commits across 14 of its repositories, including 647 on EDU, 534 on the shared core, 277 on AMS and 207 on TAMS.",
      highlights: [
        {
          name: "AMS (airline)",
          icon: IconKey.plane,
          text: "I was the main developer. I built flight schedules, fares, bookings, ticket printing, refunds and flight manifests. I also built a versioned REST API with Swagger docs for the mobile booking app, with flight search and refunds.",
        },
        {
          name: "TAMS (travel agency)",
          icon: IconKey.ticketsPlane,
          text: "I was the main developer. I built ticketing, visa processing, flight manifests, cargo with WhatsApp updates in Somali, and sales and purchase invoices.",
        },
        {
          name: "EDU (education)",
          icon: IconKey.graduationCap,
          text: "I built most of it: the public admission portal, fees and receipts, result uploads, transcripts, numbered certificates and clearance cards.",
        },
        {
          name: "Shared core",
          icon: IconKey.layers,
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
        "I worked under supervision on the university's education system, built with Flask and PostgreSQL, and made more than 100 commits. My main task was the result-approval workflow, so each faculty can approve and publish only its own students' results. I also tested changes, documented the modules I worked on, and helped with routine Linux and Contabo deployment checks.",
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
        "The Somali Intercity Transport System, for booking bus seats and cargo between cities. It runs on Vercel.",
      points: [
        "It manages cities, stations, routes and vehicles in one place.",
        "Passenger bookings, cargo bookings and payments share one system.",
        "Super Admins, Admins and Users each get a dashboard, and Supabase Row Level Security enforces the roles in the database.",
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
      summary: `A RAG chatbot that gives farmers advice on livestock health. ${DUGSIIYE_EXERCISE}`,
      points: [
        "It answers from a knowledge base of 22 camel, goat, sheep and cattle diseases, not the model alone.",
        "It finds the closest disease with Gemini embeddings and cosine similarity.",
        "It takes photos, replies in Somali or English, and points urgent cases to the nearest vet.",
      ],
      isSmall: true,
      stack: ProjectStack.livestockDoctor,
      links: [{ kind: LinkKind.code, label: "Code", href: ProjectUrl.livestockDoctorCode }],
    },
    {
      name: "Price Agent",
      icon: IconKey.tag,
      summary: `A price comparison agent that finds real sellers and their prices. ${DUGSIIYE_EXERCISE}`,
      points: [
        "It runs a multi-agent pipeline in six stages.",
        "The stages are product understanding, search, verification, matching, normalisation and ranking.",
        "It checks each result against a real web page before showing it, so fewer made-up sellers and prices get through.",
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
      title: "BSc in Computer Science",
      icon: IconKey.school,
      school: snu.name,
      logo: { ...LOGO_FILES.snu, alt: snu.name },
      details: "Mogadishu",
      period: "Sep 2021 – Feb 2026",
      isFinished: true,
      notes:
        "I studied Computer Science at Somali National University and graduated with a BSc. In 2026 I also interned in its ICT Software Section.",
    },
    {
      title: "Full-Stack and AI Engineering",
      icon: IconKey.bookOpen,
      school: dugsiiye.name,
      logo: { ...LOGO_FILES.dugsiiye, alt: dugsiiye.name },
      details: "Online",
      period: "Mar 2025 – Feb 2027",
      isFinished: false,
      notes:
        "I've finished every course and every mentor-reviewed exercise, in both the full-stack and the AI engineering parts. The certificate is pending.",
      topics: DUGSIIYE_TOPICS,
    },
    {
      title: "Primary and secondary school",
      icon: IconKey.school,
      school: alImra.name,
      logo: { ...LOGO_FILES.alImra, alt: alImra.name },
      details: alImra.locality,
      period: "Aug 2013 – Jun 2021",
      isFinished: true,
      notes:
        "I studied at Al-Imra from 2013 to 2021, from primary through secondary school. It gave me a certificate of honour as the best class monitor of 2020–2021.",
    },
  ],
  awards: [
    {
      title: "Dugsiiye scholarship",
      icon: IconKey.medal,
      issuer: dugsiiye.name,
      logo: { ...LOGO_FILES.dugsiiye, alt: dugsiiye.name },
      issueDate: "Mar 2025",
      notes:
        "I was one of six winners of the Dugsiiye scholarship in 2025, and started its two-year Full-Stack and AI Engineering programme.",
    },
    {
      title: "Internship completion certificate",
      icon: IconKey.badgeCheck,
      issuer: taskplete.name,
      logo: { ...LOGO_FILES.taskplete, alt: taskplete.name },
      issueDate: "Oct 2025",
      notes:
        "For my six months at Taskplete as a full-stack developer intern, from May to October 2025.",
    },
    {
      title: "Internship experience letter",
      icon: IconKey.graduationCap,
      issuer: snu.name,
      logo: { ...LOGO_FILES.snu, alt: snu.name },
      issueDate: "Nov 2026",
      notes:
        "SNU's HR director signed it for my internship in the ICT Software Section, from February to August 2026.",
    },
    {
      title: "Certificate of honour",
      icon: IconKey.award,
      issuer: alImra.name,
      logo: { ...LOGO_FILES.alImra, alt: alImra.name },
      issueDate: "May 2021",
      notes:
        "Al-Imra gave me this certificate as the best class monitor of the 2020–2021 school year, my last year of secondary school.",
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
