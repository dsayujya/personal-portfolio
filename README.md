# Sayujya Deshpande — Personal Portfolio

A fast, static Software Engineer portfolio built with **React**, **Vite**, and **Tailwind CSS v4**, featuring dynamic project case studies, interactive SVG architecture diagrams, and an animated pastel mesh + frosted glass aesthetic.

---

## Key Features

- **Editorial & Dynamic Visual System**: Warm cream canvas (`#F6F2EC`), dark charcoal (`#1C1917`) and warm stone (`#57534E`) inks, cobalt accent (`#2563EB`), animated pastel mesh orbs, pointer-tracked radial glow, and frosted glass surfaces (`backdrop-blur-md`).
- **Self-Hosted Variable Typography**: Bundles `Bricolage Grotesque`, `DM Sans`, and `JetBrains Mono` locally via `@fontsource-variable/*` for zero external font latency.
- **Focused Motion Layer**:
  - Staggered Hero entrance with a `requestAnimationFrame` cyphering type reveal (`CipherText`) and zero layout shift.
  - Native `IntersectionObserver` scroll reveals, pointer-tracked card spotlight sheen, animated KPI metric counters, route transitions, and a GPU-composited scroll progress bar.
  - Animated `stroke-dashoffset` data-flow paths on system architecture SVG schematics.
  - Full `prefers-reduced-motion: reduce` support across all animations.
- **Dynamic Case Studies (`/work/:slug`)**: Deep-dive engineering breakdowns for **SmartCook**, **PropQuery**, and **SkillUp** covering context, architectural trade-offs, bottlenecks, outcomes, and wrap-around pagination.
- **About & Resume (`/about`)**: Experience timeline, categorized technical skills, education, certifications, and direct PDF downloads automatically wired to `/resume/*.pdf`.

---

## Tech Stack

- **Frontend**: React 19, React Router v7, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React
- **Build & Tooling**: Vite 8, JavaScript (ES Modules)
- **Fonts**: `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/dm-sans`, `@fontsource-variable/jetbrains-mono`
- **Hosting**: Static SPA configured for Vercel (`vercel.json` rewrites + immutable `/assets/` cache headers)

---

## Project Structure

```text
personal-portfolio/
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── resume/                         # Drop PDF resumes here for /about downloads
├── src/
│   ├── components/
│   │   ├── home/                   # HeroSection, SelectedWorkSection, ProjectCard, AboutSnippet
│   │   ├── layout/                 # Layout, Navbar, Footer, PastelMeshBackground, CursorGlow, ScrollProgress
│   │   ├── ui/                     # ButtonLink, Tag, SocialLinks, CipherText, Reveal, AnimatedMetric
│   │   └── work/                   # ArchitectureDiagram, MetricsStrip, ProjectPagination
│   ├── data/
│   │   ├── profile.js              # Bio, headline, contact links, availability
│   │   ├── projects.js             # Case studies keyed by slug
│   │   └── resume.js               # Experience, skills, education, certifications
│   ├── hooks/
│   │   └── useDocumentTitle.js
│   ├── pages/                      # HomePage, CaseStudyPage, AboutPage, NotFoundPage
│   ├── styles/                     # tokens.css, global.css, print.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vercel.json
└── vite.config.js
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Updating Content

- **Profile & Links**: Edit `src/data/profile.js`
- **Projects & Case Studies**: Edit `src/data/projects.js` and `src/components/work/ArchitectureDiagram.jsx`
- **Experience, Skills & Education**: Edit `src/data/resume.js`
- **Downloadable Resume PDFs**: Place `.pdf` files inside `resume/` — Vite automatically bundles them and surfaces download buttons on `/about`.

---

## Deployment

Configured for static deployment on **Vercel** via `vercel.json`:
- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
