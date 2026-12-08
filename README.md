# injineerdaacad.dev

My personal website: who I am, the work I've done, and how to reach me. It will live at [injineerdaacad.dev](https://injineerdaacad.dev).

> **Status:** I'm still building it. For now this page is what you'll see at the domain. The full site comes next.

**Stack:** Next.js · TypeScript · Tailwind CSS

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white) ![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat&logo=githubpages&logoColor=white)

## What will be on it

1. **About:** a short intro. I'm a full-stack, AI and DevOps engineer in Mogadishu.
2. **Experience:** Kalsooni ICT Solutions → Bulaal Consultancy → Taskplete ICT → Somali National University.
3. **Projects:** InfinitiERP (airline, travel agency and education products), the Online Voting System, SITS, and my AI tools.
4. **Skills:** Python/Flask → MERN → Next.js → React Native → PostgreSQL, plus DevOps and AI.
5. **Education:** BSc in Computer Science (SNU) and the Dugsiiye Full-Stack & AI programme.
6. **Contact:** email, LinkedIn, GitHub, and my CV to download.

## Stack

| Part | Choice |
|---|---|
| Framework | Next.js (App Router) with `output: 'export'`, so it builds to plain static HTML |
| Language | TypeScript |
| Styling | Tailwind CSS, with light and dark mode |
| Hosting | GitHub Pages, deployed by GitHub Actions on every push to `main` |
| Domain | `injineerdaacad.dev` on Cloudflare, with HTTPS |

I picked Next.js because it's part of my day-to-day stack, so the site's code is also a sample of how I work. A static export means there's no server to run or pay for.

## Planned layout

```
app/
  layout.tsx       # fonts, metadata, theme
  page.tsx         # the single page with all sections
components/        # Hero, Experience, Projects, Skills, Education, Contact
content/           # experience, projects and skills as typed data
public/
  cv.pdf
  CNAME
.github/workflows/
  deploy.yml       # build and publish to GitHub Pages
```

## Running it locally (once the code is in)

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static files go to out/
```

## Contact

- Email: injineerdaacad@gmail.com
- LinkedIn: [linkedin.com/in/injineerdaacad](https://www.linkedin.com/in/injineerdaacad)
- GitHub: [github.com/injineerdaacad](https://github.com/injineerdaacad)
- X: [@injineerdaacad](https://x.com/injineerdaacad)
