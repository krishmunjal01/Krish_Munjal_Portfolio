# krishmunjal.dev

Source code for my personal portfolio site, live at [krishmunjal.dev](https://krishmunjal.dev/).

It covers the software platforms, systems projects, research, and client work I've shipped, including the IEEE CUSB Digital Operations Platform, NetSense, EduAuto, Urban Eye, CertifyAI, Dukaan Dost, Universal Educational & Charitable Trust, and Minoti Memorials.

## Stack

- React 19, TypeScript, Vite 8
- TanStack Start & TanStack Router (deployed on Vercel via Nitro)
- Tailwind CSS v4 & Radix UI (dialog and form primitives)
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

In Vercel, add `VITE_GA_MEASUREMENT_ID` under **Project Settings -> Environment Variables** and redeploy.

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
│   ├── projects/    # Flagship, standard & compact cards, schematics, modal, lightbox, case studies
│   ├── sections/    # Hero, Projects, ClientWork, ExperienceRecognition, Research, Skills, Contact
│   ├── ui/          # Minimal Radix primitives used by modals and forms
│   ├── ContactModal.tsx
│   ├── CustomCursor.tsx
│   └── Magnetic.tsx
├── data/            # Typed project, experience, research, skill, and achievement content
├── lib/             # Site config, motion presets, utilities, SSR error handling
├── routes/          # __root.tsx, index.tsx
└── styles.css       # Design tokens and base styles
```

## Links

- Site: [krishmunjal.dev](https://krishmunjal.dev/)
- GitHub: [@krishmunjal01](https://github.com/krishmunjal01)
- LinkedIn: [in/krishmunjal](https://www.linkedin.com/in/krishmunjal/)
