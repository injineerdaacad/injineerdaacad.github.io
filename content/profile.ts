// What the site says about me, taken from my CV, my GitHub and LinkedIn profiles and my certificates.
import { ContactKind, IconKey, JobKind, LinkKind } from "./constants";
import { profileSchema } from "./schema";

const GITHUB_URL = "https://github.com/injineerdaacad";
const LINKEDIN_URL = "https://www.linkedin.com/in/injineerdaacad";
const X_URL = "https://x.com/injineerdaacad";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61597372049055";
const KALSOONI_URL = "https://kalsooni.com";

// Each name exactly as the CV and every other profile write it.
const KALSOONI = "Kalsooni ICT Solutions";
const BULAAL = "Bulaal Consultancy";
const TASKPLETE = "Taskplete ICT";
const SNU = "Somali National University (SNU)";
const DUGSIIYE = "Dugsiiye";
const AL_IMRA = "Al-Imra Primary & Secondary School";

const LOGOS = {
  kalsooni: { src: "/images/logos/kalsooni.svg", alt: KALSOONI, width: 224, height: 64 },
  bulaal: { src: "/images/logos/bulaal.png", alt: BULAAL, width: 108, height: 108 },
  taskplete: { src: "/images/logos/taskplete.png", alt: TASKPLETE, width: 252, height: 40 },
  snu: { src: "/images/logos/snu.png", alt: SNU, width: 252, height: 68 },
  dugsiiye: { src: "/images/logos/dugsiiye.png", alt: DUGSIIYE, width: 108, height: 108 },
  alImra: { src: "/images/logos/al-imra.jpg", alt: AL_IMRA, width: 107, height: 108 },
} as const;

const DUGSIIYE_EXERCISE =
  "I built it as an exercise in the AI engineering part of my Dugsiiye programme.";

