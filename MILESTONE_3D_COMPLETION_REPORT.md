# Milestone 3D Completion Report
## Cinematic Motion Choreography & Three-Stage Opening Experience

**Project:** Wedding Invitation Website Reconstruction  
**Reference:** `https://kavin-vinitha-reception.vercel.app/`  
**Workspace:** `D:\Marriage\site`  
**Milestone:** 3D — Cinematic Motion Choreography and Opening Experience  
**Status:** Completed & Validated (Stopped prior to Milestone 3E per instructions)

---

## 1. Animation Architecture

- **Files Created:**
  - `site/css/motion.css` — Keyframes (`kvDraw`, `kvRise`, `kvFadeUp`, `kvContentRise`, `scrollPulseLoop`, `drawerDropIn`, `modalBackdropFade`, `modalCardPop`, `toastSlideUp`), conic-gradient monogram mask rules, `.reveal-item`, `.word-mask-wrap`/`.word-mask-inner`, `.tilt-card-3d`, and `@media (prefers-reduced-motion: reduce)`.
  - `site/js/motion.js` — `initMonogramIntro`, `initScrollAndAnimations`, `cleanupMotion`, `getLenisInstance`, `refreshScrollTriggers`.
- **Files Modified:**
  - `site/index.html` — Linked `css/motion.css`, added pre-paint `.kv-anim .kv-intro` script at top of `<body>`, and removed `aria-hidden="true"` from `#kv-film` so `#kv-film-skip` never sits inside an `aria-hidden` ancestor.
  - `site/js/main.js` — Wired `initMonogramIntro`, `initScrollAndAnimations`, `refreshScrollTriggers` (passed to `interactions.js` for Tamil accordion expansion), and `getLenisInstance` (passed to `navigation.js`).

---

## 2. Three-Stage Opening Sequence Implementation

1. **Pre-Paint Gate:** Synchronous script inside `<body>` adds `kv-anim kv-intro` to `<html>` before first paint unless `(prefers-reduced-motion: reduce)` matches.
2. **Stage 1 — Monogram Intro (`#kv-intro`):** Locks `document.documentElement.style.overflow = 'hidden'`, adds `.is-drawing` to `#kv-intro .kv-monogram` (`kvDraw` 2s conic-gradient sweep + `kvRise` 1.1s, `.kv-intro-date` fades up at `1.35s`), and transitions via click, keyboard (`Escape`/`Enter`/`Space`), or `2700ms` timer to Stage 2.
3. **Stage 2 — Walking Film (`#kv-film`):**
   - When `WEDDING_EVENT.assets.introFilm.enabled === false`, bypasses Stage 2 cleanly into `finishAll()` (preventing an empty black/blank wait).
   - When `enabled === true`, attaches `.mov` (`video/quicktime; codecs="hvc1"`) first for Safari/iOS and `.webm` (`video/webm`) second for Chromium/Firefox, sets `aria-label` and `708×825` dimensions, attaches `ended`, `error` (on both `<video>` and last `<source>`), `play().catch()`, `#kv-film-skip` click, keyboard skip, and `8000ms` safety timeout—all routing to `finishAll()`.
4. **Stage 3 — Main Invitation Reveal (`finishAll()`):** Unlocks `overflow`, slides `#kv-film` upward (`translateY(-100%)`), triggers `kvContentRise` on `.site-header` and `.hero-stationery-frame`, starts `.hero-monogram.is-drawing` and GSAP `openTl`, and removes `#kv-intro` / `#kv-film` DOM nodes after `1250ms` followed by `ScrollTrigger.refresh()`.

---

## 3. Lenis / GSAP ScrollTrigger Integration

- **Single Ticker Synchronization:** `lenisInstance` is created only on non-touch desktops (`!isTouchMobile && !prefersReducedMotion`), with `lenisInstance.on('scroll', ScrollTrigger.update)` and a single `gsap.ticker.add(...)` callback (`gsap.ticker.lagSmoothing(0)`).
- **Cleanup & Dynamic Refresh:** `cleanupMotion()` detaches ticker callbacks, destroys Lenis, reverts `gsap.matchMedia()`, kills all `ScrollTrigger` instances, and disconnects IntersectionObservers on `pagehide` or re-init. `refreshScrollTriggers()` runs after `document.fonts.ready`, after intro cleanup, and when toggling the Scene 02 Tamil panel.
- **Note:** During testing, calling `cleanupMotion()` at the start of `initScrollAndAnimations()` initially disconnected `closingMarkObserver` when it was created in `initMonogramIntro()`. Moving `closingMarkObserver` into `initScrollAndAnimations()` resolved this cleanly.

---

## 4. Animation Inventory

