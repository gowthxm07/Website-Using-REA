# Master Development Checklist
## Close Visual Reconstruction — Wedding Reception Invitation

Use this master checklist to track execution from Phase 3A through production Vercel deployment.

---

### Pre-Build Inputs Gate
- [ ] Couple names (English & Tamil), initials, and monogram artwork (`1:1` transparent PNG/SVG) supplied
- [ ] Reception date, start/end times (`+05:30` IST), and venue details (English/Tamil, address, Google Place ID) supplied
- [ ] Groom's & Bride's family member names and hometowns supplied
- [ ] All 7 photographs supplied (`hero-couple`, `groom-portrait`, `bride-portrait`, `couple-primary`, `detail-hands`, `detail-closeup`, `detail-rings`)
- [ ] Decision confirmed on Stage 2 walking film (`introFilm.enabled: true` with `.webm`/`.mov` OR `false`)

---

### Milestone 3A: Scaffolding & Design Tokens
- [ ] Initialize Git repository and `.gitignore`
- [ ] Create `site/` folder tree (`css/`, `js/`, `assets/images/`, `assets/icons/`, `assets/film/`)
- [ ] Implement `css/tokens.css` (exact `:root` palette, `clamp()` typography, radii, shadows, `@property --kv-sweep`)
- [ ] Implement `css/base.css` (reset, `body::before` SVG fractal noise grain, `.scroll-progress-*`, `:focus-visible`)
- [ ] Implement `css/layout.css` (`.section-shell`, `.bg-*`, containers, `.eyebrow-tag`, `.editorial-heading`, `.ornamental-rule`, `.btn-*`)
- [ ] Create `js/config.js` with full `WEDDING_EVENT` schema
- [ ] Create `assets/icons/favicon.svg` and `vercel.json`
- [ ] Local check & Git commit (`chore(init)`)

---

### Milestone 3B: HTML Shell, Global Overlays & Scenes 01–08 Layout
- [ ] Create `site/index.html` with preconnect Google Fonts, deferred GSAP 3.12.5 / ScrollTrigger 3.12.5 / Lenis 1.1.18, and pre-paint `.kv-anim .kv-intro` script
- [ ] Implement `css/global-overlays.css` (header pill `z-index: 90`, mobile drawer, `#kv-intro` `z-index: 200`, `#kv-film` `z-index: 199`, lightbox `z-index: 120`, toast `z-index: 150`)
- [ ] Implement `css/scenes.css` for all 8 scenes and all 6 responsive breakpoints (`520px`, `540px`, `640px`, `720px`, `860px`, `900px`)
- [ ] Implement `js/hydrate.js` to bind all text, attributes, dates, images, and links from `WEDDING_EVENT`
- [ ] Verify Scene 06 schematic `<svg>` has NO `height="auto"` attribute (zero SVG console errors)
- [ ] Local visual layout check (`1280px` & `390px`) & Git commit (`feat(scenes)`)

---

### Milestone 3C: Interactive Modules & Features
- [ ] Implement `js/navigation.js` (`rAF` scroll progress bar, active section spy at `42%` viewport height, `scrollToSection` with `-64px` offset)
- [ ] Implement `js/interactions.js`:
  - [ ] Mobile drawer toggle + Escape close
  - [ ] Scene 02 Tamil script accordion + `ScrollTrigger.refresh()`
  - [ ] Scene 03 3-tab detail crop switcher (`hands`, `closeup`, `rings`)
  - [ ] Scene 03 Portrait Lightbox open/close (button, backdrop, Escape)
  - [ ] Clipboard copy with `textarea` fallback + Toast notification (`4200ms` timeout)
  - [ ] URL `?to=` / `?guest=` safe `textContent` greeting banner
- [ ] Implement `js/countdown.js` (IST `+05:30` clock, 1s interval, Upcoming/Ongoing/Completed states, 3 preview mode buttons)
- [ ] Implement `js/calendar.js` (RFC 5545 `.ics` Blob download with `VTIMEZONE Asia/Kolkata` + Google Calendar URL builder)
- [ ] Implement `js/main.js` clean `DOMContentLoaded` bootstrap
- [ ] Local functional check & Git commit (`feat(interactions)`)

---

### Milestone 3D: Motion Choreography & Reduced-Motion Accessibility
- [ ] Implement `css/motion.css` (`kvDraw`, `kvRise`, `kvContentRise`, `kvFadeUp`, `scrollPulseLoop`, `.word-mask-*`, `.tilt-card-3d`, `@media (prefers-reduced-motion: reduce)`)
- [ ] Implement `js/motion.js`:
  - [ ] 3-stage opening intro (`initMonogram` -> `startFilm` -> `finishAll`, `2700ms` & `8000ms` timeouts, `1250ms` cleanup)
  - [ ] Fix `.kv-film-skip:hover` text contrast & Scene 08 `.closing-monogram` IntersectionObserver trigger
  - [ ] Initialize Lenis (`lerp: 0.18`, `wheelMultiplier: 1.35`, desktop non-touch only) synced cleanly to `gsap.ticker` (`lagSmoothing(0)`)
  - [ ] Hero `openTl` entrance timeline + scroll scrub (`#hero-photo-mask img`, `.hero-kv-floating-seal`)
  - [ ] Split-word heading reveals (`[data-split-ready="true"]`) & ornamental rule `scaleX` scrub
  - [ ] Couple spread parallax (`>= 860px`) & primary image zoom scrub
  - [ ] Date `14` sculptural scrub & countdown cards stagger
  - [ ] Scene 06 schematic road stroke-draw scrub (`stroke="#D9B5A8"`)
  - [ ] Scene 07 family cards stagger
  - [ ] Desktop 3D perspective card tilt (`±2.75deg`, `perspective(960px)`)
- [ ] Test normal motion + `prefers-reduced-motion: reduce` & Git commit (`feat(motion)`)

---

### Milestone 3E: Asset Integration & Optimization
- [ ] Optimize all 7 couple/detail photos to WebP (exact `2:3` and `5:4` aspect ratios, EXIF stripped)
- [ ] Integrate custom `1:1` monogram PNG/SVG and optional `.webm`/`.mov` alpha film
- [ ] Tune `objectPosition` in `js/config.js` for new couple portraits so faces are perfectly centered
- [ ] Customize Scene 06 SVG route schematic nodes/labels for new venue
- [ ] Local asset & CLS check & Git commit (`feat(assets)`)

---

### Milestone 3F: Final QA, Side-by-Side Parity & Vercel Deployment
- [ ] Execute all 16 test cases in `TESTING_AND_ACCEPTANCE_PLAN.md`
- [ ] Capture `1280×900` and `390×844` screenshots across all 8 scenes + drawers/modals
- [ ] Compare side-by-side against `screenshots/` baseline for visual fidelity
- [ ] Verify zero console errors, zero 404s, zero horizontal overflow (`320px`–`1440px`), valid `.ics` import
- [ ] Final QA commit (`test(qa)`) & tag release
- [ ] Deploy `site/` root directory to Vercel and run live production smoke test
