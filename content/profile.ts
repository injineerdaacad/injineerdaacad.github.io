// What the site says about me, taken only from my public GitHub profile and repositories.
import { ContactKind, IconKey, JobKind, LinkKind } from "./constants";
import { profileSchema } from "./schema";

const GITHUB_URL = "https://github.com/injineerdaacad";
const LINKEDIN_URL = "https://www.linkedin.com/in/injineerdaacad";
const X_URL = "https://x.com/injineerdaacad";
const KALSOONI_URL = "https://kalsooni.com";

export const profile = profileSchema.parse({
  person: {
    name: "Mohamed Ahmed Yusuf",
    givenName: "Mohamed",
    familyName: "Yusuf",
    alias: "Eng. Honest",
    role: "Full-stack, AI and DevOps engineer",
    location: "Mogadishu, Somalia",
    email: "injineerdaacad@gmail.com",
    handle: "injineerdaacad",
  },
  summary:
    "Full-stack, AI and DevOps engineer in Mogadishu, Somalia, and founder of Kalsooni. I build ERP systems, their APIs, and the web and mobile apps that use them.",
  intro:
    "I build business software: ERP systems, the APIs behind them, and the web and mobile apps that use them. I work in Python with Flask, and in TypeScript with the MERN stack, Next.js and React Native. Most of my work is on the back end: accounting, HR, reports, REST APIs, payments and security.",
  now: ["Founder, Kalsooni ICT Solutions", "Full-stack & DevOps engineer, Bulaal Consultancy"],
  openTo: "I'm open to work on ERP systems, SaaS products, and full-stack or AI applications.",
  kalsooni: {
    company: "Kalsooni ICT Solutions",
    role: "Founder",
    period: "Nov 2026 – present",
    about:
      "Kalsooni is an ERP for businesses in Somalia, sold as a subscription. One system runs a business's accounting, stock, selling, buying, point of sale, HR and payroll, and fixed assets.",
    facts: [
      { label: "Mobile money", value: "EVC Plus, ZAAD, SAHAL and eDahab" },
      { label: "Currencies", value: "USD, SOS and SLSH" },
      { label: "Languages", value: "English and Somali" },
    ],
    status: "Being built",
    progress:
      "It's designed and documented, with more than 100 recorded design decisions, a full brand kit and draft legal documents. I'm building it now.",
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL, one database per business",
      "Prisma",
      "Better Auth",
      "Redis",
      "BullMQ",
      "Bun",
      "Docker",
      "OpenTofu",
      "cloud-init",
      "Ansible",
    ],
    stackNote: "It's planned to run on Contabo servers. An Expo mobile app comes later.",
    website: { kind: LinkKind.live, label: "kalsooni.com", href: KALSOONI_URL },
  },
  experience: [
    {
      kind: JobKind.founder,
      company: "Kalsooni ICT Solutions",
      role: "Founder",
      period: "Nov 2026 – present",
      terms: "Self-employed · Hybrid",
      isCurrent: true,
      summary: "I founded the company to build Kalsooni, the ERP above.",
    },
    {
      kind: JobKind.employee,
      company: "Bulaal Consultancy",
      role: "Full-stack & DevOps engineer",
      period: "Nov 2026 – present",
      terms: "Full-time · Hybrid",
      isCurrent: true,
      summary:
        "A software consultancy in Mogadishu. I develop and maintain its ERP systems and look after deployment and the servers. I built an MCP server that lets AI assistants such as Claude and ChatGPT work with the ERP securely.",
    },
    {
      kind: JobKind.employee,
      company: "Taskplete ICT",
      role: "Full-stack developer on InfinitiERP",
      period: "May 2025 – Oct 2026",
      terms: "Full-time · Hybrid",
      isCurrent: false,
      summary:
        "InfinitiERP is a Flask and PostgreSQL ERP used by airlines, travel agencies, education institutions and other businesses. I joined as an intern in May 2025, then worked full-time from November 2025 until October 2026. More than 1,800 commits across 14 of its repositories, including 647 on EDU, 534 on the shared core, 277 on AMS and 207 on TAMS.",
      highlights: [
        {
          name: "AMS (airline)",
          icon: IconKey.plane,
          text: "Main developer. Flight schedules, fares, bookings, ticket printing, refunds and flight manifests, plus a versioned REST API for the mobile booking app.",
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
          text: "Accounting, HR and attendance, reports, REST APIs with Swagger docs, and the WaafiPay integration. Security: 2FA/OTP, rate limiting, reCAPTCHA, audit logs and IP blocking. Backups and deployment scripts.",
        },
      ],
    },
    {
      kind: JobKind.intern,
      company: "Somali National University",
      role: "Software development intern, ICT Software Section",
      period: "Feb 2026 – Aug 2026",
      terms: "Hybrid",
      isCurrent: false,
      summary:
        "I worked under supervision on the university's education system, built with Flask and PostgreSQL, with more than 100 commits. My main work was the result-approval workflow, so each faculty can approve and publish only its own students' results.",
    },
  ],
  projects: [
    {
      name: "Online Voting System",
      icon: IconKey.vote,
      summary: "An election platform for Somali National University.",
      points: [
        "Admins run faculty leadership and student union elections from a web dashboard.",
        "Students vote in a mobile app, once per election, which a database transaction and a unique index make sure of.",
        "Results update live over Socket.IO.",
        "An AI assistant answers students' questions about the election.",
      ],
      stack: [
        "Express",
        "MongoDB",
        "Socket.IO",
        "JWT",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Expo",
        "React Native",
        "Gemini",
      ],
      links: [
        { kind: LinkKind.code, label: "Code", href: `${GITHUB_URL}/online-voting-system` },
        { kind: LinkKind.live, label: "Admin dashboard", href: "https://ovs.kalsooni.com" },
        { kind: LinkKind.live, label: "Student app", href: "https://vote.kalsooni.com" },
      ],
    },
    {
      name: "SITS",
      icon: IconKey.bus,
      summary: "The Somali Intercity Transport System, for booking buses and cargo between cities.",
      points: [
        "Cities, stations, routes and vehicles are managed in one place.",
        "Passengers book their seats, and cargo is booked and paid for in the same system.",
        "Super admins, admins and users each get their own dashboard, kept apart with Row Level Security.",
      ],
      stack: ["React", "Vite", "Supabase", "Tailwind CSS"],
      links: [
        { kind: LinkKind.code, label: "Code", href: `${GITHUB_URL}/sits` },
        { kind: LinkKind.live, label: "Live site", href: "https://sits.kalsooni.com" },
      ],
    },
    {
      name: "Livestock Doctor",
      icon: IconKey.heartPulse,
      summary: "A chatbot that gives herders a first opinion on a sick animal.",
      points: [
        "Herders describe the symptoms or send a photo, in Somali, English or a mix of both.",
        "Answers come only from a reviewed knowledge base of 22 diseases of camels, goats, sheep and cattle, found with RAG.",
        "For urgent cases it looks up a vet in the herder's region.",
      ],
      stack: ["Next.js", "TypeScript", "Vercel AI SDK", "Gemini", "RAG"],
      links: [{ kind: LinkKind.code, label: "Code", href: `${GITHUB_URL}/livestock-doctor` }],
    },
    {
      name: "Price Agent",
      icon: IconKey.tag,
      summary: "Finds real sellers and prices for a product, instead of letting the model guess.",
      points: [
        "Six stages: understand, search, verify, match, normalise and rank.",
        "Every price has to survive a real web search, a page fetch and a match check before it's shown.",
        "Normalising and ranking are plain functions, not model calls.",
        "The pipeline runs in the background on Inngest while the page shows its progress.",
      ],
      stack: ["Next.js", "TypeScript", "Inngest AgentKit", "Gemini", "Vercel AI SDK", "Serper"],
      links: [{ kind: LinkKind.code, label: "Code", href: `${GITHUB_URL}/price-agent` }],
    },
  ],
  skills: [
    {
      name: "Languages",
      icon: IconKey.code,
      items: ["Python", "JavaScript", "TypeScript", "SQL", "Bash"],
    },
    {
      name: "Back end",
      icon: IconKey.server,
      items: [
        "Flask",
        "SQLAlchemy",
        "Celery",
        "Jinja2",
        "WTForms",
        "Node.js",
        "Express",
        "Socket.IO",
        "REST APIs with Swagger",
      ],
    },
    {
      name: "Front end",
      icon: IconKey.layout,
      items: [
        "HTML and CSS",
        "Tailwind CSS",
        "Bootstrap",
        "React",
        "Next.js",
        "React Hook Form",
        "Zod",
        "Zustand",
      ],
    },
    { name: "Mobile", icon: IconKey.smartphone, items: ["React Native (Expo)"] },
    {
      name: "Databases",
      icon: IconKey.database,
      items: ["PostgreSQL", "MongoDB", "Redis", "Supabase"],
    },
    {
      name: "AI",
      icon: IconKey.sparkles,
      items: [
        "LLM APIs (OpenAI, Gemini, Claude)",
        "Prompt engineering",
        "Tool calling",
        "RAG",
        "AI agents and multi-agent systems (Inngest AgentKit)",
        "Vercel AI SDK",
        "MCP",
        "Claude Code",
      ],
    },
    {
      name: "DevOps",
      icon: IconKey.cloud,
      items: [
        "Linux",
        "Git and GitHub",
        "Docker",
        "Nginx",
        "OpenTofu",
        "cloud-init",
        "Ansible",
        "Contabo",
        "Vercel",
        "Railway",
      ],
    },
    {
      name: "Security",
      icon: IconKey.shield,
      items: ["JWT", "RBAC", "2FA/OTP", "Rate limiting", "reCAPTCHA", "Audit logs", "IP blocking"],
    },
    {
      name: "Integrations",
      icon: IconKey.plug,
      items: ["WaafiPay", "WhatsApp", "SMS", "Email", "Cloudinary"],
    },
  ],
  education: [
    {
      title: "BSc in Computer Science",
      icon: IconKey.school,
      school: "Somali National University",
      period: "2026",
      isFinished: true,
    },
    {
      title: "Full-Stack and AI Engineering programme",
      icon: IconKey.bookOpen,
      school: "Dugsiiye",
      details: "Online, a two-year programme",
      period: "March 2025 – present",
      isFinished: false,
      notes:
        "I've completed all the courses and mentor-reviewed exercises, and the certificate is pending. It covered HTML, CSS, Tailwind, JavaScript, TypeScript, React, SQL and MongoDB, Node.js and Express, MERN, Next.js, React Native, Docker and VPS deployment, and SaaS engineering. It also covered AI engineering: LLM apps, RAG, multi-agent systems and agentic coding with Claude Code.",
    },
  ],
  contacts: [
    {
      kind: ContactKind.email,
      label: "Email",
      value: "injineerdaacad@gmail.com",
      href: "mailto:injineerdaacad@gmail.com",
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
    { kind: ContactKind.x, label: "X", value: "@injineerdaacad", href: X_URL },
    { kind: ContactKind.kalsooni, label: "Kalsooni", value: "kalsooni.com", href: KALSOONI_URL },
    {
      kind: ContactKind.kalsooniEmail,
      label: "Kalsooni email",
      value: "info@kalsooni.com",
      href: "mailto:info@kalsooni.com",
    },
  ],
  sameAs: [GITHUB_URL, LINKEDIN_URL, X_URL],
  siteSource: `${GITHUB_URL}/injineerdaacad.github.io`,
});
