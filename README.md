# Alexander Jr. Binagatan — Portfolio

Modular, Vite + React build of the portfolio website, structured for fast static asset bundling and zero-config deployment on Vercel.

## Project Structure

```
├── index.html                  # Document shell & metadata
├── vercel.json                 # Vercel build & security/cache headers
├── vite.config.js              # Vite production build configuration
└── src/
    ├── main.jsx                # Entry point & ordered stylesheet imports
    ├── App.jsx                 # Sheet layout & view-mode state
    ├── styles/
    │   ├── variables.css       # Design tokens & color/font variables
    │   ├── layout.css          # Notebook sheet, topbar, buttons, headings, footer
    │   ├── components.css      # Hero, cards, experience, matrix table, certs, creative view
    │   └── responsive.css      # Mobile breakpoint & print stylesheet
    ├── data/
    │   ├── profile.jsx         # Hero copy, contacts, and candidate notes
    │   ├── experience.jsx      # Internship & training history
    │   ├── projects.jsx        # Filter categories & project entries
    │   ├── skills.js           # Technical matrix rows
    │   ├── certifications.js   # Honors, awards, and certificates
    │   └── creative.jsx        # Filmmaking, script excerpt, and design cards
    └── components/
        ├── common/             # Icon, SvgSprite, SectionHeading
        ├── layout/             # BinderHoles, TopBar, ModeSwitcher, Footer
        ├── it/                 # HeroSection, ExperienceSection, ProjectsSection, ProjectCard, SkillsSection, CertificationsSection
        └── creative/           # CreativeBanner, CreativeSection
```

## Development & Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Production bundle in dist/
npm run preview  # Preview production build locally
```

## Deploying to Vercel

1. Import the GitHub repository (`alekzz2005/alexander-jr-binagatan-portfolio`) in Vercel.
2. Vercel auto-detects Vite (`npm run build` -> `dist/`) using `vercel.json`.
3. Click **Deploy**.