export const profile = profileSchema.parse({
  person: {
    name: "Mohamed Ahmed Yusuf",
    alias: "Eng. Honest",
    knownAs: "Known as Eng. Honest (Injineer Daacad in Somali)",
    alternateNames: [
      "Eng. Honest",
      "Injineer Daacad",
      "injineerdaacad",
      "Mohamed Ahmed Yuusuf",
      "Maxamed Axmed Yuusuf",
      "Eng. Mohamed Ahmed Yusuf",
    ],
    role: "Full-Stack, AI & DevOps Engineer",
    city: "Mogadishu",
    country: "Somalia",
    languages: [
      { label: "Somali (native)", code: "so" },
      { label: "English", code: "en" },
    ],
    email: "injineerdaacad@gmail.com",
    handle: "injineerdaacad",
  },
  summary:
    "I'm Mohamed Ahmed Yusuf (Eng. Honest), a Full-Stack, AI & DevOps Engineer in Mogadishu, Somalia, and the founder of Kalsooni ICT Solutions. I build ERP systems and the apps that use them.",
  intro: [
    "I build business software: ERP systems, the APIs behind them, and the web and mobile apps that use them. I work in Python with Flask, and in TypeScript with the MERN stack, Next.js and React Native. Most of my work is on the back end: accounting, HR, reports, REST APIs, payments and security.",
    "I'm a full-stack and DevOps engineer at Bulaal Consultancy, and I founded Kalsooni ICT Solutions to build Kalsooni, an ERP sold as a subscription to businesses in Somalia. Before that I spent a year and a half at Taskplete ICT on InfinitiERP, where I was the main developer of the airline and travel agency products.",
  ],
  now: [`Founder, ${KALSOONI}`, `Full-Stack & DevOps Engineer, ${BULAAL}`],
  openTo: "I'm open to work on ERP systems, SaaS products, and full-stack or AI applications.",
  kalsooni: {
    company: KALSOONI,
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
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL, one database per customer",
      "Prisma",
      "Better Auth",
      "Redis",
      "BullMQ",
      "Bun",
      "Docker Compose",
      "Nginx",
    ],
    stackNote:
      "It's hosted on Contabo. I first wrote the server setup as code with OpenTofu, cloud-init and Ansible, then replaced it with one Docker Compose setup behind Nginx, which is simpler for a small team to run.",
    website: { label: "kalsooni.com", href: KALSOONI_URL, isLive: false },
  },
  experience: [
    {
      kind: JobKind.founder,
      company: KALSOONI,
      role: "Founder",
      period: "Nov 2026 – present",
      terms: "Self-employed · Hybrid",
      isCurrent: true,
      logo: LOGOS.kalsooni,
      summary:
        "I founded the company to build Kalsooni, the ERP above. I designed its architecture, made a full brand kit and drafted the legal documents: terms of service, privacy policy, SLA, data processing agreement and contracts.",
    },
    {
      kind: JobKind.employee,
      company: BULAAL,
      role: "Full-Stack & DevOps Engineer",
      period: "Nov 2026 – present",
      terms: "Full-time · Hybrid",
      isCurrent: true,
      logo: LOGOS.bulaal,
      summary:
        "A software consultancy in Mogadishu. I develop and maintain its ERP systems, and look after deployment and the servers. I built an MCP server that lets AI assistants such as Claude and ChatGPT work with the ERP securely, with OAuth login and role-based access.",
    },
    {
      kind: JobKind.employee,
      company: TASKPLETE,
      role: "Full-Stack Developer, InfinitiERP",
      period: "May 2025 – Oct 2026",
      terms: "Intern May – Oct 2025, then full-time · Hybrid",
      isCurrent: false,
      logo: LOGOS.taskplete,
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
      company: SNU,
      role: "Software Development Intern, ICT Software Section",
      period: "Feb 2026 – Aug 2026",
      terms: "Internship · Hybrid",
      isCurrent: false,
      logo: LOGOS.snu,
      summary:
        "I worked under supervision on the university's education system, built with Flask and PostgreSQL, with more than 100 commits. My main work was the result-approval workflow, so each faculty can approve and publish only its own students' results. I also tested changes, documented the modules I worked on, and helped with routine Linux and Contabo deployment checks.",
    },
  ],
  projects: [
    {
      name: "Online Voting System",
      icon: IconKey.vote,
      summary:
        "An election platform for Somali National University, with an admin dashboard, a student mobile app and a shared API.",
      points: [
        "Each student can vote once in an election, and the database itself enforces it.",
        "Results update live over Socket.IO.",
        "An AI assistant in the student app answers from predefined and election-specific answers first, then falls back to Gemini, with caching and a daily limit.",
        "Three user roles, each with its own access.",
        "It runs on Vercel behind Cloudflare.",
      ],
      stack: [
        "Node.js",
        "Express",
        "MongoDB",
        "Socket.IO",
        "JWT",
        "React",
        "TypeScript",
        "Expo",
        "Gemini",
      ],
      links: [
        { kind: LinkKind.code, label: "Code", href: `${GITHUB_URL}/online-voting-system` },
        { kind: LinkKind.live, label: "Admin dashboard", href: "https://ovs.injineerdaacad.dev" },
        {
          kind: LinkKind.live,
          label: "Student app (web)",
          href: "https://vote.injineerdaacad.dev",
        },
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
      stack: ["React", "Vite", "Tailwind CSS", "Supabase"],
      links: [
        { kind: LinkKind.code, label: "Code", href: `${GITHUB_URL}/sits` },
        { kind: LinkKind.live, label: "Live site", href: "https://sits.injineerdaacad.dev" },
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
      stack: ["Next.js", "TypeScript", "Vercel AI SDK", "Gemini", "RAG"],
      links: [{ kind: LinkKind.code, label: "Code", href: `${GITHUB_URL}/livestock-doctor` }],
    },
    {
      name: "Price Agent",
      icon: IconKey.tag,
      summary: `A shopping price comparison agent that finds real sellers and prices. ${DUGSIIYE_EXERCISE}`,
      points: [
        "A multi-agent pipeline in six stages: product understanding, search, verification, matching, normalisation and ranking.",
        "Every result is checked against a real web page before it's shown, to cut down on made-up sellers and prices.",
      ],
      stack: ["Next.js", "TypeScript", "Inngest AgentKit", "Gemini", "Serper"],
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
      school: SNU,
      logo: LOGOS.snu,
      period: "Sep 2021 – Feb 2026",
      isFinished: true,
    },
    {
      title: "Full-Stack and AI Engineering programme",
      icon: IconKey.bookOpen,
      school: DUGSIIYE,
      logo: LOGOS.dugsiiye,
      details: "Online, a two-year programme",
      period: "Mar 2025 – Feb 2027",
      isFinished: false,
      notes:
        "I've completed all the courses and mentor-reviewed exercises, and the certificate is pending. It covered HTML, CSS, Tailwind, JavaScript, TypeScript, React, SQL and MongoDB, Node.js and Express, MERN, Next.js, React Native, Docker and VPS deployment, and SaaS engineering. It also covered AI engineering: LLM apps, RAG, multi-agent systems and agentic coding with Claude Code.",
    },
    {
      title: "Secondary school",
      icon: IconKey.school,
      school: AL_IMRA,
      logo: LOGOS.alImra,
      period: "2021",
      isFinished: true,
    },
  ],
  awards: [
    {
      title: "Dugsiiye scholarship",
      icon: IconKey.medal,
      issuer: DUGSIIYE,
      logo: LOGOS.dugsiiye,
      issueDate: "Mar 2025",
      notes: "I was one of the six scholarship winners Dugsiiye named.",
    },
    {
      title: "Internship completion certificate",
      icon: IconKey.badgeCheck,
      issuer: TASKPLETE,
      logo: LOGOS.taskplete,
      issueDate: "Oct 2025",
      notes:
        "For six months as a Full-Stack Developer, from May to October 2025, on both the front end and the back end.",
    },
    {
      title: "Certificate of honour",
      icon: IconKey.award,
      issuer: AL_IMRA,
      logo: LOGOS.alImra,
      issueDate: "2021",
      notes: "Best student in the class.",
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
    {
      kind: ContactKind.kalsooniEmail,
      label: "Kalsooni email",
      value: "info@kalsooni.com",
      href: "mailto:info@kalsooni.com",
    },
  ],
  sameAs: [GITHUB_URL, LINKEDIN_URL, X_URL, FACEBOOK_URL],
  siteSource: `${GITHUB_URL}/injineerdaacad.github.io`,
});
