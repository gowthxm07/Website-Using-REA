# Website Using REA — AI-Assisted Wedding Website Recreation

An editorial wedding invitation web application built from scratch through a structured reverse-engineering workflow combining **REA (Reverse Engineer Anything)**, **Google Antigravity**, and **Chrome DevTools MCP**, using vanilla **HTML5**, **CSS3**, **JavaScript ES modules**, **GSAP**, **GSAP ScrollTrigger**, and **Lenis**.

> **Reference Study vs. Repository Implementation**
> - **Reference Website Studied:** [`https://kavin-vinitha-reception.vercel.app/`](https://kavin-vinitha-reception.vercel.app/) (studied strictly as the visual and interactive design reference).
> - **This Repository (`site/`):** A clean-room reconstruction written from scratch for **Praveen Sengodan & Swathi Nachimuthu** (`12 March 2027`), with its own configuration schema (`WEDDING_EVENT`), PS monogram crest, dual-venue support, empty photograph frames awaiting final portraits, and milestone-based QA history. None of the reference couple's photographs or personal assets are shipped in `site/`.

---

## Preview (Final Rebuilt Build — With Reserved Empty Photo Frames)

| Desktop Hero (`1280 × 900`) | Desktop Venues (`1280 × 900`) | Mobile Hero (`390 × 844`) | Mobile Venues (`390 × 844`) |
| :---: | :---: | :---: | :---: |
| ![Desktop Hero](docs/screenshots/desktop_hero.png) | ![Desktop Venue](docs/screenshots/desktop_venue.png) | ![Mobile Hero](docs/screenshots/mobile_hero.png) | ![Mobile Venue](docs/screenshots/mobile_venue.png) |

---

## What is REA (Reverse Engineer Anything)?

**REA (Reverse Engineer Anything)** is a specialized reverse-engineering MCP server and agent skill suite that gives AI coding agents structured inspection capabilities across web applications, bundles, binaries, and runtime targets.

When rebuilding an existing interactive website, guessing styles from static images misses responsive rules, scroll triggers, animation timing curves, SVG structure, asset dimensions, and edge-case bugs. REA helps bridge that gap by collecting concrete technical evidence before a single line of implementation code is written:

- **Layout & DOM Inventory:** Captures full section hierarchy, landmark roles, container widths, and component relationships.
- **CSS & Design Token Audit:** Extracts exact color values, fluid `clamp()` font scales, spacing tokens, shadows, and `@media` breakpoints.
- **JavaScript Behaviour & Animation Inspection:** Surfaces libraries, scroll-linked timelines, easing curves, interactive state machines (countdowns, modals, accordions), and calendar/map URL formats.
- **Asset & Media Accounting:** Identifies intrinsic image dimensions, aspect ratios, MIME types, inline SVGs, and duplicated assets.
- **Responsive Viewport Verification:** Pairs DOM inspection with desktop and mobile viewport screenshots to observe how layouts stack and animate across screen sizes.
- **Structured Evidence -> Documentation:** Converts raw observations into persistent investigation reports (`REVERSE_ENGINEERING_REPORT.md`) that feed directly into architectural plans.

### Comparison of Reconstruction Workflows

| Aspect | Manual Inspection | Screenshot-Only AI Prompting | Structured Workflow with REA + Antigravity |
| :--- | :--- | :--- | :--- |
| **Visual Fidelity** | High if painstakingly measured, slow to catalog every token | Approximates spacing, colors, and fonts by eye; often drifts on responsive screens | Exact CSS tokens, `clamp()` scales, aspect ratios, and breakpoint rules recorded upfront |
| **Hidden Interactions** | Requires manually reading minified scripts & testing every state | Frequently misses keyboards/Escape traps, fallbacks, reduced-motion, and scroll triggers | Captures state machines, GSAP/Lenis wiring, timezone math, and existing reference bugs before coding |
| **Architecture** | Ad-hoc notes scattered across browser DevTools | Generates monolithic single-file code with hardcoded content | Produces clean data-driven architecture (`config.js` + modular ES modules + isolated deploy root) |
| **Verification** | Manual spot-checks | Subjective visual glance | Milestone gates with desktop/mobile/reduced-motion QA reports |

*Important nuance:* REA does not magically clone or auto-build an application with zero human oversight. Good reconstruction still depends on analyzing the collected evidence accurately, making deliberate architectural choices (such as separating configuration from markup or fixing bugs found in the reference), writing clean modular code, and testing across viewports.

---

## How REA Was Integrated with Google Antigravity

This project demonstrates a five-stage pipeline where **REA** handled deep investigation alongside **Chrome DevTools MCP**, and **Google Antigravity** drove planning, incremental milestone implementation, verification, and Git version control.

### Step 1 — Install and Configure REA

Install and register REA's agent skills and MCP tooling in the environment using the REA CLI setup command:

```cmd
npx.cmd rea-agents@latest setup
```

Verify available REA inspection capabilities with:

```cmd
rea-agents capabilities
```

*(Machine-specific MCP configs and local credentials remain outside this repository.)*

### Step 2 — Connect Browser Investigation Capabilities

**Chrome DevTools MCP** was paired with REA so the agent could inspect the live reference site (`https://kavin-vinitha-reception.vercel.app/`) inside a real browser session:

- Navigating across initial paint and all 8 vertical scenes.
- Inspecting live computed CSS styles, layout grids, and typography sizing.
- Checking DOM state during interactive flows (drawer toggle, accordion expansion, gallery crop tabs, portrait lightbox).
- Recording network requests, console warnings/errors, and media payloads.
- Capturing responsive desktop (`1280 × 900`) and mobile (`390 × 844`) screenshots.

### Step 3 — Run the Reverse-Engineering Mission

Antigravity executed a read-only investigation phase before writing any application code, producing durable evidence in the repository root:

- [`REVERSE_ENGINEERING_REPORT.md`](REVERSE_ENGINEERING_REPORT.md) — Complete technical breakdown of all 8 scenes, overlays, animations, countdown, ICS/Google Calendar formatting, Google Maps integration, asset table, and reference issues caught during inspection.
- [`extracted/style_0.css`](extracted/style_0.css) & [`extracted/script_4_clean.js`](extracted/script_4_clean.js) — Cleaned stylesheet and cleaned script with reference couple base64 photos stripped.
- [`extracted/sections/`](extracted/sections/) — Section-by-section HTML fragments (`01_scene-opening.html` through `08_scene-closing.html`).
- [`tools/`](tools/) — Python inspection/splitting helper utilities used during extraction.
- [`screenshots/`](screenshots/) — Desktop and mobile reference captures across scenes and states.

*(The monolithic raw capture `reference_site_raw.html`, raw unstripped script `extracted/script_4.js`, and the reference couple's raw image binaries `extracted/assets/` are excluded from Git via `.gitignore`.)*

### Step 4 — Convert Investigation into Architecture & Implementation Plans

Antigravity translated the investigation findings into Phase 2 engineering specifications:

- [`DEVELOPMENT_ARCHITECTURE.md`](DEVELOPMENT_ARCHITECTURE.md) — Audits Phase 1 discrepancies and defines the clean ES-module + `WEDDING_EVENT` single-source-of-truth architecture.
- [`PROJECT_STRUCTURE.md`](PROJECT_STRUCTURE.md) — Defines the strict separation between planning/investigation artifacts and the deployable `site/` folder.
- [`SCENE_IMPLEMENTATION_PLAN.md`](SCENE_IMPLEMENTATION_PLAN.md) — Per-scene DOM contracts, responsive grid rules, and hydration bindings.
- [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) — Exact color variables, fluid `clamp()` scale, radii, shadows, paper texture filter, and breakpoints.
- [`ASSET_REPLACEMENT_MANIFEST.md`](ASSET_REPLACEMENT_MANIFEST.md) — Exact image dimensions/ratios and replacement pipeline.
- [`TESTING_AND_ACCEPTANCE_PLAN.md`](TESTING_AND_ACCEPTANCE_PLAN.md) — Visual parity criteria and functional test cases (`TC-01`..`TC-16`).
- [`DEVELOPMENT_ROADMAP.md`](DEVELOPMENT_ROADMAP.md) & [`MASTER_DEVELOPMENT_CHECKLIST.md`](MASTER_DEVELOPMENT_CHECKLIST.md) — Gate-by-gate execution plan.

### Step 5 — Milestone-Based Build, QA, and Git Workflow

Implementation followed a strict gate loop (`Implement -> Local HTTP + Browser Test -> Completion Report -> Git Commit`), evolving cleanly when requirements changed:

> **REA Investigation -> Evidence & Reports -> Development Planning -> Antigravity Implementation -> Browser Testing -> Git Commits**

---

## Project Workflow Diagram

```mermaid
flowchart TD
    A["Reference Website<br/>(kavin-vinitha-reception.vercel.app)"] --> B["REA Investigation<br/>(npx.cmd rea-agents@latest setup)"]
    B --> C["Chrome DevTools Browser Inspection<br/>(DOM, Computed CSS, Viewports, Network, Console)"]
    C --> D["HTML / CSS / JavaScript / Asset Analysis<br/>(extracted/, tools/, screenshots/)"]
    D --> E["Reverse Engineering Report<br/>(REVERSE_ENGINEERING_REPORT.md)"]
    E --> F["Antigravity Development Planning<br/>(Architecture, Design System, Scene Plan, Roadmap)"]
    F --> G["Milestone-Based Implementation<br/>(3A Scaffolding -> 3B Scenes -> 3C Logic -> 3D Motion -> 3E Assets & Data -> Corrections -> 3F QA)"]
    G --> H["Browser Testing and Validation<br/>(1440px, 1280px, 768px, 390px, 360px & Reduced Motion)"]
    H --> I["GitHub Repository<br/>(Clean History, Documentation & Static site/ Root)"]
```

---

## Website Features

All features below reflect the actual verified codebase in `site/`:

- **PS Monogram Opening Sequence:** Pre-paint gate prevents unstyled flashes, draws the official `ps-logo.png` crest with a CSS `@property --kv-sweep` conic-gradient reveal (`#kv-intro`), and transitions directly into the main invitation reveal (dismissible via click or `Escape` / `Enter` / `Space`). *Note: An earlier experimental walking-film intro was permanently rejected and removed; only the PS monogram intro is active.*
- **Eight Structured Editorial Scenes:**
  1. **Scene 01 — Opening (`#scene-opening`):** Stationery hero frame, PS crest & corner wax seal, couple lockup, schedule CTAs, scroll explore indicator, and reserved hero arch frame.
  2. **Scene 02 — Invitation Message (`#scene-message`):** Formal English invitation quotes and Groom/Bride portrait plaques.
  3. **Scene 03 — The Couple (`#scene-couple`):** Primary portrait card and 3-tab gallery switcher (`Moment I`, `Moment II`, `Moment III`) with Lightbox modal guards when portraits are unconfigured.
  4. **Scene 04 — Celebration Interlude (`#scene-announcement`):** Sculptural announcement quote with ornamental ring divider.
  5. **Scene 05 — Date, Time & Live IST Countdown (`#scene-datetime`):** Sculptural `FRIDAY · 12 · 03 · 2027` lockup, independent cards for Wedding Ceremony and Wedding Reception, live 1-second `Asia/Kolkata` countdown targeting Ceremony (`4:30 AM IST`), and interactive `Live IST Clock` / `Ongoing` / `Completed` preview toggles.
  6. **Scene 06 — Venues & Reception Schematic (`#scene-venue`):** Separate cards clearly distinguishing the Wedding Ceremony temple and the Reception hall, independent Google Maps destination buttons, clipboard address copy with luxury toast notification, and an SVG **Reception Venue Route · Illustrative Schematic** (`Karur -> NH 44 -> Nalam Mahal`).
  7. **Scene 07 — Families (`#scene-family`):** Two-column family pillars for Groom's and Bride's parents.
  8. **Scene 08 — Calendar & Closing (`#scene-closing`):** Closing monogram sweep, single multi-event `.ics` download (RFC 5545 with `VTIMEZONE` `Asia/Kolkata` and two separate `VEVENT`s), and independent Google Calendar buttons for Ceremony and Reception.
- **Navigation & Smooth Motion:** Fixed frosted-ivory navigation pill, `requestAnimationFrame` scroll progress bar (`3px`), active-section scroll spy, accessible mobile drawer with focus trap + body scroll lock + `Escape` focus restoration, desktop-only Lenis smooth scroll (`lerp: 0.18`), GSAP ScrollTrigger scrub/stagger reveals, split-word masked headings, desktop 3D card tilt, and full `prefers-reduced-motion: reduce` support.
- **Intentional State Guards:**
  - **7 Empty Photo Slots:** All 7 personal photo slots (`heroPortrait`, `groomPortrait`, `bridePortrait`, `couplePrimaryPortrait`, `galleryCrops.{hands, closeup, rings}`) are intentionally blank (`src: ''`) until real engagement portraits arrive, displaying warm parchment frames without broken icons and locking `#portrait-lightbox-modal` closed.
  - **Feature Toggles (`WEDDING_EVENT.features`):** `englishOnly: true` suppresses Tamil accordion panels, `guestGreetingEnabled: false` keeps `#guest-personal-banner` hidden even if `?to=` / `?guest=` query parameters are passed, and `audioEnabled: false` ensures zero audio/autoplay.

---

## Wedding Event Details

All event and venue details live in a single configuration object (`WEDDING_EVENT` inside [`site/js/config.js`](site/js/config.js)):

- **Groom:** Praveen Sengodan *(Display name: Praveen S)* — Parents: Sengodan P & Vasanthi S
- **Bride:** Swathi Nachimuthu *(Display name: Swathi N)* — Parents: Nachimuthu P & Sumathi N
- **Timezone:** `Asia/Kolkata` (`IST`, `UTC+05:30`)

| Event | Date & Day | Time (`IST`) | Venue & Location | Google Maps |
| :--- | :--- | :--- | :--- | :--- |
| **Wedding Ceremony** *(Countdown Target)* | Friday, 12 March 2027 | 4:30 AM – 5:30 AM IST | **Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple** | [Temple Directions](https://maps.app.goo.gl/krfHSuRDP8G7ahuP9) |
| **Wedding Reception** | Friday, 12 March 2027 | 12:30 PM – 3:00 PM IST | **Nalam Mahal**, NH 44, Malaikovilur, Aravakurichi, Karur District, Tamil Nadu 639109, India | [Reception Directions](https://maps.app.goo.gl/sPB45TzQ62jxrsXCA) |

---

## Technology Stack

| Technology | Role in Project |
| :--- | :--- |
| **HTML5** | Semantic structure across 8 sections (`<header>`, `<nav>`, `<main>`, `<section>`, `<figure>`, `<article>`, `<footer>`) and ARIA live regions |
| **CSS3** | Modular tokens (`--color-*`, fluid `clamp()` typography), Grid/Flexbox layouts, SVG cotton-paper grain texture, `@property --kv-sweep` animation, `prefers-reduced-motion` rules |
| **JavaScript ES Modules** | Zero-bundler native ES modules (`config.js`, `hydrate.js`, `navigation.js`, `motion.js`, `countdown.js`, `calendar.js`, `interactions.js`, `main.js`) |
| **GSAP `3.12.5`** | Timeline choreography (`openTl`), scroll ticker sync, stroke animations |
| **GSAP ScrollTrigger `3.12.5`** | Scroll-linked parallax, hero seal rotation, SVG route stroke draw, staggered card/heading reveals |
| **Lenis `1.1.18`** | Smooth wheel inertia on non-touch desktop (`lerp: 0.18`), bypassed automatically on touch devices & reduced-motion |
| **Python + Pillow** | Offline asset optimization CLI (`scripts/optimize_assets.py`): EXIF orientation auto-rotation (`exif_transpose`), full EXIF/GPS metadata stripping, LANCZOS aspect-ratio cropping (`2:3` portraits & `5:4` details), WebP export, optional AVIF export, and SVG whitespace minification |
| **Google Fonts** | `Cormorant Garamond`, `Playfair Display`, `Manrope`, and `Noto Serif Tamil` via `preconnect` + `display=swap` |
| **Chrome DevTools MCP** | Live browser DOM/CSS auditing, console/network verification, interactive QA, multi-viewport testing, and screenshots |
| **REA (Reverse Engineer Anything)** | Structured reverse-engineering MCP server & skill workflow used during Phase 1 investigation |
| **Google Antigravity** | AI agent platform orchestrating planning documents, milestone coding, automated checks, and Git workflow |

*(No React, Next.js, TypeScript build step, backend API, or database is used—`site/` is a pure static bundle.)*

---

## Project Architecture

```text
Website-Using-REA/
├── README.md                                        # Project documentation & REA/Antigravity guide
├── .gitignore                                       # Excludes raw reference binaries, caches, secrets & logs
├── logo.png                                         # Original couple PS crest bitmap (preserved untouched)
│
├── site/                                            # DEPLOYABLE STATIC WEB ROOT (Intended Vercel Root Directory)
│   ├── index.html                                   # Main 8-scene HTML5 entry document
│   ├── vercel.json                                  # Static cache headers & security headers
│   ├── .gitignore                                   # Local OS/editor/Vercel exclusions inside site/
│   ├── css/
│   │   ├── tokens.css                               # Design tokens & @property --kv-sweep
│   │   ├── base.css                                 # Reset, [hidden] rule, cotton paper grain, scroll progress bar
│   │   ├── layout.css                               # Section containers, buttons, eyebrow tags, ornamental rules
│   │   ├── global-overlays.css                      # Floating header, mobile drawer, #kv-intro, lightbox, toast
│   │   ├── scenes.css                               # Scene 01–08 layouts & responsive breakpoints
│   │   └── motion.css                               # Keyframes, reveal-item, split words, reduced-motion overrides
│   ├── js/
│   │   ├── config.js                                # WEDDING_EVENT single source of truth
│   │   ├── hydrate.js                               # Data-driven DOM hydration from WEDDING_EVENT
│   │   ├── navigation.js                            # Scroll spy, progress bar, smooth scrolling, mobile drawer
│   │   ├── motion.js                                # PS intro transition, Lenis, ScrollTrigger, 3D tilt
│   │   ├── countdown.js                             # Asia/Kolkata countdown engine & preview state switcher
│   │   ├── calendar.js                              # Dual-VEVENT RFC 5545 .ics export & Google Calendar URLs
│   │   ├── interactions.js                          # Gallery crop switcher, lightbox guards, clipboard copy, toasts
│   │   └── main.js                                  # DOMContentLoaded application bootstrapper
│   └── assets/
│       ├── icons/                                   # Transparent ps-logo.png, favicon.svg, fallback monogram SVG
│       ├── images/                                  # Reserved directory for final couple WebP/AVIF photos (.gitkeep)
│       ├── film/                                    # Reserved empty directory (.gitkeep; walking film removed)
│       └── fonts/                                   # Font CDN vs optional local WOFF2 notes
│
├── scripts/
│   └── optimize_assets.py                           # Pillow photo optimizer & SVG minifier CLI
│
├── docs/
│   └── screenshots/                                 # Final Praveen & Swathi Desktop & Mobile QA screenshots
│
├── extracted/                                       # Non-binary REA extraction artifacts (HTML sections, CSS, clean JS)
├── screenshots/                                     # Phase 1 desktop & mobile reference investigation captures
├── tools/                                           # Python DOM/CSS/SVG/screenshot helper scripts from Phase 1
│
├── REVERSE_ENGINEERING_REPORT.md                    # Phase 1 complete reference study report
├── DEVELOPMENT_ARCHITECTURE.md                      # Phase 2 architecture & Phase 1 discrepancy audit
├── PROJECT_STRUCTURE.md                             # Directory & module contract specification
├── SCENE_IMPLEMENTATION_PLAN.md                     # Scene-by-scene layout & hydration plan
├── DESIGN_SYSTEM.md                                 # Extracted visual tokens & typographic scale
├── ASSET_REPLACEMENT_MANIFEST.md                    # Asset inventory, dimensions, aspect ratios & manifest
├── TESTING_AND_ACCEPTANCE_PLAN.md                   # Fidelity targets & TC-01..TC-16 test matrix
├── DEVELOPMENT_ROADMAP.md                           # Milestone workflow & Vercel deployment blueprint
├── MASTER_DEVELOPMENT_CHECKLIST.md                  # Master implementation checklist
├── MILESTONE_3A_COMPLETION_REPORT.md                # Milestone 3A completion & verification report
├── MILESTONE_3B_COMPLETION_REPORT.md                # Milestone 3B completion & verification report
├── MILESTONE_3C_COMPLETION_REPORT.md                # Milestone 3C completion & verification report
├── MILESTONE_3D_COMPLETION_REPORT.md                # Milestone 3D completion & verification report
├── MILESTONE_3E_A_COMPLETION_REPORT.md              # Milestone 3E-A pipeline validation report
├── MILESTONE_3E_B_COMPLETION_REPORT.md              # Milestone 3E-B wedding customization report
├── WALKING_FILM_REDESIGN_REPORT.md                  # Historical report for superseded walking-film iteration
├── WALKING_FILM_REMOVAL_AND_VENUE_CORRECTION_REPORT.md # Walking-film removal & independent venue correction report
├── MILESTONE_3F_FINAL_QA_REPORT.md                  # Final QA across viewports, accessibility & build audit
└── GITHUB_PUBLICATION_REPORT.md                     # GitHub preparation, README & publication summary
```

---

## Milestone-Wise Development Journey

Each milestone followed a gated workflow (implement -> test in real browser -> write completion report -> commit cleanly to Git):

| Stage / Milestone | Summary of Work | Reference Report |
| :--- | :--- | :--- |
| **Phase 1** | REA + Chrome DevTools MCP investigation of `https://kavin-vinitha-reception.vercel.app/` across desktop and mobile | [`REVERSE_ENGINEERING_REPORT.md`](REVERSE_ENGINEERING_REPORT.md) |
| **Phase 2** | Development architecture, design tokens, scene specs, asset manifest, testing plan, and roadmap | [`DEVELOPMENT_ARCHITECTURE.md`](DEVELOPMENT_ARCHITECTURE.md) |
| **3A** | Project foundation, `site/` structure, `vercel.json`, CSS design tokens, and `WEDDING_EVENT` schema | [`MILESTONE_3A_COMPLETION_REPORT.md`](MILESTONE_3A_COMPLETION_REPORT.md) |
| **3B** | Semantic HTML5 shell, all 8 editorial scenes, global overlays, and DOM hydration engine | [`MILESTONE_3B_COMPLETION_REPORT.md`](MILESTONE_3B_COMPLETION_REPORT.md) |
| **3C** | Navigation scroll spy, mobile drawer, countdown state machine, RFC 5545 `.ics` export, Google Calendar, gallery tabs, clipboard fallback | [`MILESTONE_3C_COMPLETION_REPORT.md`](MILESTONE_3C_COMPLETION_REPORT.md) |
| **3D** | Opening intro choreography, GSAP ScrollTrigger timelines, Lenis smooth scrolling, word-mask headings, 3D tilt, reduced-motion support | [`MILESTONE_3D_COMPLETION_REPORT.md`](MILESTONE_3D_COMPLETION_REPORT.md) |
| **3E-A** | `scripts/optimize_assets.py` Pillow photo optimizer (validated for WebP, AVIF, EXIF removal, orientation fix) and dynamic SVG route schematic hydration | [`MILESTONE_3E_A_COMPLETION_REPORT.md`](MILESTONE_3E_A_COMPLETION_REPORT.md) |
| **3E-B** | Customized site for Praveen Sengodan & Swathi Nachimuthu, transparent `ps-logo.png` crest integration, dual-event schedules, and intentionally blank photo slots | [`MILESTONE_3E_B_COMPLETION_REPORT.md`](MILESTONE_3E_B_COMPLETION_REPORT.md) |
| **Correction** | Permanently removed the experimental walking-film overlay (retaining the direct PS monogram intro) and separated Temple Ceremony vs. Nalam Mahal Reception venues | [`WALKING_FILM_REMOVAL_AND_VENUE_CORRECTION_REPORT.md`](WALKING_FILM_REMOVAL_AND_VENUE_CORRECTION_REPORT.md) |
| **3F** | Integrated verified temple Google Maps URL (`https://maps.app.goo.gl/krfHSuRDP8G7ahuP9`), ran 5-viewport responsive QA (`1440px` to `360px`), reduced-motion & build audit | [`MILESTONE_3F_FINAL_QA_REPORT.md`](MILESTONE_3F_FINAL_QA_REPORT.md) |

---

## Running the Website Locally

Because `site/` uses vanilla HTML, CSS, and native ES modules (`<script type="module">`), serve it over HTTP rather than opening `index.html` via `file://`.

### 1. Clone the repository

```bash
git clone https://github.com/gowthxm07/Website-Using-REA.git
cd Website-Using-REA/site
```

### 2. Start a local static server (Windows CMD / PowerShell or macOS/Linux)

```cmd
python -m http.server 8000
```

*(Or from the repository root on Windows:* `python -m http.server 8000 --directory site`*)*

### 3. Open in your browser

Visit `http://localhost:8000` in Chrome, Edge, or Firefox. Press `Ctrl+C` in the terminal to stop the server.

---

## Image Replacement Workflow

All seven personal photograph slots (`heroPortrait`, `groomPortrait`, `bridePortrait`, `couplePrimaryPortrait`, and `galleryCrops.{hands, closeup, rings}`) are intentionally left blank in `site/js/config.js` until the final engagement photographs are delivered.

When the photographs arrive (requires Python 3 with Pillow installed):

1. Place the original high-resolution source files (`.jpg`, `.jpeg`, `.png`, or `.webp`) in a **separate temporary source folder outside `site/`** (keeping originals untouched) named by target stem:
   - `hero-couple.*` (`1080 × 1620`, `2:3` portrait, quality `84`)
   - `groom-portrait.*` (`800 × 1200`, `2:3` portrait, quality `82`)
   - `bride-portrait.*` (`800 × 1200`, `2:3` portrait, quality `82`)
   - `couple-primary.*` (`1080 × 1620`, `2:3` portrait, quality `85`)
   - `detail-hands.*` (`1000 × 800`, `5:4` landscape, quality `82`)
   - `detail-closeup.*` (`1000 × 800`, `5:4` landscape, quality `82`)
   - `detail-rings.*` (`1000 × 800`, `5:4` landscape, quality `82`)
2. Run the existing optimization script (`--avif` is optional to emit `.avif` files alongside `.webp`):

```bash
python scripts/optimize_assets.py --optimize-photos <source_dir>
# Optional AVIF generation:
python scripts/optimize_assets.py --optimize-photos <source_dir> --avif
```

The script automatically corrects EXIF orientation (`ImageOps.exif_transpose`), strips camera EXIF/GPS metadata, center-crops with headroom bias for vertical portraits (`centering=(0.5, 0.25)`), resizes via `LANCZOS`, and writes optimized `.webp` files to `site/assets/images/`. *(Also supports `--optimize-svgs` for SVG whitespace minification.)*

3. Populate the corresponding `src` (and tune `objectPosition` / `alt` as needed) in `WEDDING_EVENT.assets` inside [`site/js/config.js`](site/js/config.js). Once `couplePrimaryPortrait.src` is set, the lightbox inspection button in Scene 03 enables automatically.

---

## Deployment Status

- The application in `site/` is a self-contained static website (`191,032 B` total disk footprint across HTML, CSS, JS, logo crest, and fallback vectors).
- [`site/vercel.json`](site/vercel.json) is configured for Vercel static hosting (`site/` set as the Vercel **Root Directory**, no build command, Output Directory `.`).
- Milestone 3F QA and static production audits are complete.
- **Live Vercel deployment has not been executed yet** — deployment is intentionally held until the final engagement photographs are added and final approval is given.

---

## Limitations and Future Improvements

- **Insert the 7 engagement photographs** once supplied and run them through `scripts/optimize_assets.py`.
- **Review portrait framing & responsive crops** across desktop and mobile once photos populate the parchment frames.
- **Deploy `site/` to Vercel** after final visual photo sign-off.
- **Verify on physical mobile devices** (including iOS Safari and Android Chrome) after deployment.
- **Verify live links and calendar imports** end-to-end against the deployed URL (external Google Maps destinations, `.ics` calendar import, and cross-timezone checks).

---

## Credits & Project Motivation

This repository was built to showcase a practical AI-assisted engineering workflow pairing **REA (Reverse Engineer Anything)** and **Google Antigravity**—demonstrating how thorough evidence collection, structured planning documents, modular implementation, and browser QA replace fragile guesswork when recreating complex interactive layouts.

- **Design & Interaction Reference:** Inspired by [`https://kavin-vinitha-reception.vercel.app/`](https://kavin-vinitha-reception.vercel.app/), studied as the layout, typography, palette, and motion reference. No ownership of the original reference site's design or personal assets is claimed, and all code in `site/` was authored cleanly from the documented specifications for Praveen Sengodan & Swathi Nachimuthu.
