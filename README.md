<div align="center">

# Karthikeyan Subramanian — Developer Portfolio

**A fast, accessible, test-backed single-page portfolio — React 19 + TypeScript + Vite + Tailwind v4.**

<br />

[![Live site](https://img.shields.io/badge/Live%20Site-6366f1?style=for-the-badge&logo=githubpages&logoColor=white)](https://karthik1210100.github.io/portfolio_2026/)
&nbsp;
[![CI](https://img.shields.io/github/actions/workflow/status/karthik1210100/portfolio_2026/ci.yml?branch=main&style=for-the-badge&label=CI&logo=github)](https://github.com/karthik1210100/portfolio_2026/actions/workflows/ci.yml)
&nbsp;
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
&nbsp;
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

### 👉 [**View the live site**](https://karthik1210100.github.io/portfolio_2026/)

<br />

<a href="https://karthik1210100.github.io/portfolio_2026/"><img src="./screenshot.jpg" alt="Karthikeyan Subramanian — developer portfolio hero" width="860" /></a>

</div>

Personal portfolio for **Karthikeyan Subramanian** — Full-Stack Developer (Rails + React / TypeScript). A single-page site built with the same stack it talks about — React + TypeScript + Bun, Vite and Tailwind CSS v4 — spec-first in spirit and backed by tests, mirroring the engineering approach it describes.

---

## What's on the page

| Feature | How it works |
| --- | --- |
| **3D desk** | A three.js workstation that types its own code, follows the pointer and lights its lamp with the theme. Loaded on demand above 760px; phones, data-saver and no-WebGL visitors get a still image of the same scene. |
| **Featured work** | Products, AI builds and agent skills behind three filters. The flagship is an explorable map; every project opens a case study in a native dialog. |
| **Experience** | Roles slide over each other on scroll. The current role has a turning dial of what the job covers; hover, focus or tap a segment to read it. |
| **Skills** | Every skill with its logo. Pick one to see which projects and jobs name it, worked out from the résumé data. |
| **AI toolkit** | The back of the Skills section, behind a wave: the plugin / MCP / guardrail workflow. `#toolkit` links open it directly. |
| **About** | A terminal with command chips (`whoami`, `stack --core`, `principles`, `status`, `contact`) and a typed prompt (`help`), plus the local time in Coimbatore. |
| **Ask AI** | A portfolio assistant that answers from `src/data/resume.ts` only — local intent matching, no model, no API key, nothing leaves the browser. Lazy-loaded on first open. |
| **WhatsApp** | Click-to-chat links derived from the public phone number, so phone and WhatsApp can't drift. |
| **Contact composer** | Name + message prefill a WhatsApp chat or an email. No form backend, nothing is sent from the page. |
| **vCard** | "Save contact" downloads a `.vcf` built in the browser. |
| **Command palette** | <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd>: jump to a section, chat on WhatsApp, copy the email, download the résumé, switch theme. |
| **Agent-readable** | `llms.txt`, `resume.json` (JSON Resume), schema.org JSON-LD and a no-JS HTML fallback, all generated at build time by [`plugins/agentReadable.ts`](plugins/agentReadable.ts) from the same data. |

---

## Why it's built this way

| Goal | How it's achieved |
| --- | --- |
| **Maintainable** | All content lives in one typed model — [`src/data/resume.ts`](src/data/resume.ts). Editing the CV never means editing a component. |
| **Reusable** | Small composable UI primitives (`ActionPill`, `Socials`, `CopyCommand`, `Reveal`, `Icon`) are shared across every section. |
| **Scalable** | Clear separation: `types` → `data` → `hooks` → `components/{ui,layout,sections}`. Adding a section is a data edit plus one component. |
| **Optimised** | Motion is CSS and small hooks, with no animation library. three.js and the assistant are separate chunks, loaded only when needed. Fonts are self-hosted. |
| **Accessible** | Semantic landmarks, skip link, visible focus rings, `aria-current` nav, and full `prefers-reduced-motion` support. |
| **Test-first** | Vitest + Testing Library cover the data contract and key components, so a bad content edit fails CI instead of shipping. |
| **Themed** | Warm light theme by default with a night theme one click away (or on the desk lamp), no flash-of-wrong-theme, colours tokenised in `src/styles/site.css`. |

## Tech stack

- **Runtime / package manager:** [Bun](https://bun.sh) 1.x
- **Framework:** React 19 + TypeScript 7 (strict)
- **Build:** Vite 8
- **Styling:** Tailwind CSS v4 (CSS-first `@theme` tokens, class-based dark mode)
- **3D:** three.js (hero only, lazy-loaded)
- **Fonts:** DM Sans and Fraunces, self-hosted via Fontsource
- **Icons:** lucide-react, and technology logos from [devicon](https://github.com/devicons/devicon) (MIT)
- **Testing:** Vitest + @testing-library/react + jsdom

## Getting started

```bash
bun install      # install dependencies
bun run dev      # start the dev server (http://localhost:5173)
```

## Scripts

```bash
bun run dev        # Vite dev server with HMR
bun run build      # type-check (tsc -b) + production build to dist/
bun run preview    # serve the production build locally
bun run lint       # type-check only (tsc -b --noEmit)
bun run test       # run the Vitest suite once
bun run test:watch # run tests in watch mode
```

## Project structure

```
src/
├── main.tsx                  # app entry
├── App.tsx                   # page composition (section order)
├── index.css                 # Tailwind, fonts + base palette
├── styles/site.css           # page styles + light/night colour tokens
├── assets/                   # desk still, project screenshots, skill logos
├── config/navigation.ts      # single source for nav items + section ids
├── types/resume.ts           # content contract (interfaces)
├── data/resume.ts            # THE content — one source of truth
├── lib/
│   ├── cn.ts                 # class-name helper
│   ├── assistant.ts          # local Ask-AI: intent matching over the résumé data
│   ├── agentFiles.ts         # llms.txt, JSON Resume, JSON-LD, no-JS fallback
│   ├── evidence.ts           # which projects and jobs name a skill
│   ├── whatsapp.ts           # wa.me links from the phone number
│   ├── clock.ts              # time in the owner's zone
│   └── vcard.ts              # vCard 3.0 builder
├── hooks/
│   ├── useTheme.ts           # DOM-synced light/dark state
│   ├── useReveal.ts          # IntersectionObserver scroll-reveal
│   ├── useActiveSection.ts   # active nav highlighting
│   ├── useScrollProgress.ts  # progress line + return-to-top ring
│   ├── usePauseOffscreen.ts  # pauses animation when out of view
│   ├── useClock.ts           # ticking clock
│   └── useCopy.ts            # clipboard with "copied" feedback
└── components/
    ├── ui/                   # ActionPill, Socials, CopyCommand, Reveal, Icon, WhatsAppIcon
    ├── layout/               # Navbar, Footer, ReturnTop, CommandPalette
    ├── assistant/            # AssistantPanel (lazy-loaded)
    ├── hero/                 # Studio + the three.js scene (lazy-loaded)
    ├── work/                 # ProjectCard, EcosystemMap, CaseStudy
    ├── experience/           # WorkflowRing (the dial), LaptopArt
    ├── skills/               # Toolkit, WavingRobot, logos
    └── sections/             # Hero, Projects, Experience, Skills, About,
                              #   Approach, Education, Contact
plugins/agentReadable.ts`](plugins/agentReadable.ts) from the same data. |

---

## Why it's built this way

| Goal | How it's achieved |
| --- | --- |
| **Maintainable** | All content lives in one typed model — [`src/data/resume.ts`](src/data/resume.ts). Editing the CV never means editing a component. |
| **Reusable** | Small composable UI primitives (`ActionPill`, `Socials`, `CopyCommand`, `Reveal`, `Icon`) are shared across every section. |
| **Scalable** | Clear separation: `types` → `data` → `hooks` → `components/{ui,layout,sections}`. Adding a section is a data edit plus one component. |
| **Optimised** | Motion is CSS and small hooks, with no animation library. three.js and the assistant are separate chunks, loaded only when needed. Fonts are self-hosted. |
| **Accessible** | Semantic landmarks, skip link, visible focus rings, `aria-current` nav, and full `prefers-reduced-motion` support. |
| **Test-first** | Vitest + Testing Library cover the data contract and key components, so a bad content edit fails CI instead of shipping. |
| **Themed** | Warm light theme by default with a night theme one click away (or on the desk lamp), no flash-of-wrong-theme, colours tokenised in `src/styles/site.css`. |

## Tech stack

- **Runtime / package manager:** [Bun](https://bun.sh) 1.x
- **Framework:** React 19 + TypeScript 7 (strict)
- **Build:** Vite 8
- **Styling:** Tailwind CSS v4 (CSS-first `@theme` tokens, class-based dark mode)
- **3D:** three.js (hero only, lazy-loaded)
- **Fonts:** DM Sans and Fraunces, self-hosted via Fontsource
- **Icons:** lucide-react, and technology logos from [devicon](https://github.com/devicons/devicon) (MIT)
- **Testing:** Vitest + @testing-library/react + jsdom

## Getting started

```bash
bun install      # install dependencies
bun run dev      # start the dev server (http://localhost:5173)
```

## Scripts

```bash
bun run dev        # Vite dev server with HMR
bun run build      # type-check (tsc -b) + production build to dist/
bun run preview    # serve the production build locally
bun run lint       # type-check only (tsc -b --noEmit)
bun run test       # run the Vitest suite once
bun run test:watch # run tests in watch mode
```

## Project structure

```
src/
├── main.tsx                  # app entry
├── App.tsx                   # page composition (section order)
├── index.css                 # Tailwind, fonts + base palette
├── styles/site.css           # page styles + light/night colour tokens
├── assets/                   # desk still, project screenshots, skill logos
├── config/navigation.ts      # single source for nav items + section ids
├── types/resume.ts           # content contract (interfaces)
├── data/resume.ts            # THE content — one source of truth
├── lib/
│   ├── cn.ts                 # class-name helper
│   ├── assistant.ts          # local Ask-AI: intent matching over the résumé data
│   ├── agentFiles.ts         # llms.txt, JSON Resume, JSON-LD, no-JS fallback
│   ├── evidence.ts           # which projects and jobs name a skill
│   ├── whatsapp.ts           # wa.me links from the phone number
│   ├── clock.ts              # time in the owner's zone
│   └── vcard.ts              # vCard 3.0 builder
├── hooks/
│   ├── useTheme.ts           # DOM-synced light/dark state
│   ├── useReveal.ts          # IntersectionObserver scroll-reveal
│   ├── useActiveSection.ts   # active nav highlighting
│   ├── useScrollProgress.ts  # progress line + return-to-top ring
│   ├── usePauseOffscreen.ts  # pauses animation when out of view
│   ├── useClock.ts           # ticking clock
│   └── useCopy.ts            # clipboard with "copied" feedback
└── components/
    ├── ui/                   # Section, SectionHeading, Pill, Reveal, Icon, WhatsAppIcon
    ├── layout/               # Navbar, Footer, ThemeToggle, Dock, CommandPalette
    ├── assistant/            # AssistantPanel (lazy-loaded)
    └── sections/             # Hero, About, Approach, Skills, Experience,
                              #   Projects, Toolkit, Education, Contact
plugins/agentReadable.ts      # Vite plugin: emits the agent-readable files
```

## Editing content

Everything the page renders comes from `src/data/resume.ts`, checked against the
`Resume` contract in `src/types/resume.ts`. Change a role, add a project or a
skill group there and the UI updates — the compiler and the data-contract tests
(`src/data/resume.test.ts`) catch typos, broken links and empty sections.

## Résumé PDF

The hero's **Download résumé** button serves a static PDF from
`public/Karthikeyan-Subramanian-Resume.pdf` (available at the site root). It's
generated from the HTML source of record at [`resume/resume.html`](resume/resume.html):

```bash
bun run resume:pdf   # renders resume/resume.html -> public/…Resume.pdf (needs Playwright)
```

Beside it, `public/Karthikeyan-Subramanian-Resume-Full.pdf` is the two-page full edition
(`profile.resumeFullFileName`, linked from About and llms.txt), built in the private
`resume_prepare` repo from `resume-full.json`.

Edit `resume/resume.html` and re-run the script to refresh the PDF. The file name
lives in the content model (`profile.resumeFileName`); every download link is
built from it and `import.meta.env.BASE_URL`, so the UI stays in sync.

## Deployment

The build is fully static — `bun run build` emits `dist/`, deployable to any
static host. No server or runtime environment variables required.

### GitHub Pages (automated)

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which type-checks, tests, builds and publishes to GitHub Pages via the official
Actions pipeline (`configure-pages` → `upload-pages-artifact` → `deploy-pages`).

- **Live URL:** `https://karthik1210100.github.io/portfolio_2026/`
- The build is served from the project subpath. `VITE_BASE` is set to
  `/<repo>/` in the workflow, and every asset URL — including the résumé PDF
  link, built from `import.meta.env.BASE_URL` — resolves under that base. Local
  `bun run dev` / `build` stay at `/`.

**One-time setup:** in **Settings → Pages → Build and deployment**, set
**Source** to **GitHub Actions**. The workflow attempts to enable this
automatically (`configure-pages` with `enablement: true`); if the first run is
blocked on permissions, flip the setting and re-run the workflow.

### Other static hosts

`dist/` also deploys as-is to Netlify, Vercel, S3 + CloudFront or nginx. For a
root-domain host, no `VITE_BASE` is needed (defaults to `/`).

---

<div align="center">

Built by [Karthikeyan Subramanian](https://github.com/karthik1210100) &middot; [LinkedIn](https://www.linkedin.com/in/karthik-webdev/) &middot; [Live site](https://karthik1210100.github.io/portfolio_2026/)

**Open to full-stack / web developer roles** &middot; Rails · React · TypeScript

</div>
