# Naveen Prasath — Portfolio & Projects Archive (React 18 + Vite)

A modern, high-performance React 18 + Vite portfolio application preserving the `#0B0B0C` Midnight Black / `#093E78` Blue / `#C7F52E` Lime Green design system, code-split routes, interactive case study modals, and a built-in Split Admin Studio.

## Directory Structure

```text
portfolio/
├── index.html                    # Vite SPA entry (SEO, Open Graph, JSON-LD, online Butler & Poppins fonts)
├── package.json                  # React 18, React Router v6, Vite 6 scripts & dependencies
├── vite.config.js                # Vendor & route code-splitting + configurable base path
├── vercel.json                   # Vercel SPA rewrite configuration
├── netlify.toml                  # Netlify build & SPA rewrite configuration
├── .github/workflows/deploy.yml  # GitHub Pages build & deploy workflow
├── public/
│   ├── .nojekyll                 # Disables Jekyll processing on GitHub Pages
│   ├── 404.html                  # GitHub Pages SPA path redirect fallback
│   ├── _redirects                # Netlify SPA rewrite fallback
│   ├── data.json                 # Published portfolio JSON snapshot
│   ├── robots.txt
│   └── assets/
│       ├── favicon.svg           # Browser tab icon
│       └── me.jpg                # Optimized studio portrait image
├── src/
│   ├── main.jsx                  # ReactDOM root mount
│   ├── App.jsx                   # BrowserRouter, lazy-loaded routes & lazy modals
│   ├── context/
│   │   └── PortfolioContext.jsx  # Central portfolio state, localStorage/cloud sync, modals & toasts
│   ├── data/
│   │   ├── portfolioData.js      # Initial content layer (personal, skills, 8 projects, journey)
│   │   └── cmsConfig.js          # Cloud CMS publish & contact delivery configuration
│   ├── utils/
│   │   ├── cmsSync.js            # Remote JSON / Firebase / Supabase / GitHub publish helpers
│   │   └── icons.jsx             # Memoized UI & Tech stack SVG icon components
│   ├── components/               # Section & modal React components
│   ├── pages/
│   │   ├── PortfolioPage.jsx     # Main portfolio view (`/`)
│   │   ├── ProjectsArchivePage.jsx # Full archive with live search & filters (`/projects`)
│   │   └── AdminStudioPage.jsx   # PIN-protected CMS Studio (`/admin`, PIN `1425`)
│   └── styles/
│       ├── style.css             # Core Midnight Black / Blue / Lime Green design system
│       └── admin.css             # Admin Studio stylesheet
```

## Deployment Compatibility

- **Vercel** — Preconfigured via `vercel.json` SPA rewrites (output directory: `dist`).
- **Netlify** — Preconfigured via `netlify.toml` and `public/_redirects` (build: `npm run build`, publish: `dist`).
- **GitHub Pages** — Preconfigured via `.github/workflows/deploy.yml`, `public/.nojekyll`, and `public/404.html`. Supports both root sites (`user.github.io` / custom domains) and project subpaths (`VITE_BASE_PATH=/repo-name/`).

## Available Scripts

- `npm run dev` — Start the Vite development server with HMR.
- `npm run build` — Build optimized production assets into `dist/`.
- `npm run preview` — Preview the production `dist/` build locally.
