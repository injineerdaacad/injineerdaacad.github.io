// Fixed addresses and lists that the content, the components and the metadata share.
export const SITE_URL = "https://injineerdaacad.dev";
export const HOME_PATH = "/";
export const SITEMAP_PATH = "/sitemap.xml";
export const MANIFEST_PATH = "/manifest.webmanifest";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const PROFILE_PHOTO_PATH = "/images/profile.jpg";
export const PROFILE_PHOTO_WEBP_PATH = "/images/profile.webp";
export const PROFILE_PHOTO_WIDTH = 800;
export const PROFILE_PHOTO_HEIGHT = 800;
export const AVATAR_PATH = "/images/avatar.jpg";
export const CONTENT_ID = "content";
export const MAILTO_SCHEME = "mailto:";
export const LIST_SEPARATOR = " · ";

// The same as --primary in globals.css, for the browser's own bar around the page.
export const THEME_COLOR_LIGHT = "#0f6b5f";
export const THEME_COLOR_DARK = "#3db5a2";

export const Locale = { en: "en", so: "so" } as const;
export type Locale = (typeof Locale)[keyof typeof Locale];

export const DEFAULT_LOCALE: Locale = Locale.en;

// Each page ends in a slash, so GitHub Pages serves /so/ from so/index.html.
export const LOCALE_PATHS: Record<Locale, string> = { [Locale.en]: HOME_PATH, [Locale.so]: "/so/" };

export const OG_LOCALES: Record<Locale, string> = { [Locale.en]: "en_US", [Locale.so]: "so_SO" };

export const OG_IMAGE_PATHS: Record<Locale, string> = {
  [Locale.en]: "/og-image.png",
  [Locale.so]: "/og-image-so.png",
};

export const ThemeMode = { light: "light", dark: "dark", system: "system" } as const;
export type ThemeMode = (typeof ThemeMode)[keyof typeof ThemeMode];

export const SectionId = {
  about: "about",
  kalsooni: "kalsooni",
  experience: "experience",
  projects: "projects",
  skills: "skills",
  education: "education",
  awards: "awards",
  contact: "contact",
} as const;
export type SectionId = (typeof SectionId)[keyof typeof SectionId];

export const SECTION_ORDER: readonly SectionId[] = Object.values(SectionId);

export const LinkKind = {
  code: "code",
  live: "live",
} as const;
export type LinkKind = (typeof LinkKind)[keyof typeof LinkKind];

export const JobKind = {
  founder: "founder",
  employee: "employee",
  intern: "intern",
} as const;
export type JobKind = (typeof JobKind)[keyof typeof JobKind];

export const ContactKind = {
  email: "email",
  siteEmail: "site_email",
  linkedIn: "linked_in",
  gitHub: "git_hub",
  x: "x",
  kalsooniEmail: "kalsooni_email",
} as const;
export type ContactKind = (typeof ContactKind)[keyof typeof ContactKind];

export const IconKey = {
  vote: "vote",
  bus: "bus",
  heartPulse: "heart_pulse",
  tag: "tag",
  plane: "plane",
  ticketsPlane: "tickets_plane",
  graduationCap: "graduation_cap",
  school: "school",
  bookOpen: "book_open",
  layers: "layers",
  code: "code",
  server: "server",
  layout: "layout",
  smartphone: "smartphone",
  database: "database",
  sparkles: "sparkles",
  cloud: "cloud",
  shield: "shield",
  plug: "plug",
  medal: "medal",
  badgeCheck: "badge_check",
  award: "award",
} as const;
export type IconKey = (typeof IconKey)[keyof typeof IconKey];
