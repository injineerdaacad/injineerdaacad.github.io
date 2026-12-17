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
  SkillItems,
  X_URL,
} from "./facts";
import { profileSchema } from "./schema";

const { kalsooni, bulaal, taskplete, snu, dugsiiye, alImra } = Organisation;

const DUGSIIYE_EXERCISE =
  "I built it as an exercise in the AI engineering part of my Dugsiiye programme.";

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
    "I'm Eng. Mohamed Ahmed Yusuf (Engineer Honest, in Somali Injineer Daacad), a Full-Stack, AI & DevOps Engineer in Mogadishu, Somalia, and the founder of Kalsooni ICT Solutions. I build ERP systems and the apps that use them.",
  intro: [
    "I build business software: ERP systems, the APIs behind them, and the web and mobile apps that use them. I work in Python with Flask, and in TypeScript with the MERN stack, Next.js and React Native. Most of my work is on the back end: accounting, HR, reports, REST APIs, payments and security.",
    `I'm a full-stack and DevOps engineer at ${bulaal.name}, and I founded ${kalsooni.name} to build Kalsooni, an ERP sold as a subscription to businesses in Somalia. Before that I spent a year and a half at ${taskplete.name} on InfinitiERP, where I was the main developer of the airline and travel agency products.`,
  ],
  now: [`Founder, ${kalsooni.name}`, `Full-Stack & DevOps Engineer, ${bulaal.name}`],
  openTo: "I'm open to work on ERP systems, SaaS products, and full-stack or AI applications.",
  kalsooni: {
    company: kalsooni.name,
    role: "Founder",
    period: "Nov 2026 – present",
    about:
      "Kalsooni is an ERP sold as a subscription to businesses in Somalia. It starts with accounting, stock, selling and buying, then adds point of sale, HR and payroll, and fixed assets.",
    facts: [
      { label: "Mobile money", value: "EVC Plus, ZAAD, SAHAL and eDahab" },
      { label: "Currencies", value: "USD, SOS and SLSH" },
      { label: "Languages", value: "English and Somali" },
    ],
    status: "Being built",
    progress:
      "It's designed and documented, with more than 270 recorded design decisions. I'm building the first release now: the ERP, the Console we run the business from, and the websites. An Expo mobile app comes later.",
    stack: KALSOONI_STACK,
    stackNote:
      "Each customer gets its own PostgreSQL database, and it's hosted on Contabo. I first wrote the server setup as code with OpenTofu, cloud-init and Ansible, then replaced it with one Docker Compose setup behind Nginx, which is simpler for a small team to run.",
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
        "I founded the company to build Kalsooni, the ERP above. I designed its architecture, made a full brand kit and drafted the legal documents: terms of service, privacy policy, SLA, data processing agreement and contracts.",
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
        "A software consultancy in Mogadishu. I develop and maintain its ERP systems, and look after deployment and the servers. I built an MCP server that lets AI assistants such as Claude and ChatGPT work with the ERP securely, with OAuth login and role-based access.",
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
        "InfinitiERP is a Flask and PostgreSQL ERP used by airlines, travel agencies, education institutions and other businesses. I joined as an intern in May 2025, then worked full-time from November 2025 until October 2026. I made more than 1,800 commits across 14 of its repositories, including 647 on EDU, 534 on the shared core, 277 on AMS and 207 on TAMS.",
      highlights: [
        {
          name: "AMS (airline)",
          icon: IconKey.plane,
          text: "Main developer. Flight schedules, fares, bookings, ticket printing, refunds and flight manifests. A versioned REST API with Swagger docs for the mobile booking app, including flight search and refunds.",
        },
        {
          name: "TAMS (travel agency)",
          icon: IconKey.ticketsPlane,
          text: "Main developer. Ticketing, visa processing, flight manifests, cargo with Somali-language WhatsApp updates, and sales and purchase invoices.",
        },
        {
          name: "EDU (education)",
          icon: IconKey.graduationCap,
          text: "Built most of it. Public admission portal, fees and receipts, result uploads, transcripts, numbered certificates and clearance cards.",
        },
        {
          name: "Shared core",
          icon: IconKey.layers,
          text: "Used by every product. Cost centres, VAT, payment approvals, bank transaction import with duplicate checks, write-off reports, employee records, attendance reports, and onboarding and termination forms. I also integrated the WaafiPay payment gateway and added English and Somali translations.",
        },
        {
          name: "Security",
          icon: IconKey.shield,
          text: "2FA/OTP, forced password changes, rate limiting, reCAPTCHA, login audit logs and IP blocking. I also fixed an open-redirect vulnerability.",
        },
        {
          name: "Backups and deployment",
          icon: IconKey.server,
          text: "Server-to-server and cloud-drive backups, and deployment scripts for client sites.",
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
        "I worked under supervision on the university's education system, built with Flask and PostgreSQL, with more than 100 commits. My main work was the result-approval workflow, so each faculty can approve and publish only its own students' results. I also tested changes, documented the modules I worked on, and helped with routine Linux and Contabo deployment checks.",
    },
  ],
  projects: [
    {
      name: "Online Voting System",
      icon: IconKey.vote,
      summary:
        "An election platform for universities, with an admin dashboard, a student mobile app and a shared API.",
      points: [
        "Each student can vote once in an election, and the database itself enforces it.",
        "Results update live over Socket.IO.",
        "An AI assistant in the student app answers from predefined and election-specific answers first, then falls back to Gemini, with caching and a daily limit.",
        "Three user roles, each with its own access.",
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
      summary: "The Somali Intercity Transport System, for booking buses and cargo between cities.",
      points: [
        "Cities, stations, routes and vehicles are managed in one place.",
        "Passenger bookings, cargo bookings and payments run in the same system.",
        "Super Admins, Admins and Users each get their own dashboard, and Supabase Row Level Security enforces the roles in the database.",
        "It runs on Vercel.",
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
      summary: `A RAG chatbot that gives farmers livestock health guidance. ${DUGSIIYE_EXERCISE}`,
      points: [
        "It answers from a curated base of 22 diseases of camels, goats, sheep and cattle, not from the model alone.",
        "It finds the closest disease with Gemini embeddings and cosine similarity.",
        "Farmers can send a photo, and it replies in Somali or English.",
        "Urgent cases are pointed to the nearest vet.",
      ],
      isSmall: true,
      stack: ProjectStack.livestockDoctor,
      links: [{ kind: LinkKind.code, label: "Code", href: ProjectUrl.livestockDoctorCode }],
    },
    {
      name: "Price Agent",
      icon: IconKey.tag,
      summary: `A shopping price comparison agent that finds real sellers and prices. ${DUGSIIYE_EXERCISE}`,
      points: [
        "A multi-agent pipeline in six stages: product understanding, search, verification, matching, normalisation and ranking.",
        "Every result is checked against a real web page before it's shown, to cut down on made-up sellers and prices.",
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
      notes: "I'm a Computer Science graduate of Somali National University in Mogadishu.",
    },
    {
      title: "Full-Stack and AI Engineering programme",
      icon: IconKey.bookOpen,
      school: dugsiiye.name,
      logo: { ...LOGO_FILES.dugsiiye, alt: dugsiiye.name },
      details: "Online, a two-year programme",
      period: "Mar 2025 – Feb 2027",
      isFinished: false,
      notes:
        "I've completed all the courses and mentor-reviewed exercises, and the certificate is pending. It covered HTML, CSS, Tailwind, JavaScript, TypeScript, React, SQL and MongoDB, Node.js and Express, MERN, Next.js, React Native, Docker and VPS deployment, and SaaS engineering. It also covered AI engineering: LLM apps, RAG, multi-agent systems and agentic coding with Claude Code.",
    },
    {
      title: "Secondary school",
      icon: IconKey.school,
      school: alImra.name,
      logo: { ...LOGO_FILES.alImra, alt: alImra.name },
      details: alImra.locality,
      period: "2021",
      isFinished: true,
      notes: "I finished secondary school at Al-Imra in Hodan, Mogadishu, in 2021.",
    },
  ],
  awards: [
    {
      title: "Dugsiiye scholarship",
      icon: IconKey.medal,
      issuer: dugsiiye.name,
      logo: { ...LOGO_FILES.dugsiiye, alt: dugsiiye.name },
      issueDate: "Mar 2025",
      notes: "I was one of the six winners of the Dugsiiye scholarship in 2025.",
    },
    {
      title: "Internship completion certificate",
      icon: IconKey.badgeCheck,
      issuer: taskplete.name,
      logo: { ...LOGO_FILES.taskplete, alt: taskplete.name },
      issueDate: "Oct 2025",
      notes:
        "For six months as a Full-Stack Developer, from May to October 2025, on both the front end and the back end.",
    },
    {
      title: "Certificate of honour",
      icon: IconKey.award,
      issuer: alImra.name,
      logo: { ...LOGO_FILES.alImra, alt: alImra.name },
      issueDate: "2021",
      notes: "Best student in the class.",
    },
  ],
  contacts: [
    { kind: ContactKind.email, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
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
    {
      kind: ContactKind.kalsooniEmail,
      label: "Kalsooni email",
      value: KALSOONI_EMAIL,
      href: `mailto:${KALSOONI_EMAIL}`,
    },
  ],
  siteSource: `${GITHUB_URL}/injineerdaacad.github.io`,
});
