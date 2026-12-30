<div align="center">

<img src="./public/og-banner.jpg" alt="InteractUp™ Banner" width="100%" />

<br />
<br />

# `interactUp™` — Redesigned Web Experience

**A 100% free global public speaking, leadership & live execution ecosystem — reimagined as a bold, neo-brutalist editorial web app.**

<p>
  <a href="https://interactup.in/" target="_blank"><img src="https://img.shields.io/badge/LIVE_ORIGIN-interactup.in-5d0d18?style=for-the-badge" alt="Live Site" /></a>
  <img src="https://img.shields.io/badge/REACT-19-1f060a?style=for-the-badge&logo=react&logoColor=9fb2ac" alt="React 19" />
  <img src="https://img.shields.io/badge/TAILWIND-v4-1f060a?style=for-the-badge&logo=tailwindcss&logoColor=9fb2ac" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/THREE.JS-3D_LAPTOP-5d0d18?style=for-the-badge&logo=three.js&logoColor=fff9eb" alt="Three.js" />
  <img src="https://img.shields.io/badge/GSAP_+_LENIS-MOTION-9fb2ac?style=for-the-badge&labelColor=1f060a" alt="GSAP & Lenis" />
</p>

### Built & Co-Designed By

| Contributor | Role | Profile |
| :--- | :--- | :--- |
| **Akdevme** | reimagine Creator & Co-Developer | [@Akdevme](https://github.com/Akdevme) |
| **snowieedev** | Redesign, Architecture & Co-Developer | [@snowieedev](https://github.com/snowieedev) |

</div>

---

## 🎯 The Redesign Plan & Vision

The goal of this redesign was to transform the **InteractUp™** platform ([interactup.in](https://interactup.in/)) into a **high-craft, unforgettable editorial experience** without losing a single piece of real community data or functionality.

### Key Pillars of the Redesign
1. **Neo-Brutalist Editorial Identity** — Sharp `2px`/`3px` ink borders, hard offset shadows, halftone dot-matrix textures, and zero generic glassmorphism clutter.
2. **Signature Color Palette** — A cohesive, tactile palette inspired by classic print zines and modern tech consoles:
   - **Bloodstone Crimson** `#5d0d18` — Hero energy, accents & interactive highlights
   - **Oxblood Dark** `#1f060a` — High-contrast typography, ink borders & dark sections
   - **Misty Sage** `#9fb2ac` — Interactive states, badges & visual breathing room
   - **Vanilla Custard** `#fff9eb` — Warm editorial paper canvas
   - **Sage Soft** `#e9efed` — Secondary card surfaces & grids
3. **Typography System**
   - Display: **Anton** (bold, condensed editorial headlines)
   - UI / Grotesk: **Space Grotesk**
   - Script Accent: **Pacifico** (`Up` wordmark signature)
   - Editorial Copy: **Newsreader** (serif readability)
   - Technical / Tags: **IBM Plex Mono**
4. **Fluid Motion & Tactile Feedback**
   - **Custom 3D Exploding Pixel Laptop** in the Hero powered by **Three.js** (drag, hover, or click to lock open).
   - **Diagonal Block-Sheet Page Transitions** (`BlockTransition.jsx`) sweeping across all routes with bloodstone, sage halftone dots, vanilla blueprint grid, and oxblood tiles.
   - **Fast `DecryptText` scramble effects** on navigation, headers, and error codes.
   - **Smooth Lenis scrolling + GSAP ScrollTrigger** with flush section alignment (zero scroll gaps).
5. **Full Sitemap Parity & Multi-Page SPA Architecture** — Every route from the official InteractUp sitemap rebuilt as a rich, responsive, multi-section page with client-side SPA routing (`pushState`/`popstate`).
6. **Production-Ready Polish** — SEO meta tags, Open Graph & Twitter banners, JSON-LD `EducationalOrganization` schema, `sitemap.xml`, `robots.txt`, `site.webmanifest`, custom SVG favicon, SPA fallback configs (`_redirects` & `vercel.json`), and branded **404** / **505** / **ErrorBoundary** pages.

---

## 🗺️ Pages & Routes (Complete Sitemap)

| Route | Page | Highlights |
| :--- | :--- | :--- |
| `/` | **Home Lounge** | Sticky hero with 3D exploding laptop, interactive pixel-matrix showreel, scroll color-reveal manifesto, duotone ecosystem grid, live projects switcher, 30s speak booth, pathways carousel, FAQ accordion, voices from the crew & 9-card application portal. |
| `/booth` | **30-Second Speaker Booth** | Impromptu Gen-Z prompts, animated live waveform, 30s countdown timer, live speech transcription card, diagnostic scorecard (`Fluency`, `Relevance`, `WPM`, `Fillers`) & speaking formats (`JAM`, `Turncoat`, `Mock Press`, `Extempore`). |
| `/immersion` | **University Immersion Program** | New Delhi Edition — 4-stage pedagogical cycle, 12 core competencies, workshops & performance arenas (`AdMack`, `Business Pitch`, `Spotlight Arena`), Real Delhi Market Challenge, modular 2–7+ day schedule & interactive **Cohort Budget Estimator** (`₹3,000 × students × days`). |
| `/gallery` | **Live Experience Gallery** | Archive metrics strip and filterable duotone-to-color event showcase (`Leader Talks`, `Debates & Battles`, `Reels & Clips`, `Workshops & Meetups`). |
| `/committee` | **National Core Committee** | Leadership directory across chapters, tenures & operational tracks with direct link to the Privilege Charter. |
| `/committee-benefits` | **Committee Benefits & Charter** | Full 7-privilege charter: Offer Letter, Tenure Certificate, Founder's Office LOR, Executive Alum Guild, 20-Year Sovereign Board Endowment, Annual Community Fund & Milestone Unlocks. |
| `/matchmaker` | **Circle Matchmaker** | Interactive 3-question quiz recommending tailored InteractUp initiatives, plus Active Peers Online Now. |
| `/streak` | **Streak Arena** | Capacity metrics (`0 / 10,000`), HR **Certificate ID Verification** (`IU-CERT-2026-0001`), sortable Conquest Leaderboard, Frontier Map grid & Central Arena Events ledger. |
| `/announcements` | **Announcements & Newsletters** | Filterable live hub console (`Active Slots`, `Community Update`, `Global Achievement`) & weekly recurring schedule. |
| `/startup` | **Startup Launchpad** | Builders Launchpad, Startup Check-in Guidelines (`MVP Testing`, `Co-Founder Matchmaking`, `Venture Pitching`) & Co-Founder Matching Portal. |
| `/nutrients` | **Mind Nutrients** | Invite-only 6–7 builder micro-batches, 10-minute teaching framework & weekly teaching domains (AI Workflows, Valuation, Policy & Law, Strategy). |
| `/impact` | **Impact & Brand Partnerships** | Ecosystem impact metrics (`6,000+` members, `45+` campuses, `400+` casing outlines), university chapter partnerships, live project tracks & chapter benefits. |
| `/404` & `/505` | **Error Handling** | Custom brutalist `NotFoundPage` (404), `ErrorPage` (505/500), and React `ErrorBoundary`. |

---

## 🛠️ Tech Stack

- **Framework:** [React 19](https://react.dev/) + [Vite 6](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **3D Graphics:** [Three.js](https://threejs.org/)
- **Motion & Scroll:** [GSAP 3](https://gsap.com/) + [Lenis](https://lenis.darkroom.engineering/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **SEO & Deploy:** Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`, `site.webmanifest`, Netlify `_redirects`, Vercel `vercel.json`

---

## 📁 Project Structure

```text
├── public/
│   ├── _redirects          # Netlify / Cloudflare Pages SPA fallback
│   ├── favicon.svg         # Branded InteractUp emblem tab icon
│   ├── og-banner.jpg       # Custom 16:9 social share banner
│   ├── robots.txt          # Crawler directives
│   ├── site.webmanifest    # PWA / mobile web manifest
│   └── sitemap.xml         # All 12 sitemap routes
├── src/
│   ├── components/         # Navbar, Hero, HeroLaptop (3D), BlockTransition,
│   │                       # PageShell, ErrorBoundary, DecryptText, Footer, etc.
│   ├── data/               # interactupData.js & pagesData.js
│   ├── pages/              # All 11 sitemap pages + NotFoundPage & ErrorPage
│   ├── App.jsx             # Client-side router, SEO meta sync & transitions
│   ├── index.css           # Tailwind v4 theme tokens & brutalist utilities
│   └── main.jsx
├── index.html              # Full SEO, OG, Twitter & JSON-LD metadata
├── vercel.json             # Vercel SPA rewrite configuration
└── package.json
```

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/Akdevme/IntractUP.git
cd IntractUP

# Install dependencies
npm install

# Run local dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

<div align="center">

**Crafted with obsession by [@Akdevme](https://github.com/Akdevme) & [@snowieedev](https://github.com/snowieedev)**

*You don't have to be great to start, but you have to start to be great.*

© 2026 **InteractUp™ Community**

</div>
