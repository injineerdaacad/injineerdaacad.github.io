# injineerdaacad.dev

My personal website: who I am, the work I've done, and how to reach me. It lives at [injineerdaacad.dev](https://injineerdaacad.dev).

It's one page in English at `/` and the same page in Somali at `/so/`, built ahead of time into plain HTML. There's no server, no database, no analytics and no trackers.

![Next.js](https://img.shields.io/badge/Next.js-16.4-0f6b5f?style=flat&logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-6.0-1f5ea6?style=flat&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-9e500a?style=flat&logo=tailwindcss&logoColor=white) ![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Actions-6b4a9e?style=flat&logo=githubpages&logoColor=white)

The page has About, Kalsooni, Experience, Projects, Skills, Education, Certificates and awards, and Contact. Certificates are named only; the documents themselves are never published.

It's built with Next.js 16 as a static export, React 19, TypeScript, Tailwind CSS 4 and Zod 4, checked with Biome and run with Bun. Versions are pinned exactly, and installs never run a package's own scripts.

## Changing what it says

Edit `content/profile-en.ts` and `content/profile-so.ts` together, and `content/facts.ts` for anything both share. The words on buttons, headings and labels are in `content/messages-en.ts` and `content/messages-so.ts`. Zod checks all of it when the site is built: if something doesn't match its schema, the build stops and says which field is wrong.

My name is written one way in each language, with the title and the nickname: **Eng. Mohamed Ahmed Yusuf (Engineer Honest)** in English and **Injineer Maxamed Axmed Yuusuf (Injineer Daacad)** in Somali. The English page shows only the English form; the Somali page gives the English form once too. The data for search engines lists the other forms, so a search in either language finds the site.

## Design

The site has its own design. Its colours are tokens in `app/globals.css`, for light and dark, and the switch offers Light, Dark and System. Inter and Plus Jakarta Sans are downloaded at build time and served from the site itself.

- No colour is pure white or black. `bun run check:colours` fails one, and `tools/colours.config.ts` lists the files allowed one, each with its reason. Today there are none.
- `components/list-grid.ts` picks a group's columns by its count, so no card sits alone on a row. Its test checks every list on both pages.

## Running it locally

```bash
bun install --frozen-lockfile --ignore-scripts
bun dev                 # http://localhost:3004
bun run check           # Biome (lint and format), then the colour check
bun run typecheck       # route types, then tsc
bun test
bun run build           # static files go to out/
```

## Publishing

`.github/workflows/pages.yml` builds the site on every pull request, as a check. On a push to `main`, and once a day so each project's GitHub stars stay fresh, it builds the site again and publishes it to GitHub Pages. Its actions are pinned by commit SHA, and it asks only for the permissions Pages needs.

The custom domain is set in the repository's Pages settings, and `public/CNAME` carries it into every build.

## Contact

- Email: injineerdaacad@gmail.com
- LinkedIn: [linkedin.com/in/injineerdaacad](https://www.linkedin.com/in/injineerdaacad)
- GitHub: [github.com/injineerdaacad](https://github.com/injineerdaacad)
- X: [@injineerdaacad](https://x.com/injineerdaacad)

## Licence

The code, the text and the photos are mine; see [LICENSE](LICENSE). The logos of other organisations belong to their owners.
