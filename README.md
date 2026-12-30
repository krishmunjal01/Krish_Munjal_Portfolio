# krishmunjal.dev

Source code for my personal portfolio, live at [krishmunjal.dev](https://krishmunjal.dev/).

I'm a Computer Science Engineering student at Chandigarh University and Webmaster at IEEE CUSB. I put this site together as a clean, readable home for the systems, full-stack products, client websites, and research I've worked on — from the 1,559-account IEEE CUSB platform and hackathon builds like NetSense and Urban Eye to sites I've shipped for local charitable trusts, my ACIT 2026 paper, and my published disaster-response patent.

Rather than mixing copy into JSX, I keep all portfolio data typed inside `src/data/` and pair each main project with its own case study modal, architecture breakdown, and WebP screenshots.

## What I built it with

- **Core:** React 19, TypeScript, Vite 8, TanStack Start, TanStack Router
- **Hosting:** Vercel (built via Nitro)
- **UI & Motion:** Tailwind CSS v4, Radix UI (`dialog`, `label`, `slot`), Framer Motion, Lucide icons
- **Contact Form:** React Hook Form, Zod validation, and Formspree

## Running it locally

```bash
git clone https://github.com/krishmunjal01/Krish_Munjal_Portfolio.git
cd Krish_Munjal_Portfolio
npm install
cp .env.example .env
npm run dev
```

I develop on Windows PowerShell, so if `npm.ps1` is blocked by execution policy I run `npm.cmd` instead.

## Environment variables

I keep both endpoints/IDs out of Git using `.env` locally (modeled in [`.env.example`](.env.example)) and set them under **Project Settings -> Environment Variables** in Vercel:

- `VITE_FORMSPREE_ENDPOINT`: Formspree target URL used by the contact modal
- `VITE_GA_MEASUREMENT_ID`: Google Analytics 4 measurement ID (skipped automatically in dev mode)

## Useful commands

```bash
npm run dev        # Start local dev server
npm run typecheck  # Run TypeScript checks (tsc --noEmit)
npm run lint       # Run ESLint and Prettier checks
npm run format     # Format the repo with Prettier
npm run build      # Build client, SSR, and Vercel Nitro bundles
npm run preview    # Preview the production build locally
npm run verify     # Run typecheck, lint, and build together
```

## Layout

```text
src/
├── components/
│   ├── layout/      # Sticky navbar with scroll-spy & footer
│   ├── projects/    # Flagship, featured & compact cards, schematics, lightbox, modal & case studies
│   ├── sections/    # Hero, Selected Work, Built for People, Experience & Recognition, Research, Skills, Contact
│   ├── ui/          # Minimal Radix primitives used by modals and forms
│   ├── ContactModal.tsx
│   ├── CountUpMetric.tsx
│   ├── CustomCursor.tsx
│   └── Magnetic.tsx
├── data/            # Typed project, experience, achievement, research, and skill data
├── lib/             # Site config, motion variants, utilities, SSR error handling
├── routes/          # __root.tsx (shell, SEO metadata, GA) & index.tsx
└── styles.css       # Color tokens and base styles
```

## Find me here

- Site: [krishmunjal.dev](https://krishmunjal.dev/)
- GitHub: [@krishmunjal01](https://github.com/krishmunjal01)
- LinkedIn: [in/krishmunjal](https://www.linkedin.com/in/krishmunjal/)
