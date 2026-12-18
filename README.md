# injineerdaacad.dev

My personal website: who I am, the work I've done, and how to reach me. It lives at [injineerdaacad.dev](https://injineerdaacad.dev).

It's one page in English at `/` and the same page in Somali at `/so/`, built ahead of time into plain HTML. There's no server, no database, no analytics and no trackers.

![Next.js](https://img.shields.io/badge/Next.js-16.4-0f6b5f?style=flat&logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-6.0-1f5ea6?style=flat&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-9e500a?style=flat&logo=tailwindcss&logoColor=white) ![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Actions-6b4a9e?style=flat&logo=githubpages&logoColor=white)

## What's on it

1. **About:** a short introduction and my photo.
2. **Kalsooni:** the ERP my company is building, in plain words.
3. **Experience:** Kalsooni ICT Solutions, Bulaal Consultancy, Taskplete and Somali National University (SNU), each with its logo, then my part in each area of InfinitiERP in a table.
4. **Projects:** the Online Voting System, SITS, Livestock Doctor and Price Agent, each with its stack and links.
5. **Skills** and **Education**, newest first.
6. **Certificates and awards:** newest first, named only; the documents themselves are never published.
7. **Contact**.

Everything it says comes from my CV and `profiles.md` in my career notes, then my GitHub and LinkedIn profiles and my certificates. Names and dates match my other profiles exactly.

My name is written one way in each language, with the title and the nickname: **Eng. Mohamed Ahmed Yusuf (Engineer Honest)** in English and **Injineer Maxamed Axmed Yuusuf (Injineer Daacad)** in Somali. The English page shows only the English form; the Somali page gives the English form once too. The data for search engines lists every form, with and without the title, so a search in either language finds both. Both pages link to each other with `hreflang`, and both are in the sitemap.

## Stack

| Part            | Choice                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------- |
| Framework       | Next.js 16.4.6 (App Router) with `output: "export"`, so it builds to static files in `out/` |
| UI              | React 19.3.1, Lucide icons                                                                  |
| Language        | TypeScript 6.0.3, strict                                                                    |
| Content         | Typed with Zod 4 and checked when the site is built                                         |
| Styling         | Tailwind CSS 4.3.3, with light, dark and system themes                                      |
| Lint and format | Biome 2.6.4                                                                                 |
| Package manager | Bun 1.4.4                                                                                   |
| Hosting         | GitHub Pages, deployed by GitHub Actions on every push to `main`                            |
| Domain          | `injineerdaacad.dev`                                                                        |

Versions are pinned exactly. Installs never run a package's own scripts (`--ignore-scripts`).

The site follows the same rules and design as Kalsooni. The colours are Kalsooni ICT Solutions' tokens, red is never used, and the UI rules below say the rest. Inter and Plus Jakarta Sans are downloaded once at build time and served from the site itself.

## UI rules

The same seven rules, in the same words, as in Kalsooni's repositories (2026-12-18):

1. No white or black background or text anywhere, in light or dark mode: every colour comes from the theme's tokens (the site's own colours). Only printed paper is white. `bun run check:colours` fails a white or black colour in the code.
2. Cards side by side never share a colour; each card takes its icon's tone.
3. Every card in a group has the same shape: a one-line title and the same number of short lines of text, so a row ends level.
4. Rows fill by count: 1 full width, 2 or 4 in two columns, 3, 6 or 9 in three; no card alone on a row.
5. One order everywhere for the same list (menus, cards, footer, tables), and lists of modules follow the ERP's order: Selling, Buying, Stock, POS, Accounting, HR, Attendance, Payroll, Settings.
6. Nothing overflows or wraps badly; the top menu fits one row on a desktop.
7. Words are plain business language a customer understands, in both languages.

`components/list-grid.ts` picks a group's columns by its count, and its test checks every list on both pages. The top menu stays on one row from 1024 px up in both languages; on a phone it scrolls sideways.

`tools/colours.config.ts` lists the files allowed white or black, each with its reason. Today there are none.

## Layout

```
app/
  (en)/                 the English page at /, with its own root layout (lang="en")
  (so)/so/              the Somali page at /so/, with its own root layout (lang="so")
  global-not-found.tsx  the 404 page
  robots.ts             robots.txt
  sitemap.ts            sitemap.xml, both pages
  icon.svg              the browser tab's icon
  globals.css           colour tokens and base rules
components/             the sections and the pieces they share (cards, tables, buttons, theme and language switches)
content/
  facts.ts              what reads the same in both languages: names, addresses, logos, stacks
  profile-en.ts         what the English page says about me
  profile-so.ts         what the Somali page says about me
  messages-en.ts        the English words on buttons, headings and labels
  messages-so.ts        the Somali words on buttons, headings and labels
  locales.ts            picks a page's profile and words by its language
  schema.ts             the Zod schemas the content is checked against
  constants.ts          fixed lists and addresses
public/
  CNAME                 the custom domain, carried into every build
  images/icons/         the logo as PNG files, for phones and search engines
  manifest.webmanifest  my name and logo when the site is added to a phone's home screen
  og-image.png          the picture English link previews show
  og-image-so.png       the picture Somali link previews show
  images/               my photos, and the logos of the places I've worked and studied
tools/
  check-colours.ts      bun run check:colours: no white or black colour in the code
  colours.config.ts     the files allowed white or black, each with its reason
.github/workflows/
  pages.yml        build and publish to GitHub Pages
```

To change what the site says, edit `content/profile-en.ts` and `content/profile-so.ts` together, and `content/facts.ts` for anything both share. If something doesn't match its schema, the build stops and says which field is wrong.

## Running it locally

```bash
bun install --ignore-scripts
bun dev                 # http://localhost:3004
bun run check           # Biome (lint and format), then the colour check
bun run typecheck       # route types, then tsc
bun test                # the card grid and GitHub date tests
bun run build           # static files go to out/
```

## Publishing

`.github/workflows/pages.yml` builds the site and deploys it to GitHub Pages on every push to `main`. Its actions are pinned by commit SHA, and it asks only for the permissions Pages needs.

Today the repository is served the old way, straight from the `main` branch. Before this site's branch is merged:

1. Open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Merge the branch into `main`. The workflow builds the site and publishes it.

The custom domain is kept in the Pages settings, and `public/CNAME` carries it into every build too. The `CNAME` at the root stays only so the branch-served site keeps its domain until the switch; it can go once Actions publishes the site.

## Contact

- Email: injineerdaacad@gmail.com
- LinkedIn: [linkedin.com/in/injineerdaacad](https://www.linkedin.com/in/injineerdaacad)
- GitHub: [github.com/injineerdaacad](https://github.com/injineerdaacad)
- X: [@injineerdaacad](https://x.com/injineerdaacad)
