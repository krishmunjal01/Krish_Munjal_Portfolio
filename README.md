# krishmunjal.dev

Source code for my personal portfolio site, live at [krishmunjal.dev](https://krishmunjal.dev/).

I built it to showcase the actual products and automation tools I've worked on (EduAuto, CertifyAI, Dukaan Dost, and earlier freelance work) with case-study modals, screenshot previews, and system architecture diagrams instead of a plain list of links.

## Stack

- React 19, TypeScript, Vite
- TanStack Start & TanStack Router (deployed on Vercel via Nitro)
- Tailwind CSS v4 & Radix UI (dialog, form primitives)
- Framer Motion
- React Hook Form + Zod (contact form via Formspree)

## Local Setup

```bash
git clone https://github.com/krishmunjal01/Krish_Munjal_Portfolio.git
cd Krish_Munjal_Portfolio
npm install
npm run dev
```

On Windows PowerShell, if `npm.ps1` is blocked by execution policy, use `npm.cmd`.

## Environment Variables

Copy `.env.example` to `.env` if you want analytics enabled in production builds:

- `VITE_GA_MEASUREMENT_ID`: Google Analytics 4 measurement ID (skipped automatically in dev mode)
- `VITE_FORMSPREE_ENDPOINT`: optional override for the contact form endpoint

In Vercel, add `VITE_GA_MEASUREMENT_ID` under **Project Settings → Environment Variables** and redeploy.

## Scripts

```bash
npm run dev        # local dev server
npm run typecheck  # tsc --noEmit
npm run lint       # eslint + prettier check
npm run format     # prettier --write .
npm run build      # production build
npm run verify     # typecheck, lint, and build
```

## Folder Layout

```text
src/
├── components/
│   ├── layout/      # Navbar, Footer
│   ├── projects/    # ProjectCard, ProjectModal, lightbox, diagrams, case studies
│   ├── sections/    # Hero, Projects, OtherWork, WhatIBuild, Skills, Achievements, Contact
│   ├── ui/          # Minimal Radix primitives used by modals and forms
│   ├── ContactModal.tsx
│   ├── CustomCursor.tsx
│   └── Magnetic.tsx
├── data/            # Project, skill, and achievement content
├── lib/             # Site config, motion presets, utilities, SSR error handling
├── routes/          # __root.tsx, index.tsx
└── styles.css       # Design tokens and base styles
```

## Links

- Site: [krishmunjal.dev](https://krishmunjal.dev/)
- GitHub: [@krishmunjal01](https://github.com/krishmunjal01)
- LinkedIn: [in/krishmunjal](https://www.linkedin.com/in/krishmunjal/)
