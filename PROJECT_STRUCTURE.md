# Project Folder Structure Specification
## Close Visual Reconstruction — Wedding Reception Invitation

**Workspace:** `D:\Marriage`  
**Output Application Root (for Phase 3):** `D:\Marriage\site\` (kept strictly isolated from Phase 1/2 artifacts: `extracted/`, `screenshots/`, `tools/`, `reference_site_raw.html`, and planning markdown files)

---

## 1. Directory Tree Blueprint

```text
D:\Marriage\
├── reference_site_raw.html              # [LOCKED] Phase 1 raw reference HTML
├── REVERSE_ENGINEERING_REPORT.md        # [LOCKED] Phase 1 report
├── extracted\                           # [LOCKED] Phase 1 extracted CSS/JS/HTML/assets
├── screenshots\                         # [LOCKED] Phase 1 desktop & mobile screenshots
├── tools\                               # [LOCKED] Phase 1 extraction scripts
│
├── DEVELOPMENT_ARCHITECTURE.md          # Phase 2 Doc 1
├── PROJECT_STRUCTURE.md                 # Phase 2 Doc 2 (this file)
├── SCENE_IMPLEMENTATION_PLAN.md         # Phase 2 Doc 3
├── DESIGN_SYSTEM.md                     # Phase 2 Doc 4
├── ASSET_REPLACEMENT_MANIFEST.md        # Phase 2 Doc 5
├── TESTING_AND_ACCEPTANCE_PLAN.md       # Phase 2 Doc 6
├── DEVELOPMENT_ROADMAP.md               # Phase 2 Doc 7
├── MASTER_DEVELOPMENT_CHECKLIST.md      # Master Verification Checklist
│
└── site\                                # [PHASE 3 TARGET] Deployable Static Frontend App
    ├── index.html                       # Semantic HTML5 shell (all 8 scenes + overlays)
    ├── vercel.json                      # Static headers, caching, MIME types for .webm/.mov/.ics
    ├── .gitignore                       # OS/editor/temp exclusions
    │
    ├── css\
    │   ├── tokens.css                   # :root palette, typography clamps, radii, shadows, easing
    │   ├── base.css                     # Reset, body cotton paper grain, focus rings, sr-only, progress track
    │   ├── layout.css                   # .section-shell, .bg-ivory/cream/transition, containers, eyebrow, buttons
    │   ├── global-overlays.css          # #kv-intro, #kv-film, .site-header, .mobile-nav-drawer, modal, toast
    │   ├── scenes.css                   # Scene 01 through Scene 08 dedicated layout & visual rules
    │   └── motion.css                   # .reveal-item, .word-mask-wrap, .tilt-card-3d, keyframes, reduced-motion
    │
    ├── js\
    │   ├── config.js                    # SINGLE SOURCE OF TRUTH: export const WEDDING_EVENT = { ... }
    │   ├── hydrate.js                   # Populates DOM text, attributes, image srcs, links from WEDDING_EVENT
    │   ├── navigation.js                # Scroll progress bar, rAF scroll spy, mobile drawer, smooth scrollToSection
    │   ├── motion.js                    # 3-stage monogram/film intro, Lenis, GSAP ScrollTrigger, 3D tilt, heading split
    │   ├── countdown.js                 # Live IST countdown, lifecycle state machine, preview mode switcher
    │   ├── calendar.js                  # RFC 5545 .ics Blob generator & Google Calendar URL builder
    │   ├── interactions.js              # Tamil accordion, 3-tab detail crop switcher, lightbox, clipboard, toast, ?to= banner
    │   └── main.js                      # Entrypoint: coordinates DOMContentLoaded bootstrap order cleanly
    │
    └── assets\
        ├── images\
        │   ├── hero-couple.webp         # 1080x1620 (2:3) — Scene 01 arch portrait
        │   ├── hero-couple.jpg          # Fallback JPEG (optional/picture element)
        │   ├── groom-portrait.webp      # 800x1200 (2:3) — Scene 02 groom plaque
        │   ├── bride-portrait.webp      # 800x1200 (2:3) — Scene 02 bride plaque
        │   ├── couple-primary.webp      # 1080x1620 (2:3) — Scene 03 main portrait & Lightbox modal
        │   ├── detail-hands.webp        # 1000x800 (5:4) — Scene 03 Crop Tab 1
        │   ├── detail-closeup.webp      # 1000x800 (5:4) — Scene 03 Crop Tab 2
        │   └── detail-rings.webp        # 1000x800 (5:4) — Scene 03 Crop Tab 3
        │
        ├── icons\
        │   ├── monogram.png             # 580x580 (1:1) transparent monogram (or SVG) for .kv-monogram
        │   └── favicon.svg              # Vector favicon (fixes reference's 404 /favicon.ico request!)
        │
        ├── film\
        │   ├── couple-walk-alpha.webm   # Transparent VP9 WebM (708x825) for Chrome/Edge/Firefox/Android
        │   └── couple-walk-alpha.mov    # Transparent HEVC MOV (708x825) for Safari/iOS
        │
        └── fonts\                       # Optional local WOFF2 mirror if offline/self-hosted fonts are desired
            └── README.md                # Documents Google Fonts CDN vs local fallback
