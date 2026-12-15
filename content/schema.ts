// The shape of the site's content, checked with Zod when the site is built.
import { z } from "zod";
import { ContactKind, IconKey, JobKind, LinkKind } from "./constants";

const textSchema = z.string().trim().min(1);
const httpsUrlSchema = z.url({ protocol: /^https$/ });
const mailtoSchema = z.string().regex(/^mailto:[^@\s]+@[^@\s]+\.[^@\s]+$/);

export const linkSchema = z.object({
  kind: z.enum(LinkKind),
  label: textSchema,
  href: httpsUrlSchema,
});
export type LinkInput = z.infer<typeof linkSchema>;

export const factSchema = z.object({
  label: textSchema,
  value: textSchema,
});
export type FactInput = z.infer<typeof factSchema>;

export const personSchema = z.object({
  name: textSchema,
  givenName: textSchema,
  familyName: textSchema,
  alias: textSchema,
  role: textSchema,
  location: textSchema,
  email: z.email(),
  handle: textSchema,
});
export type PersonInput = z.infer<typeof personSchema>;

export const kalsooniSchema = z.object({
  company: textSchema,
  role: textSchema,
  period: textSchema,
  about: textSchema,
  facts: z.array(factSchema).min(1),
  status: textSchema,
  progress: textSchema,
  stack: z.array(textSchema).min(1),
  stackNote: textSchema,
  website: linkSchema,
});
export type KalsooniInput = z.infer<typeof kalsooniSchema>;

export const highlightSchema = z.object({
  name: textSchema,
  icon: z.enum(IconKey),
  text: textSchema,
});
export type HighlightInput = z.infer<typeof highlightSchema>;

export const jobSchema = z.object({
  kind: z.enum(JobKind),
  company: textSchema,
  role: textSchema,
  period: textSchema,
  terms: textSchema,
  isCurrent: z.boolean(),
  summary: textSchema,
  highlights: z.array(highlightSchema).default([]),
});
export type JobInput = z.infer<typeof jobSchema>;

export const projectSchema = z.object({
  name: textSchema,
  icon: z.enum(IconKey),
  summary: textSchema,
  points: z.array(textSchema).min(1),
  stack: z.array(textSchema).min(1),
  links: z.array(linkSchema).min(1),
});
export type ProjectInput = z.infer<typeof projectSchema>;

export const skillGroupSchema = z.object({
  name: textSchema,
  icon: z.enum(IconKey),
  items: z.array(textSchema).min(1),
});
export type SkillGroupInput = z.infer<typeof skillGroupSchema>;

export const studySchema = z.object({
  title: textSchema,
  icon: z.enum(IconKey),
  school: textSchema,
  details: z.string().trim().default(""),
  period: textSchema,
  isFinished: z.boolean(),
  notes: z.string().trim().default(""),
});
export type StudyInput = z.infer<typeof studySchema>;

export const contactSchema = z.object({
  kind: z.enum(ContactKind),
  label: textSchema,
  value: textSchema,
  href: z.union([httpsUrlSchema, mailtoSchema]),
});
export type ContactInput = z.infer<typeof contactSchema>;

export const profileSchema = z.object({
  person: personSchema,
  summary: textSchema,
  intro: textSchema,
  now: z.array(textSchema).min(1),
  openTo: textSchema,
  kalsooni: kalsooniSchema,
  experience: z.array(jobSchema).min(1),
  projects: z.array(projectSchema).min(1),
  skills: z.array(skillGroupSchema).min(1),
  education: z.array(studySchema).min(1),
  contacts: z.array(contactSchema).min(1),
  sameAs: z.array(httpsUrlSchema),
  siteSource: httpsUrlSchema,
});
export type ProfileInput = z.infer<typeof profileSchema>;
