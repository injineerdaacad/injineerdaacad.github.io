// The shape of the site's content, checked with Zod when the site is built.
import { z } from "zod";
import { ContactKind, IconKey, JobKind, LinkKind } from "./constants";

const textSchema = z.string().trim().min(1);
const httpsUrlSchema = z.url({ protocol: /^https$/ });
const mailtoSchema = z.string().regex(/^mailto:[^@\s]+@[^@\s]+\.[^@\s]+$/);
const logoPathSchema = z.string().regex(/^\/images\/logos\/[a-z0-9-]+\.(?:png|jpg|svg)$/);

const linkSchema = z.object({
  kind: z.enum(LinkKind),
  label: textSchema,
  href: httpsUrlSchema,
});
export type LinkInput = z.infer<typeof linkSchema>;

const factSchema = z.object({
  label: textSchema,
  value: textSchema,
});

const logoSchema = z.object({
  src: logoPathSchema,
  alt: textSchema,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});
export type LogoInput = z.infer<typeof logoSchema>;

const localeCodeSchema = z.string().regex(/^[a-z]{2}$/);

const languageSchema = z.object({
  label: textSchema,
  code: localeCodeSchema,
});

// No given or family name: Somali names are patronymic, so the last name isn't a surname.
// Only the Somali page names the other language's form; the English page never shows the Somali name.
const personSchema = z.object({
  name: textSchema,
  alias: textSchema,
  otherLanguageName: z
    .object({ label: textSchema, name: textSchema, code: localeCodeSchema })
    .optional(),
  role: textSchema,
  city: textSchema,
  country: textSchema,
  languages: z.array(languageSchema).min(1),
  email: z.email(),
  handle: textSchema,
});

const websiteSchema = z.object({
  label: textSchema,
  href: httpsUrlSchema,
  isLive: z.boolean(),
});

const kalsooniSchema = z.object({
  company: textSchema,
  logo: logoSchema,
  role: textSchema,
  place: textSchema,
  period: textSchema,
  about: textSchema,
  facts: z.array(factSchema).min(1),
  status: textSchema,
  progress: textSchema,
  stack: z.array(textSchema).min(1),
  stackNote: textSchema,
  website: websiteSchema,
});

const highlightSchema = z.object({
  name: textSchema,
  icon: z.enum(IconKey),
  text: textSchema,
  commits: z.number().int().positive().optional(),
});
export type HighlightInput = z.infer<typeof highlightSchema>;

const jobSchema = z.object({
  kind: z.enum(JobKind),
  company: textSchema,
  role: textSchema,
  period: textSchema,
  terms: textSchema,
  isCurrent: z.boolean(),
  logo: logoSchema.optional(),
  summary: textSchema,
  highlights: z.array(highlightSchema).default([]),
});

const projectSchema = z.object({
  name: textSchema,
  icon: z.enum(IconKey),
  summary: textSchema,
  points: z.array(textSchema).min(1),
  stack: z.array(textSchema).min(1),
  links: z.array(linkSchema).min(1),
  isSmall: z.boolean(),
});
export type ProjectInput = z.infer<typeof projectSchema>;

const skillGroupSchema = z.object({
  name: textSchema,
  icon: z.enum(IconKey),
  items: z.array(textSchema).min(1),
});

const studySchema = z.object({
  title: textSchema,
  icon: z.enum(IconKey),
  school: textSchema,
  logo: logoSchema.optional(),
  details: z.string().trim().default(""),
  period: textSchema,
  isFinished: z.boolean(),
  notes: textSchema,
});

const awardSchema = z.object({
  title: textSchema,
  icon: z.enum(IconKey),
  issuer: textSchema,
  logo: logoSchema.optional(),
  issueDate: textSchema,
  notes: textSchema,
});

const contactSchema = z.object({
  kind: z.enum(ContactKind),
  label: textSchema,
  value: textSchema,
  href: z.union([httpsUrlSchema, mailtoSchema]),
});

export const profileSchema = z.object({
  person: personSchema,
  pageTitle: textSchema,
  summary: textSchema,
  intro: z.array(textSchema).min(1),
  now: z.array(textSchema).min(1),
  openTo: textSchema,
  kalsooni: kalsooniSchema,
  experience: z.array(jobSchema).min(1),
  projects: z.array(projectSchema).min(1),
  skills: z.array(skillGroupSchema).min(1),
  education: z.array(studySchema).min(1),
  awards: z.array(awardSchema).min(1),
  contacts: z.array(contactSchema).min(1),
  siteSource: httpsUrlSchema,
});
export type ProfileInput = z.infer<typeof profileSchema>;
