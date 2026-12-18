// What reads the same on every page: names, addresses, logos, stacks and tools.

export const GITHUB_URL = "https://github.com/injineerdaacad";
export const LINKEDIN_URL = "https://www.linkedin.com/in/injineerdaacad";
export const X_URL = "https://x.com/injineerdaacad";
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61597372049055";
export const EMAIL = "injineerdaacad@gmail.com";
export const SITE_EMAIL = "info@injineerdaacad.dev";
export const HANDLE = "injineerdaacad";
export const KALSOONI_EMAIL = "info@kalsooni.com";

export const SAME_AS = [GITHUB_URL, LINKEDIN_URL, X_URL, FACEBOOK_URL];

// The owner's name rule: shown with the title everywhere, in each page's language, never a fourth name.
export const PERSON_NAME = "Eng. Mohamed Ahmed Yusuf";
export const PERSON_ALTERNATE_NAMES = [
  "Mohamed Ahmed Yusuf",
  "Eng. Honest",
  "Engineer Honest",
  "Injineer Maxamed Axmed Yuusuf",
  "Maxamed Axmed Yuusuf",
  "Injineer Daacad",
  HANDLE,
];
export const PERSON_CITY = "Mogadishu";
export const PERSON_COUNTRY_CODE = "SO";
export const SPOKEN_LANGUAGE_CODES = ["so", "en"];

// Each organisation's own name for itself, the same on every profile.
export const Organisation = {
  kalsooni: {
    name: "Kalsooni ICT Solutions",
    url: "https://kalsooni.com",
    domain: "kalsooni.com",
    locality: "Taleh, Hodan, Mogadishu",
    isLive: false,
  },
  bulaal: { name: "Bulaal Consultancy", url: "https://www.bulaal.com" },
  taskplete: { name: "Taskplete" },
  snu: {
    name: "Somali National University (SNU)",
    somaliName: "Jaamacadda Ummadda Soomaaliyeed (SNU)",
    url: "https://snu.edu.so",
  },
  dugsiiye: { name: "Dugsiiye", url: "https://dugsiiye.com" },
  alImra: { name: "Al-Imra Primary & Secondary School", locality: "Hodan, Mogadishu" },
} as const;

export const DEGREE_NAME = "BSc in Computer Science";

export const LOGO_FILES = {
  kalsooni: { src: "/images/logos/kalsooni.svg", width: 224, height: 64 },
  bulaal: { src: "/images/logos/bulaal.png", width: 108, height: 108 },
  taskplete: { src: "/images/logos/taskplete.png", width: 252, height: 40 },
  snu: { src: "/images/logos/snu.png", width: 252, height: 68 },
  dugsiiye: { src: "/images/logos/dugsiiye.png", width: 108, height: 108 },
  alImra: { src: "/images/logos/al-imra.jpg", width: 107, height: 108 },
} as const;

export const ProjectUrl = {
  ovsCode: `${GITHUB_URL}/online-voting-system`,
  ovsAdmin: "https://ovs.injineerdaacad.dev",
  ovsStudents: "https://vote.injineerdaacad.dev",
  sitsCode: `${GITHUB_URL}/sits`,
  sitsLive: "https://sits.injineerdaacad.dev",
  livestockDoctorCode: `${GITHUB_URL}/livestock-doctor`,
  priceAgentCode: `${GITHUB_URL}/price-agent`,
} as const;

export const KALSOONI_STACK = [
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "Prisma",
  "Better Auth",
  "Redis",
  "BullMQ",
  "Bun",
  "Docker Compose",
  "Nginx",
];

export const DUGSIIYE_TOPICS = [
  "HTML",
  "CSS",
  "Tailwind",
  "JavaScript",
  "TypeScript",
  "React",
  "SQL",
  "MongoDB",
  "Node.js",
  "Express",
  "MERN",
  "Next.js",
  "React Native",
  "Docker",
  "VPS deployment",
  "SaaS engineering",
  "LLM apps",
  "RAG",
  "Multi-agent systems",
  "Claude Code",
];

export const ProjectStack = {
  ovs: [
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
  sits: ["React", "Vite", "Tailwind CSS", "Supabase"],
  livestockDoctor: ["Next.js", "TypeScript", "Vercel AI SDK", "Gemini", "RAG"],
  priceAgent: ["Next.js", "TypeScript", "Inngest AgentKit", "Gemini", "Serper"],
} as const;

export const SkillItems = {
  programmingLanguages: ["Python", "JavaScript", "TypeScript", "SQL", "Bash"],
  backEnd: [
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
  frontEnd: [
    "HTML and CSS",
    "Tailwind CSS",
    "Bootstrap",
    "React",
    "Next.js",
    "React Hook Form",
    "Zod",
    "Zustand",
  ],
  mobile: ["React Native (Expo)"],
  databases: ["PostgreSQL", "MongoDB", "Redis", "Supabase"],
  ai: [
    "LLM APIs (OpenAI, Gemini, Claude)",
    "Prompt engineering",
    "Tool calling",
    "RAG",
    "AI agents and multi-agent systems (Inngest AgentKit)",
    "Vercel AI SDK",
    "MCP",
    "Claude Code",
  ],
  devOps: [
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
  security: ["JWT", "RBAC", "2FA/OTP", "Rate limiting", "reCAPTCHA", "Audit logs", "IP blocking"],
  integrations: ["WaafiPay", "WhatsApp", "SMS", "Email", "Cloudinary"],
} as const;