| Target / Scene | Trigger / Mechanism | Effect Implemented |
| :--- | :--- | :--- |
| `.kv-monogram` (Intro, Hero, Closing) | CSS `@property --kv-sweep` + `kvDraw` / `kvRise` | Conic-gradient circular sweep (`2s`) + subtle scale (`0.94 -> 1`) |
| Scene 01 Hero Lockup (`openTl`) | GSAP Timeline (paused until `finishAll()`) | Staggered names `y: 22 -> 0, opacity: 0 -> 1` + `#hero-photo-mask img` zoom `1.12 -> 1` |
| Scene 01 Scroll Scrub | `ScrollTrigger` (`scrub: 0.35`) | Hero image `scale: 1.08, yPercent: 5`; `.hero-kv-floating-seal` `rotation: 18, y: -18` |
| Scene 01 Scroll Pulse | CSS `@keyframes scrollPulseLoop` | `2.2s` infinite vertical pulse along scroll track |
| `.editorial-heading` & `.announcement-display-quote` | Safe DOM word-mask split + `ScrollTrigger` | Masked words reveal `yPercent: 105 -> 0, opacity: 0 -> 1, stagger: 0.035` |
| `.ornamental-rule-line` | `ScrollTrigger` (`top 90%`) | Horizontal expansion `scaleX: 0.15 -> 1, opacity: 0.3 -> 1` |
| Scene 03 Couple Spread | `ScrollTrigger` + `gsap.matchMedia('(min-width: 860px)')` | Primary image zoom `1.1 -> 1`; desktop dual-rate parallax (`y: 20 -> -20` vs `38 -> -34`) |
| Scene 05 Date & Countdown | `ScrollTrigger` | Giant `14` scrub (`scale: 0.86 -> 1, opacity: 0.2 -> 1`); unit cards stagger `0.06s` |
| Scene 06 Route Schematic | `ScrollTrigger` (`scrub: 0.4`) | Rose approach path `strokeDashoffset` draw synchronized to scroll |
| Scene 07 Family Pillars | `ScrollTrigger` | Cards stagger `y: 24 -> 0, opacity: 0 -> 1, stagger: 0.1` |
| `.reveal-item` | `IntersectionObserver` (`threshold: 0.06`) | Fade-up `translate3d(0, 16px, 0) -> 0` (`0.46s`) |
| Desktop Card Tilt | Mousemove (non-touch only) | `perspective(960px)` `±2.75deg` tilt on 6 editorial card classes |
| Drawer, Lightbox, Toast | CSS `@keyframes` on `.open` / `.show` | Smooth entrance transitions preserving Milestone 3C display state logic |

---

## 5. Reduced-Motion Implementation

When `(prefers-reduced-motion: reduce)` is active:
- Pre-paint script skips adding `.kv-anim` / `.kv-intro`; `initMonogramIntro()` removes `#kv-intro` & `#kv-film` immediately, clears `overflow`, and sets `window.__kvIntroDone = true`.
- `initScrollAndAnimations()` bypasses Lenis and all GSAP/ScrollTrigger timelines, disables 3D tilt, and marks all `.reveal-item` elements `.is-visible`.
- CSS `@media (prefers-reduced-motion: reduce)` sets `0.01ms` animations/transitions, shows `.kv-monogram` without conic mask, and keeps all content immediately visible.

---

## 6. Desktop & Mobile Test Results

| Check | Viewport / Mode | Observed Result |
| :--- | :--- | :--- |
| Opening Sequence (`1280×900`) | Normal motion | Completed cleanly (`kvIntroDone: true`, overlays removed, `rootOverflow: ""`), `hasLenisInstance: true`, `scrollTriggerCount: 18`, `splitHeadingCount: 6`, `tiltBoundCount: 7`. |
| Scroll Choreography (`1280×900`) | Normal motion | Scene 06 route path animated (`venueRoadDashLen: 373.75`, `offset: 63.3772`), Scene 08 `.closing-monogram` triggered `is-drawing: true` on scroll, Tamil accordion preserved `scrollTriggerCount: 18`. |
| Broken Video Fallback | Isolated test (`introFilm.enabled: true` + missing file) | `stage1Active: true`, click advanced to Stage 2, `<source>` 404 triggered `finishAll()` immediately (`fallbackCompleted: true`, `rootOverflow: ""`). |
| Reduced Motion (`1280×900`) | `prefers-reduced-motion: reduce` | `kvAnimClass: false`, `introOverlayRemoved: true`, `lenisInstance: null`, `scrollTriggerCount: 0`, `allRevealItemsVisible: true`, monogram opacity `1`. |
| Mobile (`390×844` emulated) | `mobile,touch`, normal motion | `scrollWidth: 390` (zero overflow), `lenisInstanceOnTouchMobile: null` (native touch scroll preserved), `scrollTriggerCount: 16` (desktop parallax excluded), `tiltBoundOnTouchMobile: 0`, `<no console messages found>`. |

---

## 7. Performance Observations

- Omitted unnecessary permanent `will-change` from `.reveal-item`, `.word-mask-inner`, `.ornamental-rule-line`, and `.date-sculptural-14` to reduce compositor layer memory overhead.
- Single `gsap.ticker` callback drives Lenis on desktop only (`autoRaf` unused), avoiding competing `rAF` loops.
- `splitHeadingsForMotion()` uses `document.createDocumentFragment()` and `textContent` (single DOM write per heading, zero HTML parsing).

---

## 8. Known Limitations

- Stage 2 walking film playback with real `.webm` / `.mov` files cannot be exercised end-to-end until the new couple's video assets are supplied (or `introFilm.enabled` remains `false`).
- Note on direct bottom-of-page jump: if a user jumps straight to the bottom footer past `.closing-monogram`, the element sits above the viewport (`bottom < 0`); natural scrolling and `#scene-closing` nav scrolling trigger `.closing-monogram.is-drawing` as intended.

---

## 9. Git Commit Hash

- **Commit Message:** `feat: implement cinematic opening and scroll animations`
- **Commit Hash:** `9ee3f3e80cd3e2c5989909b5b5bbcd1b93a08971` (`9ee3f3e`, 4 files changed in `site/`, 825 insertions)

---

## 10. Readiness for Milestone 3E

**Ready for Milestone 3E (Asset Optimization & Schematic Map Customization).**  
All motion choreography, intro stages, Lenis/ScrollTrigger sync, and reduced-motion safeguards are complete and verified. Proceed to Milestone 3E upon user approval and supply of couple photography, monogram artwork, and venue route details.
