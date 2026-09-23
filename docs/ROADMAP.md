# Draconis Engineering — Roadmap

## v1.0 — Current

- [x] Stack: Astro 7 + TypeScript strict + React islands + Tailwind 4 + MDX + Lucide + sitemap
- [x] Config: `site: https://draconis-engineering.com`, `output: static`, `sharp` image service, `public/CNAME`
- [x] Design tokens: `--color-draconis-gold #c9a86a`, bg `#070a0c`, mono `JetBrains Mono` + display `Geist/Space Grotesk`
- [x] Layout: `BaseLayout.astro`, `Header.astro` (logo, nav HOME/PROJECTS/ABOUT/DOCS/BLOG, gold underline, mobile drawer, right tagline), `Footer.astro`, `HUD` lines/coordinates/crosshair
- [x] Hero: `Hero.astro` — full-bleed dragon via `astro:assets` (`widths 640/1024/1600/2400`, `webp+avif`, `eager`, `fetchpriority high` — 1913kB → 26/55/104kB), gradients, vignette, cheap smoke drift (CSS `drift` 24s), grain, `龍` vertical
- [x] Cards: `ProjectCard.tsx` React island — accent gold/blue/red/violet/emerald/cyan, hover glow, wireframe SVG preview
- [x] `index.astro`: hero + 3 featured (Olympus/Dracolix/Icarus) + `BUILT IN THE OPEN` strip + ecosystem grid (6 projects: Olympus, DragonQuant, Draconomicon, DuraPy, Icarus, DraconiForge) + CTAs
- [x] Stubs: `/projects` (all 7 inc. Dracolix), `/about`, `/docs`, `/blog` — same header/footer, mono, "in development" pattern — no 404s
- [x] Deploy: `.github/workflows/deploy.yml` (setup-node 22, `npm ci` → `build` → `upload-pages-artifact` → `deploy-pages`), sitemap-index

## v1.1 — Next

- [x] Hero depth — scroll-linked parallax layers (dragon / dual smoke / HUD grid / content lift, `astro:page-load` safe, `prefers-reduced-motion` aware)
- [x] Real content collections: `src/content/{docs,blog,projects}` via `glob` loaders + MDX rendering (stubs replaced, projects driven by collection)
- [ ] Volumetric smoke / cloud rendering with `Three.js` (or shader) — beyond CSS drift + parallax
- [ ] Org integration: fetch stars/contributors from GitHub API at build, auto-populate project links
- [x] View Transitions (`ClientRouter`) + mobile nav re-bind on `astro:page-load`
- [ ] OG image generation, `Astro Image` art-direction crop for mobile hero, RSS
- [ ] SEO: JSON-LD, `astro:seo` polish, Lighthouse 95+

## v2.0 — Beyond

- Interactive Draconis SVG / mask morphs, lab journal, auth-gated tools
- i18n if needed, search (`pagefind`)

- [ ] "Built in Norway" page with flag
- [x] Privacy policy page (`src/pages/privacy.astro:1`)
- [ ] Get svg logo
- [x] Fill robots.txt, llms.txt, sitemap.xml, meta tags, etc. (`public/robots.txt`, `public/llms.txt`, `src/layouts/BaseLayout.astro:13` sitemap via `astro.config.mjs:10`)
- [x] 404 page (`src/pages/404.astro:1`)
- [ ] Error page (use 404 as fallback, add 500 if SSR later)
- [ ] Fill blanks
- [x] Downloads page (`src/pages/downloads.astro`) — releases via GitHub API (`fetchLatestRelease`), build-from-source fallback
    - [ ] Olympus (Terminal/Analytics Engine) + the training ecosystem
    - [ ] DracoLIX runtime
    - [ ] DragonSuite Desktop ?
    - [ ] DraconiForge CLI
    - [ ] Draco Aeternus Assets
    - [ ] DraconisTML parsers/writers
    - [ ] DuraPy