```

---

## 2. Responsibility & Dependency Matrix

### CSS Load Order (`<head>` of `site/index.html`)
CSS files must load in exact cascade order (no bundler needed; HTTP/2 on Vercel serves 6 small files cleanly, or an optional release step can concatenate if desired):
1. Google Fonts `<link>` (`Cormorant Garamond`, `Playfair Display`, `Manrope`, `Noto Serif Tamil`)
2. `css/tokens.css` — Variables & `@property --kv-sweep`
3. `css/base.css` — Universal reset, `html`/`body`, SVG paper grain (`body::before`), `.scroll-progress-*`
4. `css/layout.css` — Shared editorial containers, backgrounds, `.eyebrow-tag`, `.editorial-heading`, `.ornamental-rule`, `.btn-*`
5. `css/global-overlays.css` — `.site-header`, `.mobile-nav-drawer`, `.kv-intro-overlay`, `.kv-film-overlay`, `.modal-backdrop`, `.toast-notification`
6. `css/scenes.css` — Styles specific to `#scene-opening` through `#scene-closing` and their responsive `@media` rules
7. `css/motion.css` — `.reveal-item`, `.word-mask-*`, `.tilt-card-3d`, `@keyframes`, `@media (prefers-reduced-motion: reduce)`

### JavaScript Module Dependency Graph

```mermaid
flowchart TD
    PrePaint["Inline Pre-Paint Script<br/>(Adds .kv-anim, .kv-intro to html)"] --> Main["js/main.js (ES Module)"]
    Config["js/config.js<br/>(WEDDING_EVENT)"] --> Hydrate["js/hydrate.js"]
    Config --> Countdown["js/countdown.js"]
    Config --> Calendar["js/calendar.js"]
    Config --> Interactions["js/interactions.js"]
    Main --> Hydrate
    Main --> Nav["js/navigation.js"]
    Main --> Countdown
    Main --> Calendar
    Main --> Interactions
    Main --> Motion["js/motion.js"]
    Interactions --> Toast["showToast()"]
    Calendar --> Toast
    Nav --> Motion
```

### Module Contracts

| Module | Exports | Responsibilities | DOM / External Dependencies |
| :--- | :--- | :--- | :--- |
| `js/config.js` | `WEDDING_EVENT` | Pure data object. Zero DOM access. | None |
| `js/hydrate.js` | `hydrateEventContent(event)` | Populates `document.title`, meta description, couple names, dates, quotes, Tamil script, families, venue details, Google Maps & Calendar URLs, and image `src`/`alt`/`objectPosition` from `WEDDING_EVENT`. | `[data-bind]` attributes in `index.html` |
| `js/interactions.js` | `showToast`, `hideToast`, `copyAddress`, `toggleMobileNav`, `closeMobileNav`, `toggleScene2Tamil`, `renderGuestBanner`, `switchEditorialCrop`, `openLightboxModal`, `closeLightboxModal`, `initInteractions` | All UI state toggles, clipboard API + `textarea` fallback, `Escape` key handler, `?to=` / `?guest=` query parser, 3-tab crop switcher, Lightbox trap/close. | `navigator.clipboard`, `ScrollTrigger.refresh()` (optional callback) |
| `js/countdown.js` | `updateCountdownDisplay`, `setTimerPreviewMode`, `initCountdown` | 1-second `setInterval` clock anchored to `WEDDING_EVENT.event.isoStart` and `isoEnd`. Switches between 4-box grid (`#countdown-grid-container`) and lifecycle banner (`#countdown-lifecycle-banner`). | `Date.now()` |
| `js/calendar.js` | `downloadReceptionIcs`, `buildGoogleCalendarUrl`, `initCalendar` | Generates RFC 5545 compliant `.ics` with `VTIMEZONE` (`Asia/Kolkata`), triggers `Blob` download, triggers toast. | `Blob`, `URL.createObjectURL` |
| `js/navigation.js` | `scrollToSection`, `initNavigation` | Attaches smooth anchor click handlers (avoiding inline `onclick`), runs `rAF`-throttled scroll progress & active section spy (`0.42 * innerHeight`). | `lenisInstance` getter |
| `js/motion.js` | `initMonogram`, `initScrollAndAnimations`, `getLenisInstance` | Executes 3-stage intro (`kvDraw` -> `kv-film` -> `kvContentRise` + `openTl`), initializes Lenis + GSAP ticker, registers ScrollTrigger scrub/reveal timelines, heading word-splitter, IntersectionObserver `.reveal-item`, and 3D perspective card tilt. | `window.gsap`, `window.ScrollTrigger`, `window.Lenis` |
| `js/main.js` | *(entrypoint)* | Bootstraps on `DOMContentLoaded` in strict sequence: `hydrateEventContent` -> `renderGuestBanner` -> `initCountdown` -> `initCalendar` -> `initInteractions` -> `initMonogram` -> `initScrollAndAnimations` -> `initNavigation`. | All modules |

---

## 3. Clean Separation Improvements Over Reference Site

1. **No Inline Event Handlers (`onclick="..."`):** Replace reference's inline `onclick` attributes (`toggleMobileNav()`, `switchEditorialCrop('hands')`, `downloadReceptionIcs()`, etc.) with clean `data-action` / `addEventListener` bindings in ES modules so zero globals need to pollute `window`.
2. **Externalized Assets:** Eliminate the 2.08 MB base64 bloat from HTML and JS; all images live in `site/assets/images/` with `<link rel="preload">` for `hero-couple.webp` and `monogram.png`.
3. **Zero Console Errors:** Add `site/assets/icons/favicon.svg` (`<link rel="icon" type="image/svg+xml" href="assets/icons/favicon.svg" />`) to eliminate the `404 /favicon.ico` observed in network traces, and remove `height="auto"` from inline `<svg>` in Scene 06.
4. **Deployment Isolation:** Deploying `site/` as the Vercel Root Directory ensures Phase 1/2 investigation artifacts (`extracted/`, `screenshots/`, `*.md`) are never accidentally exposed on the public wedding URL.
