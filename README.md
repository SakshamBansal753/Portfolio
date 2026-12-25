<div align="center">

# Saksham Bansal — Developer Portfolio

**Cinematic, scroll-choreographed personal portfolio built with React 19, Vite 8, Tailwind CSS v4, GSAP ScrollTrigger & SplitText, Framer Motion, and custom 2D/3D canvas interactions.**

[![CI](https://github.com/SakshamBansal753/Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/SakshamBansal753/Portfolio/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.2-06B6D4?logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.15-88CE02?logo=greensock&logoColor=black)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.39-0055FF?logo=framer&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-22-339933?logo=nodedotjs&logoColor=white)

[Featured Projects](#-featured-projects) · [Architecture](#-architecture) · [Responsive System](#-responsive-design-system) · [Getting Started](#-getting-started) · [Customization](#-customization) · [Contact](#-contact)

</div>

---

## Overview

This repository hosts the personal portfolio of **Saksham Bansal** — Full Stack Developer, AI Engineer, and Computational Neuroscience enthusiast pursuing a B.Tech in Artificial Intelligence & Data Science.

The site pairs an editorial dark aesthetic with interactive motion engineering:
- A pinned **scroll-scrubbed mask reveal** introducing the full-bleed video hero
- Kinetic typography animated via **GSAP `SplitText`**
- Custom **3D-projected particle sphere (`PixelSphere`)** rendered on HTML5 Canvas without WebGL overhead
- Interactive **3D CSS glass cubes (`HeroCube`)** driven by `requestAnimationFrame`
- **Tap- and hover-flippable achievement cards (`SkillCard`)**
- A **3D round-table hobby carousel (`RoundTableCarousel`)** with mouse drag, axis-locked touch swiping, arrow buttons, and keyboard navigation
- **Data-driven sections** sourced from a single configuration module (`constants/index.js`)

---

## Key Features

- **Pinned Mask Reveal & Dynamic Glass Navbar**: Uses `gsap.matchMedia()` and `ScrollTrigger` to scrub the `.masked-img` aperture from a centered silhouette to a full-bleed reveal while morphing `<nav>` into a floating frosted-glass pill.
- **Full-Bleed Video Hero**: Looping ambient video (`/videos/light.mp4`), fluid `clamp()` display heading, status/experience badges (compact inline pills on mobile, stacked glass cards on desktop), and an infinite skill marquee.
- **Achievements Showcase**: Responsive 3-column desktop layout framing a rotating 1,800-dot `PixelSphere` between six 3D flip cards featuring keyboard (`Enter`/`Space`), tap, and hover flipping.
- **About & Tech Stack**: Narrative biography alongside a glassmorphic tech stack panel, LeetCode/project counters, and a secondary skill marquee.
- **Featured Projects Grid**: Framer Motion scroll-in animations, pointer-gated 3D tilt (`(hover: hover) and (pointer: fine)`), aspect-ratio-safe screenshots (`object-cover`), and GitHub / live demo links positioned cleanly below text on mobile and floating bottom-right on desktop.
- **Interactive 3D Hobby Carousel**: Smooth inertia-based 3D circular carousel (`RoundTableCarousel`) with responsive radius/card/sphere scaling, axis-locked touch gestures (vertical page scrolling is never trapped), arrow controls, pagination indicators, and Left/Right keyboard support.
- **Mobile-First Navigation**: Collapsible glass dropdown menu (`Menu`/`X` icons via `lucide-react`) on viewports `< 768px`, closing automatically on link navigation, `Escape`, or viewport resize.
- **CI & Deployment Ready**: GitHub Actions pipeline running ESLint and production builds on Node 22, plus Vercel configuration in `vercel.json`.

---

## Tech Stack

| Layer | Technology | Role in This Repo |
| --- | --- | --- |
| **UI Framework** | React `19.2`, React DOM `19.2` | Component architecture & hooks |
| **Bundler / Dev Server** | Vite `8.0`, `@vitejs/plugin-react` `6.0` | Fast HMR dev server & production bundling |
| **Styling** | Tailwind CSS `4.2` (`@tailwindcss/vite`) | Utility-first styling, custom `@utility` & `@theme` tokens |
| **Scroll & Text Motion** | GSAP `3.15` (`ScrollTrigger`, `SplitText`, `matchMedia`), `@gsap/react` `2.1` | Pinned mask reveal, morphing navbar, staggered text reveals |
| **Component Motion** | Framer Motion `12.39` | Project card scroll reveals & ambient floating image/glow loops |
| **Icons** | `lucide-react` `1.16`, `react-icons` `5.6` | Mobile navigation icons & GitHub action icon |
| **Custom Graphics** | HTML5 2D Canvas & CSS 3D Transforms | `PixelSphere` particle projection, `HeroCube`, `SkillCard`, `RoundTableCarousel` |
| **Typography** | `Modern Negra` (local TTF), `Mona Sans`, `DM Serif Text`, `Space Grotesk`, `DM Mono` | Display, editorial, body, and carousel mono typography |
| **Linting & CI** | ESLint `10.2`, GitHub Actions (Node `22`) | Automated lint and build verification |
| **Deployment** | Vercel (`vercel.json`) | Static SPA build output (`dist/`) |

> **Note:** `package.json` also lists `@react-three/fiber`, `@react-three/drei`, `three`, `recharts`, `react-router-dom`, and `react-responsive` as dependencies, though the active components in `src/` currently implement all 3D visuals with pure HTML5 Canvas and CSS transforms.

---

## Architecture

### Page Composition & Motion Pipeline

```mermaid
flowchart TD
    Main["src/main.jsx"] --> App["src/App.jsx (GSAP ScrollTrigger + SplitText + matchMedia)"]
    Data["constants/index.js"] --> Navbar
    Data --> Hero
    Data --> About
    Data --> Projects
    Data --> Contact

    App --> Navbar["Navbar.jsx (Glass Pill + Mobile Drawer)"]
    App --> Intro["Intro Overlay (.will-fade)"]
    App --> Masked["#main (.masked-img Pinned Reveal)"]
    Masked --> Hero["Hero.jsx (Video + Badges + Marquee)"]
    Hero --> HeroCube1["HeroCube (inline CSS 3D Cube)"]

    App --> Achievements["Achievements.jsx"]
    Achievements --> SkillCard["SkillCard.jsx (6× 3D Flip Cards)"]
    Achievements --> Sphere1["PixelSphere.jsx (Canvas 1800 dots)"]

    App --> About["About.jsx (Bio + Tech Stack + Marquee)"]
    About --> HeroCube2["HeroCube.jsx"]

    App --> Projects["Projects.jsx"]
    Projects --> ProjectCard["ProjectCard.jsx (Framer Motion + 3D Tilt)"]

    App --> Hobbies["Hobbies.jsx"]
    Hobbies --> HeroCube3["HeroCube.jsx"]
    Hobbies --> Carousel["RoundTabelCarousel.jsx (3D Touch Carousel)"]
    Carousel --> Sphere2["PixelSphere.jsx"]

    App --> Contact["Contact.jsx (Location + Email + Socials)"]
```

### Section Flow

| Anchor | Component | Primary Interactions |
| --- | --- | --- |
| `#hero` | `Hero.jsx` | Pinned mask reveal from intro overlay, looping video, CTA links, skill marquee |
| `#achievements` | `Achievements.jsx` | 6 interactive flip cards framing a rotating particle sphere |
| `#about` | `About.jsx` | Staggered `SplitText` paragraphs, glassmorphic stack card, stats, marquee |
| `#projects` | `Projects.jsx` | Scroll-animated project showcase with desktop 3D tilt & responsive media |
| `#hobbies` | `Hobbies.jsx` | Drag/swipe/keyboard 3D round-table carousel over a centered particle sphere |
| `#contact` | `Contact.jsx` | Animated contact heading, institution address, email, and social links |

---

## Responsive Design System

Breakpoint behavior is coordinated across Tailwind CSS utilities, `gsap.matchMedia()` in `src/App.jsx`, `.masked-img` media rules in `src/index.css`, and viewport-aware geometry in `RoundTabelCarousel.jsx`:

| Viewport | Mask Reveal (`start → end`) | Scroll Distance | Morphing Navbar Width | Key Layout Adaptations |
| --- | --- | --- | --- | --- |
| **Mobile** (`< 768px`) | `50% → 650%` | `+=1000` | `calc(100% - 24px)` | Hamburger dropdown menu, compact hero badges, fluid `clamp()` display type, responsive `PixelSphere`, tap-to-flip cards, carousel arrows moved below stage with horizontal/vertical touch-axis locking, inline project action buttons |
| **Tablet** (`768px – 1023px`) | `20% → 400%` | `+=1300` | `92%` | Compact single-row nav links, scaled carousel radius/sphere, balanced hero spacing |
| **Desktop** (`≥ 1024px`) | `20% → 300%` | `+=1600` | `72%` | Full 3-column Achievements grid, 3D glass `HeroCube` accents, pointer-gated project tilt, floating bottom-right project action buttons, full `R = 340` carousel |

`ScrollTrigger.config({ ignoreMobileResize: true })` is enabled to avoid layout jumps caused by mobile browser address bars expanding or collapsing during scroll.

---

## Featured Projects

Data sourced from `constants/index.js`:

| Project | Category | Core Stack | Links |
| --- | --- | --- | --- |
| **GitAI (`gitai-assistant`)** | Agentic AI | Python, LangChain, FastMCP, Groq, Git, ChromaDB, SQLAlchemy, Cloudflare Workers | [Repo](https://github.com/SakshamBansal753/gitai) · [Live](https://gitai-website.vercel.app/) |
| **Redefine Gaming Website** | Frontend | React, Three.js, GSAP, Tailwind | [Repo](https://github.com/SakshamBansal753/Cool-Frontend/tree/main/Redefine) · [Live](https://cool-frontend-94k9.vercel.app/) |
| **Automated Wheelchair** | BCI + Hardware | Unity, BCI, Python, Jupyter, Blender, Hardware, ESP32, Jetson | [Repo](https://github.com/SakshamBansal753/Automated-Wheelchair) · [Demo](https://github.com/SakshamBansal753/Automated-Wheelchair/blob/main/demo.mp4) |
| **Automated Robot Finger** | BCI + Hardware | Unity, BCI, Python, Jupyter, Blender, Hardware, ESP32, Jetson, EEG, EMG, OpenBCI | [Repo](https://github.com/SakshamBansal753/Automated-Robot-finger-) |
| **Cocktail** | Frontend | React, Tailwind, Clerk, GSAP | [Repo](https://github.com/SakshamBansal753/Cool-Frontend/tree/main/cocktail) · [Live](https://cool-frontend-6syf.vercel.app/) |
| **LLM** | Backend | Python, Deep Learning, Machine Learning | [Repo](https://github.com/SakshamBansal753/Instruction-Fine-Tunner-LLM) |
| **Discord Lab** | Agentic AI | Python, discord.py, RAG, SymPy, NumPy, yfinance, Groq, SQLite | [Repo](https://github.com/SakshamBansal753/DIscord-Bot) · [Bot Branch](https://github.com/SakshamBansal753/DIscord-Bot/tree/bot) |

---

## Project Structure

```text
portfolio/
├── .github/
│   └── workflows/
│       └── ci.yml                 # Lint & build CI pipeline (Node 22)
├── constants/
│   └── index.js                   # navLinks, skillCategories, profileLists, socials, projects
├── public/
│   ├── fonts/
│   │   └── Modern Negra Demo.ttf  # Custom display font loaded via @font-face
│   ├── images/                    # Project previews, achievement photos, social icons, mask-img.png
│   └── videos/                    # light.mp4 (active hero video), bg.mp4, blackvideo.mp4
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   ├── Hero.jsx
│   │   ├── HeroCube.jsx
│   │   ├── Hobbies.jsx
│   │   ├── Navbar.jsx
│   │   ├── PixelSphere.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Projects.jsx
│   │   ├── RoundTabelCarousel.jsx
│   │   └── SkillCard.jsx
│   ├── App.jsx                    # Page layout & GSAP orchestration
│   ├── index.css                  # Tailwind v4 imports, @theme tokens, @utility classes, keyframes
│   └── main.jsx                   # React 19 entry point
├── eslint.config.js               # Flat ESLint configuration
├── index.html                     # HTML entry & viewport meta
├── package.json                   # Scripts & dependencies
├── vercel.json                    # Vercel build & output config
└── vite.config.js                 # Vite + React + Tailwind v4 plugins
```

---

## Getting Started

### Prerequisites

- **Node.js** `22.x` (matches CI in `.github/workflows/ci.yml`; Node `20.19+` also satisfies Vite 8)
- **npm** (uses `package-lock.json`)

### Installation & Local Development

```bash
git clone https://github.com/SakshamBansal753/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`) with hot module replacement enabled.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with HMR |
| `npm run lint` | Runs ESLint across all `.js` and `.jsx` files (ignores `dist/`) |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Serves the production `dist/` bundle locally for verification |

---

## Customization

1. **Navigation, Skills, Socials & Projects**: Edit `constants/index.js` — `Navbar`, `Hero`, `About`, `Projects`, and `Contact` consume these exports directly.
2. **Achievements**: Update the six `<SkillCard />` entries inside `src/components/Achievements.jsx` and place matching assets inside `public/images/`.
3. **Hobbies Carousel**: Edit the `PROJECTS` array inside `src/components/RoundTabelCarousel.jsx` (title, tag, color, accent, icon, description, tags, year).
4. **Hero Background Video**: Swap `public/videos/light.mp4` or update the `<video src="...">` attribute in `src/components/Hero.jsx`.
5. **Reveal Mask**: Replace `public/images/mask-img.png` and tune the initial/final `mask-size` percentages in `src/index.css` and `src/App.jsx`.
6. **Theme & Fonts**: Adjust `@theme` variables (`--color-yellow`, `--font-sans`, `--font-modern-negra`, `--font-serif`) in `src/index.css`.

---

## CI/CD & Deployment

### GitHub Actions (`.github/workflows/ci.yml`)
- **Triggers**: `push` and `pull_request` on `main`, plus manual `workflow_dispatch`
- **Steps**: Checkout → Node.js 22 with npm cache → `npm ci` → `npm run lint` → `npm run build`

### Vercel (`vercel.json`)
```json
{
  "version": 2,
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```
Connect the repository in Vercel and keep the default output directory (`dist`).

---

## Known Cleanup & Roadmap Opportunities

A few minor items exist in the codebase and can be cleaned up in future updates:

- **Missing achievement image assets**: `src/components/Achievements.jsx` references `/images/th.png` and `/images/three-bg.jpg`, which are not currently in `public/images/`.
- **Data polish in `constants/index.js` & `About.jsx`**: Remove the placeholder `"Temp"` skill entry, fix minor spelling typos (`Jupiter` → `Jupyter`, `Jetsen` → `Jetson`), update the `Automated Robot Finger` `projectLink` (currently points to the wheelchair demo), and remove the repeated phrase in `About.jsx`.
- **Legacy template cleanup**: Remove unused CSS sections (`#cocktails`, `#art`, `#menu`) in `src/index.css`, unused animation targets (`#f-right-leaf`, `#f-left-leaf`) in `src/components/Contact.jsx`, unused `package.json` dependencies if not planned for use, and update `index.html` `<title>` & favicon `type` (`image/png`).
- **Performance & Accessibility**: Deduplicate the double `.marquee-track` animation (CSS keyframes + GSAP tween), add `prefers-reduced-motion` support, and update `Achievements.jsx` / `About.jsx` stats dynamically.

---

## Contact

**Saksham Bansal** — Madhav Institute of Technology and Science, Gole Ka Mandir, Gwalior - 474011

- **Email:** kanhabansal563@gmail.com
- **GitHub:** [@SakshamBansal753](https://github.com/SakshamBansal753)
- **LinkedIn:** [Saksham Bansal](https://www.linkedin.com/in/saksham-bansal-58123333a/)
- **X (Twitter):** [@kanha_saksham](https://x.com/kanha_saksham)
- **Instagram:** [@sa_ksham1919](https://www.instagram.com/sa_ksham1919/)

---

## License

No license file is currently included in this repository. All rights are reserved by the author unless otherwise specified.
