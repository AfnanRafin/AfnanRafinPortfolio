# Afnan Rafin — Portfolio

Personal portfolio website for **Afnan Rafin** (Software Engineer, Python Developer, CSE Undergraduate at NITER, and Professional Esports Gamer), built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and monochrome SVG icons (`lucide-react` & `simple-icons`).

## Sections

- **Hero & Bio** — Introduction, circular portrait lightbox, and quick social links
- **Work Experience** — Split-rail timeline layout (editable in code)
- **Achievements** — Highlights for Esports & Academic milestones (editable in code)
- **Skills** — Monochrome-indexed stack across Languages, Frontend, Backend, Databases, and Tools
- **Projects** — Reserved project cards & GitHub link (editable in code)
- **Leadership** — NITER Computer Club (NCC) timeline progression
- **Education** — NITER (B.Sc. in CSE) & Dhaka Imperial College (HSC Science, GPA 5.00)
- **Contact Me** — Gmail compose integration, WhatsApp, Discord copy-to-clipboard, socials & CV modal

## Quick Customization

All content, links, and reserved entries live in a single typed file:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)

### Adding Work Experience, Achievements, or Projects
Open `src/data/portfolio.ts` and uncomment or edit the template items inside:
- `workExperience`
- `achievements`
- `projects`

### Adding Your CV / Resume
1. Place your PDF file at `public/resume.pdf`.
2. In `src/data/portfolio.ts`, set `resume.url` to `"/resume.pdf"`.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build & Type Check

```bash
npm run typecheck
npm run build
```

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the default Next.js framework preset and click **Deploy**.
